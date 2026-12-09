import type { WidgetDef, WidgetProps } from '../../engine/types';
import { useT, ut } from '../../i18n';
import { Equation } from '../balance/Equation';
import { Abacus } from './Abacus';
import { frameValue, tapOne, toFrame, toggleFive, type Frame } from './model';

export interface AbacusConfig {
  rods: number;
  /** The number on the frame when the step opens. */
  start?: number;
  /** The number the learner must end up with. */
  target: number;
  /** A sum to show above the frame, such as `4 + 3`. Shown as `4 + 3 = ?`. */
  expr?: string;
  /** Hide the live readout, so the learner has to read the beads. */
  hideValue?: boolean;
}

function AbacusView({ config, state, setState, locked }: WidgetProps<AbacusConfig, Frame>) {
  const { u } = useT();
  const value = frameValue(state);
  return (
    <div className="abacus-widget">
      {config.expr ? (
        <Equation text={`${config.expr} = ${locked ? config.target : '?'}`} />
      ) : (
        <p className="abacus-goal">
          <span className="chip">{u('abacusMakeTarget', { n: config.target })}</span>
        </p>
      )}
      <Abacus
        frame={state}
        onFive={locked ? undefined : (rod) => setState(toggleFive(state, rod))}
        onOne={locked ? undefined : (rod, bead) => setState(tapOne(state, rod, bead))}
      />
      <div className="abacus-footer">
        {!config.hideValue && (
          <p className={`abacus-readout ${value === config.target && locked ? 'is-done' : ''}`} aria-live="polite">
            <span>{u('abacusValue')}</span>
            <strong key={value}>{value}</strong>
          </p>
        )}
        {!locked && (
          <button
            type="button"
            className="btn btn-ghost"
            disabled={value === (config.start ?? 0)}
            onClick={() => setState(toFrame(config.start ?? 0, config.rods))}
          >
            <span aria-hidden>↺</span> {u('startOver')}
          </button>
        )}
      </div>
    </div>
  );
}

export const abacusWidget: WidgetDef<AbacusConfig, Frame> = {
  initial: (c) => toFrame(c.start ?? 0, c.rods),
  ready: (c, s) => frameValue(s) !== (c.start ?? 0),
  check: (c, s) => {
    const v = frameValue(s);
    return v === c.target ? { correct: true } : { correct: false, message: ut('abacusWrong', { n: v }) };
  },
  Component: AbacusView,
};
