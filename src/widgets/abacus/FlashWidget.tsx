import { useEffect, useRef, useState } from 'react';
import type { WidgetDef, WidgetProps } from '../../engine/types';
import { useT } from '../../i18n';
import { prefersReducedMotion } from '../../engine/motion';

/**
 * Flash anzan style practice: numbers flash one at a time and the learner
 * keeps a running total in their head (picturing the beads), then types it.
 */
export interface FlashConfig {
  /** The first number, then signed steps: [3, 4, -2] means 3 + 4 − 2. */
  numbers: number[];
  /** Milliseconds each number stays on screen. */
  interval?: number;
}

export interface FlashState {
  seen: boolean;
  value: string;
}

const sign = (n: number, i: number) => (i === 0 ? String(n) : n < 0 ? `− ${-n}` : `+ ${n}`);

function FlashView({ config, state, setState, locked }: WidgetProps<FlashConfig, FlashState>) {
  const { u } = useT();
  const [shown, setShown] = useState<number>(-1); // index on screen, -1 idle
  const timers = useRef<number[]>([]);
  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  const play = () => {
    timers.current.forEach(clearTimeout);
    const step = (config.interval ?? 1100) * (prefersReducedMotion() ? 1.4 : 1);
    config.numbers.forEach((_, i) => {
      timers.current.push(window.setTimeout(() => setShown(i), 350 + i * step));
    });
    timers.current.push(
      window.setTimeout(() => {
        setShown(-1);
        setState({ ...state, seen: true });
      }, 350 + config.numbers.length * step),
    );
    setShown(-2); // "get ready" beat
  };

  const playing = shown !== -1;
  return (
    <div className="flash-widget">
      <div className={`flash-card ${playing ? 'is-playing' : ''}`} aria-live="assertive">
        {shown >= 0 ? (
          <span className={`flash-num ${config.numbers[shown] < 0 ? 'is-minus' : ''}`} key={shown}>
            {sign(config.numbers[shown], shown)}
          </span>
        ) : shown === -2 ? (
          <span className="flash-ready" key="ready">
            •••
          </span>
        ) : locked ? (
          <span className="flash-num is-total" key="total">
            {config.numbers.map((n, i) => sign(n, i)).join(' ')} = {config.numbers.reduce((a, b) => a + b, 0)}
          </span>
        ) : (
          <span className="flash-idle">{u('flashReady')}</span>
        )}
      </div>
      <div className="flash-dots" aria-hidden>
        {config.numbers.map((_, i) => (
          <span key={i} className={shown >= i || (state.seen && shown === -1) ? 'is-on' : ''} />
        ))}
      </div>
      {!locked && (
        <div className="scale-tools">
          <button type="button" className="btn btn-soft" disabled={playing} onClick={play}>
            <span className="tool-icon" aria-hidden>
              ▶
            </span>
            {state.seen ? u('flashAgain') : u('flashPlay')}
          </button>
        </div>
      )}
      {state.seen && !playing && (
        <label className="answer-row">
          <span>{u('flashSum')}</span>
          <input
            type="number"
            inputMode="numeric"
            className="number-input"
            value={state.value}
            disabled={locked}
            autoFocus
            onChange={(e) => setState({ ...state, value: e.target.value })}
          />
        </label>
      )}
    </div>
  );
}

export const flashWidget: WidgetDef<FlashConfig, FlashState> = {
  initial: () => ({ seen: false, value: '' }),
  ready: (_c, s) => s.seen && s.value.trim() !== '' && !Number.isNaN(Number(s.value)),
  check: (c, s) => ({ correct: Number(s.value) === c.numbers.reduce((a, b) => a + b, 0) }),
  Component: FlashView,
};
