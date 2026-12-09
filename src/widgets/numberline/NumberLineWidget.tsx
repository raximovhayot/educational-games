import type { WidgetDef, WidgetProps } from '../../engine/types';
import { useT, ut } from '../../i18n';
import { NumberLine } from './NumberLine';
import { formatFraction, regrid, sameValue } from './model';

export interface NumberLineConfig {
  max: number;
  /** Parts per whole when the step opens. */
  parts: number;
  /** Let the learner change the parts per whole, within [min, max]. */
  adjustable?: [number, number];
  /** Where the marker must go, as [numerator, denominator]. */
  target: [number, number];
}

export interface NumberLineState {
  parts: number;
  marker: number | null;
}

/** A stacked fraction in the math font, such as ³⁄₄ drawn as 3 over 4. */
export function Fraction({ n, d, className = '' }: { n: number; d: number; className?: string }) {
  if (n % d === 0)
    return (
      <span className={`frac is-whole ${className}`}>
        <span>{n / d}</span>
      </span>
    );
  return (
    <span className={`frac ${className}`} aria-label={`${n}/${d}`}>
      <span className="frac-n">{n}</span>
      <span className="frac-bar" />
      <span className="frac-d">{d}</span>
    </span>
  );
}

function NumberLineView({ config, state, setState, locked }: WidgetProps<NumberLineConfig, NumberLineState>) {
  const { u } = useT();
  const [lo, hi] = config.adjustable ?? [state.parts, state.parts];
  const setParts = (p: number) => setState({ parts: p, marker: regrid(state.marker, state.parts, p) });

  return (
    <div className="nl-widget">
      <div className="nl-target">
        <span className="nl-target-label">{u('nlMarker')}</span>
        <Fraction n={config.target[0]} d={config.target[1]} />
      </div>
      <NumberLine
        max={config.max}
        parts={state.parts}
        marker={state.marker}
        solved={locked}
        onPick={locked ? undefined : (t) => setState({ ...state, marker: t })}
      />
      <div className="nl-footer">
        {config.adjustable && !locked && (
          <div className="stepper" role="group" aria-label={u('nlPartsLabel')}>
            <button type="button" className="stepper-btn" aria-label={u('nlFewer')} disabled={state.parts <= lo} onClick={() => setParts(state.parts - 1)}>
              −
            </button>
            <span className="stepper-text" aria-live="polite">
              {u('nlParts', { n: state.parts })}
            </span>
            <button type="button" className="stepper-btn" aria-label={u('nlMore')} disabled={state.parts >= hi} onClick={() => setParts(state.parts + 1)}>
              +
            </button>
          </div>
        )}
        <p className={`nl-readout ${state.marker === null ? 'is-empty' : ''}`} aria-live="polite">
          {state.marker === null ? (
            <span className="nl-readout-hint">{u('nlDrag')}</span>
          ) : (
            <Fraction n={state.marker} d={state.parts} key={`${state.marker}/${state.parts}`} className="is-pop" />
          )}
        </p>
      </div>
    </div>
  );
}

export const numberLineWidget: WidgetDef<NumberLineConfig, NumberLineState> = {
  initial: (c) => ({ parts: c.parts, marker: null }),
  ready: (_c, s) => s.marker !== null,
  check: (c, s) => {
    if (s.marker !== null && sameValue([s.marker, s.parts], c.target)) return { correct: true };
    const target = c.target[0] / c.target[1];
    const reachable = Number.isInteger(target * s.parts);
    return {
      correct: false,
      message: reachable ? ut('nlAt', { v: formatFraction(s.marker ?? 0, s.parts) }) : ut('nlNoTick'),
    };
  },
  Component: NumberLineView,
};
