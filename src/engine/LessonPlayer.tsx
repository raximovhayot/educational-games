import { useCallback, useEffect, useState } from 'react';
import type { CheckResult, Lesson, Step } from './types';
import { Rich } from './Rich';
import { BalanceScale } from '../widgets/balance/BalanceScale';
import { Equation } from '../widgets/balance/Equation';
import { toEquation } from '../widgets/balance/model';
import { Burst } from './Burst';
import { CheckIcon, CloseIcon, CrossIcon, FinishArt } from './icons';
import { configOf, widgetFor } from '../widgets/registry';
import { loadProgress, saveProgress } from './progress';
import { LangSwitch, useT, type UiKey } from '../i18n';
import { Abacus } from '../widgets/abacus/Abacus';
import { NumberLine } from '../widgets/numberline/NumberLine';

type Phase = 'act' | 'wrong' | 'solved';

interface Props {
  lesson: Lesson;
  onExit: () => void;
}

export function LessonPlayer({ lesson, onExit }: Props) {
  const [progress, setProgress] = useState(() => loadProgress(lesson.id));
  const stepIndex = Math.min(progress.step, lesson.steps.length - 1);

  useEffect(() => saveProgress(lesson.id, progress), [lesson.id, progress]);

  const restart = () => setProgress({ step: 0, done: false });
  const next = () =>
    setProgress((p) => (p.step + 1 >= lesson.steps.length ? { step: p.step, done: true } : { step: p.step + 1, done: false }));

  const pct = progress.done ? 100 : Math.round((stepIndex / lesson.steps.length) * 100);
  const { u } = useT();

  return (
    <div className="player">
      <header className="player-top">
        <button type="button" className="icon-btn" onClick={onExit} aria-label={u('leaveLesson')}>
          <CloseIcon />
        </button>
        <div className="progress" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100}>
          <div className={`progress-fill ${pct === 0 ? 'is-empty' : ''}`} style={{ width: `max(${pct}%, 14px)` }} />
        </div>
        <span className="progress-count">
          {Math.min(stepIndex + 1, lesson.steps.length)}/{lesson.steps.length}
        </span>
        <LangSwitch />
      </header>
      {progress.done ? (
        <Finished lesson={lesson} onRestart={restart} onExit={onExit} />
      ) : (
        <StepView key={lesson.steps[stepIndex].id} step={lesson.steps[stepIndex]} onNext={next} />
      )}
    </div>
  );
}

function Figure({ step, solved }: { step: Step; solved: boolean }) {
  const f = step.figure;
  if (!f) return null;
  if (f.type === 'abacus')
    return (
      <div className="figure">
        <Abacus value={f.value} rods={f.rods} />
      </div>
    );
  if (f.type === 'numberline')
    return (
      <div className="figure">
        <NumberLine max={f.max} parts={f.parts} marks={f.marks} />
      </div>
    );
  return (
    <div className="figure">
      <BalanceScale scale={f.scale} x={f.x} boxLabel={f.boxLabel ?? '?'} holdLevel={f.holdLevel && !solved} />
      {f.showEquation && <Equation text={toEquation(f.scale, f.boxLabel ?? 'x')} />}
    </div>
  );
}

