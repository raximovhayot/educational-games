import type { BalanceConfig, WidgetDef, WidgetProps } from '../../engine/types';
import { BalanceScale } from './BalanceScale';
import { Equation } from './Equation';
import type { ScaleState } from './model';
import { canDivide, divide, isBalanced, isolatedSide, removeItem, toEquation } from './model';

export interface BalanceState {
  history: ScaleState[];
  value: string;
}

const current = (s: BalanceState) => s.history[s.history.length - 1];

function BalanceView({ config, state, setState, locked }: WidgetProps<BalanceConfig, BalanceState>) {
  const scale = current(state);
  const balanced = isBalanced(scale, config.x);
  const isolated = isolatedSide(scale);
  const symbol = config.boxLabel === '?' || !config.boxLabel ? '?' : config.boxLabel;
  const push = (next: ScaleState) => {
    if (next !== scale) setState({ ...state, history: [...state.history, next] });
  };

  let status: string;
  if (!balanced) status = 'The scale tipped. It no longer tells us anything true. Even it out, or undo.';
  else if (isolated) status = 'A box is on its own and the scale still balances.';
  else status = 'Balanced. Tap an item to take it off the scale.';

  return (
    <div className="balance-widget">
      <BalanceScale
        scale={scale}
        x={config.x}
        boxLabel={symbol}
        onRemove={locked ? undefined : (side, kind) => push(removeItem(scale, side, kind))}
      />
      {config.showEquation && (
        <Equation text={toEquation(scale, symbol)} isFalse={!balanced} />
      )}
      <p className={`scale-status ${balanced ? (isolated ? 'is-done' : 'is-ok') : 'is-warn'}`} aria-live="polite">
        <span className="scale-status-dot" aria-hidden />
        {status}
      </p>
      {!locked && (
        <div className="scale-tools">
          {(config.divideBy ?? []).map((n) => (
            <button
              key={n}
              type="button"
              className="btn btn-soft"
              disabled={!canDivide(scale, n)}
              onClick={() => push(divide(scale, n))}
              title={`Split each side into ${n} equal groups and keep one group`}
            >
              <span className="tool-icon" aria-hidden>
                ÷{n}
              </span>
              Split both sides into {n} groups
            </button>
          ))}
          <button
            type="button"
            className="btn btn-ghost"
            disabled={state.history.length < 2}
            onClick={() => setState({ ...state, history: state.history.slice(0, -1) })}
          >
            <span aria-hidden>↶</span> Undo
          </button>
          <button
            type="button"
            className="btn btn-ghost"
            disabled={state.history.length < 2}
            onClick={() => setState({ history: [config.start], value: '' })}
          >
            <span aria-hidden>↺</span> Start over
          </button>
        </div>
      )}
      {isolated && balanced && (
        <label className="answer-row">
          <span>
            One {symbol === '?' ? 'box' : <code>{symbol}</code>} weighs
          </span>
          <input
            type="number"
            inputMode="numeric"
            className="number-input"
            value={state.value}
            disabled={locked}
            autoFocus
            onChange={(e) => setState({ ...state, value: e.target.value })}
          />
          <span>kg</span>
        </label>
      )}
    </div>
  );
}

export const balanceWidget: WidgetDef<BalanceConfig, BalanceState> = {
  initial: (config) => ({ history: [config.start], value: '' }),
  ready: (config, state) => {
    const scale = current(state);
    return isBalanced(scale, config.x) && isolatedSide(scale) !== null && state.value.trim() !== '';
  },
  check: (config, state) => {
    const scale = current(state);
    if (!isBalanced(scale, config.x)) {
      return { correct: false, message: 'The scale has to be balanced for it to tell you the weight.' };
    }
    if (!isolatedSide(scale)) {
      return { correct: false, message: 'Get a single box alone on one side first.' };
    }
    const value = Number(state.value);
    if (value === config.x) return { correct: true };
    const side = isolatedSide(scale)!;
    const other = side === 'left' ? scale.right : scale.left;
    return {
      correct: false,
      message: `Look at the other side: the box balances ${other.blocks} blocks, and each block is 1 kg.`,
    };
  },
  Component: BalanceView,
};
