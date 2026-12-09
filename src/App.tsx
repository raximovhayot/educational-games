import { useEffect, useState } from 'react';
import { LessonPlayer } from './engine/LessonPlayer';
import { loadProgress } from './engine/progress';
import { BalanceScale } from './widgets/balance/BalanceScale';
import { Abacus } from './widgets/abacus/Abacus';
import { NumberLine } from './widgets/numberline/NumberLine';
import { lessons } from './lessons';
import { BrandMark } from './engine/icons';
import { LangSwitch, useT } from './i18n';

/** Very small hash router: `#/lesson/<id>` opens a lesson, anything else is home. */
function useRoute() {
  const [hash, setHash] = useState(() => window.location.hash);
  useEffect(() => {
    const onChange = () => setHash(window.location.hash);
    window.addEventListener('hashchange', onChange);
    return () => window.removeEventListener('hashchange', onChange);
  }, []);
  return hash;
}

/** The picture on each lesson card. */
function LessonArt({ id }: { id: string }) {
  switch (id) {
    case 'mental-arithmetic':
      return (
        <div className="lesson-card-art art-abacus" aria-hidden>
          <Abacus value={27} rods={2} />
        </div>
      );
    case 'fractions-number-line':
      return (
        <div className="lesson-card-art art-numberline" aria-hidden>
          <NumberLine max={1} parts={4} marker={3} />
        </div>
      );
    case 'alifbo':
      return (
        <div className="lesson-card-art art-alifbo" aria-hidden>
          <div className="card-alifbo">
            <span className="card-cyr">Ш</span>
            <span className="card-alifbo-arrow">→</span>
            <span className="tile tile-placed">sh</span>
          </div>
        </div>
      );
    default:
      return (
        <div className="lesson-card-art" aria-hidden>
          <BalanceScale scale={{ left: { boxes: 1, blocks: 2 }, right: { boxes: 0, blocks: 5 } }} x={3} />
        </div>
      );
  }
}

export function App() {
  const hash = useRoute();
  const { t, u } = useT();
  const match = hash.match(/^#\/lesson\/([\w-]+)/);
  const lesson = match ? lessons.find((l) => l.id === match[1]) : undefined;

  useEffect(() => {
    document.title = lesson ? `${t(lesson.title)} · ${u('brand')}` : u('brand');
  });

  if (lesson) return <LessonPlayer lesson={lesson} onExit={() => (window.location.hash = '')} />;

  return (
    <main className="home">
      <header className="home-header">
        <div className="home-topbar">
          <div className="brand">
            <BrandMark />
            <span className="brand-name">{u('brand')}</span>
          </div>
          <LangSwitch />
        </div>
        <p className="eyebrow">{u('homeEyebrow')}</p>
        <h1>{u('homeTitle')}</h1>
        <p className="home-lead">{u('homeLead')}</p>
      </header>
      <ul className="lesson-list">
        {lessons.map((l) => {
          const p = loadProgress(l.id);
          const label = p.done ? u('playAgain') : p.step > 0 ? u('continue') : u('start');
          const pct = p.done ? 100 : Math.round((p.step / l.steps.length) * 100);
          return (
            <li key={l.id}>
              <a className="lesson-card" href={`#/lesson/${l.id}`}>
                <LessonArt id={l.id} />
                <div className="lesson-card-text">
                  <h2>{t(l.title)}</h2>
                  <p>{t(l.subtitle)}</p>
                  <p className="meta">
                    {l.topic && <span className="chip">{t(l.topic)}</span>}
                    <span>{u('minutes', { n: l.minutes })}</span>
                    <span aria-hidden>·</span>
                    <span>{u('steps', { n: l.steps.length })}</span>
                    {p.done && <span className="chip chip-good">{u('completed')}</span>}
                  </p>
                  {pct > 0 && (
                    <div className="card-progress" aria-hidden>
                      <div style={{ width: `${pct}%` }} />
                    </div>
                  )}
                  <span className="btn btn-primary">{label}</span>
                </div>
              </a>
            </li>
          );
        })}
      </ul>
    </main>
  );
}