function StepView({ step, onNext }: { step: Step; onNext: () => void }) {
  const interaction = step.interaction;
  const widget = interaction ? widgetFor(interaction) : null;
  const config = interaction ? configOf(interaction) : null;

  const [state, setState] = useState(() => (widget ? widget.initial(config) : null));
  const [phase, setPhase] = useState<Phase>(interaction ? 'act' : 'solved');
  const [result, setResult] = useState<CheckResult | null>(null);
  const [misses, setMisses] = useState(0);
  const [skipped, setSkipped] = useState(false);
  const { u } = useT();

  const ready = widget ? widget.ready(config, state) : true;

  const check = useCallback(() => {
    if (!widget || !ready) return;
    const r = widget.check(config, state);
    setResult(r);
    if (r.correct) setPhase('solved');
    else {
      setPhase('wrong');
      setMisses((m) => m + 1);
    }
  }, [widget, config, state, ready]);

  const changeState = (s: unknown) => {
    setState(s);
    if (phase === 'wrong') setPhase('act');
  };

  // Enter key: check, or continue once solved.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Enter' || e.repeat) return;
      const target = e.target as HTMLElement;
      if (target.tagName === 'BUTTON' || target.getAttribute('role') === 'button') return;
      if (phase === 'solved') onNext();
      else if (ready) check();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [phase, ready, check, onNext]);

  const hint = misses > 0 && step.hints?.length ? step.hints[Math.min(misses, step.hints.length) - 1] : undefined;
  const Widget = widget?.Component;

  return (
    <main className="step">
      <section className="step-body">
        {step.eyebrow && (
          <p className="eyebrow">
            <Rich text={step.eyebrow} inline />
          </p>
        )}
        <div className="prompt">
          <Rich text={step.prompt} />
        </div>
        <Figure step={step} solved={phase === 'solved'} />
        {Widget && (
          <div className={`widget ${phase === 'wrong' ? `shake-${misses % 2}` : ''}`}>
            <Widget
              config={config}
              state={state}
              setState={changeState}
              locked={phase === 'solved'}
              wrong={phase === 'wrong'}
            />
          </div>
        )}
      </section>

      <footer
        className={`feedback feedback-${phase === 'solved' && interaction && !skipped ? 'correct' : phase} ${
          skipped ? 'feedback-skipped' : ''
        } ${!interaction ? 'feedback-plain' : ''}`}
      >
        <div className="feedback-inner">
          {phase === 'wrong' && (
            <div className="feedback-text" role="status" key={`wrong-${misses}`}>
              <p className="feedback-title">
                <span className="feedback-badge" aria-hidden>
                  <CrossIcon />
                </span>
                {u('notQuite')}
              </p>
              {result?.message && (
                <p>
                  <Rich text={result.message} inline />
                </p>
              )}
              {hint && (
                <p className="hint">
                  <span className="hint-label">{u('hint')}</span> <Rich text={hint} inline />
                </p>
              )}
            </div>
          )}
          {phase === 'solved' && (
            <div className="feedback-text" role="status">
              {interaction && (
                <p className="feedback-title">
                  <span className="feedback-badge" aria-hidden>
                    {skipped ? '!' : <CheckIcon />}
                    {!skipped && <Burst seed={step.id.length} />}
                  </span>
                  {skipped ? u('hereIsTheIdea') : u(pickPraise(step.id))}
                </p>
              )}
              {step.reveal && <Rich text={step.reveal} />}
            </div>
          )}
          <div className="feedback-actions">
            {phase !== 'solved' && misses >= 3 && (
              <button
                type="button"
                className="btn btn-ghost"
                onClick={() => {
                  setSkipped(true);
                  setPhase('solved');
                }}
              >
                {u('showMe')}
              </button>
            )}
            {phase === 'solved' ? (
              <button type="button" className="btn btn-primary" onClick={onNext} autoFocus>
                {u('continue')}
              </button>
            ) : (
              <button type="button" className="btn btn-primary" disabled={!ready || phase === 'wrong'} onClick={check}>
                {u('check')}
              </button>
            )}
          </div>
        </div>
      </footer>
    </main>
  );
}

const PRAISE: UiKey[] = ['praise1', 'praise2', 'praise3', 'praise4', 'praise5'];
function pickPraise(seed: string) {
  let h = 0;
  for (const c of seed) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  return PRAISE[h % PRAISE.length];
}

function Finished({ lesson, onRestart, onExit }: { lesson: Lesson; onRestart: () => void; onExit: () => void }) {
  const { t, u } = useT();
  return (
    <main className="step finished">
      <section className="step-body">
        <div className="finished-hero">
          <FinishArt />
          <Burst pieces={28} spread={170} seed={7} />
        </div>
        <p className="eyebrow">{u('lessonComplete')}</p>
        <h1>{t(lesson.title)}</h1>
        <p className="lead">{u('whatYouFound')}</p>
        <ul className="summary">
          {lesson.summary.map((s, i) => (
            <li key={i} style={{ animationDelay: `${300 + i * 90}ms` }}>
              <span className="summary-check" aria-hidden>
                <CheckIcon />
              </span>
              <span>
                <Rich text={s} inline />
              </span>
            </li>
          ))}
        </ul>
        <div className="finished-actions">
          <button type="button" className="btn btn-primary" onClick={onExit}>
            {u('backToLessons')}
          </button>
          <button type="button" className="btn btn-ghost" onClick={onRestart}>
            {u('playAgain')}
          </button>
        </div>
      </section>
    </main>
  );
}
