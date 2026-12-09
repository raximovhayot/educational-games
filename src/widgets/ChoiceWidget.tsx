import type { ChoiceOption, WidgetDef, WidgetProps } from '../engine/types';
import { Rich } from '../engine/Rich';

export interface ChoiceConfig {
  options: ChoiceOption[];
  answer: string;
}

function ChoiceView({ config, state, setState, locked, wrong }: WidgetProps<ChoiceConfig, string | null>) {
  return (
    <div className="choices" role="radiogroup">
      {config.options.map((opt, i) => {
        const selected = state === opt.id;
        const solved = locked && opt.id === config.answer;
        const missed = wrong && selected;
        return (
          <button
            key={opt.id}
            type="button"
            role="radio"
            aria-checked={selected}
            disabled={locked}
            className={`choice ${selected ? 'is-selected' : ''} ${solved ? 'is-correct' : ''} ${missed ? 'is-wrong' : ''} ${
              locked && !solved ? 'is-faded' : ''
            }`}
            onClick={() => setState(opt.id)}
          >
            <span className="choice-key" aria-hidden>
              {solved ? '✓' : missed ? '✕' : String.fromCharCode(65 + i)}
            </span>
            <span className="choice-label">
              <Rich text={opt.label} inline />
            </span>
          </button>
        );
      })}
    </div>
  );
}

export const choiceWidget: WidgetDef<ChoiceConfig, string | null> = {
  initial: () => null,
  ready: (_c, s) => s !== null,
  check: (config, state) => {
    if (state === config.answer) return { correct: true };
    const picked = config.options.find((o) => o.id === state);
    return { correct: false, message: picked?.feedback };
  },
  Component: ChoiceView,
};
