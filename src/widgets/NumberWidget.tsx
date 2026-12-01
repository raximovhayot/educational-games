import type { WidgetDef, WidgetProps } from '../engine/types';
import { Rich } from '../engine/Rich';

export interface NumberConfig {
  answer: number;
  label?: string;
  unit?: string;
}

function NumberView({ config, state, setState, locked }: WidgetProps<NumberConfig, string>) {
  return (
    <label className="answer-row">
      {config.label && <Rich text={config.label} inline />}
      <input
        type="number"
        inputMode="numeric"
        className="number-input"
        value={state}
        disabled={locked}
        autoFocus
        onChange={(e) => setState(e.target.value)}
      />
      {config.unit && <span>{config.unit}</span>}
    </label>
  );
}

export const numberWidget: WidgetDef<NumberConfig, string> = {
  initial: () => '',
  ready: (_c, s) => s.trim() !== '' && !Number.isNaN(Number(s)),
  check: (config, state) => ({ correct: Number(state) === config.answer }),
  Component: NumberView,
};
