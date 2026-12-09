import type { WidgetDef, WidgetProps } from '../../engine/types';
import { Rich } from '../../engine/Rich';
import { useT, ut, type T } from '../../i18n';

/**
 * Build a word from letter tiles. Used for transliteration: the learner sees a
 * word in Cyrillic and spells it in Latin, one tile per sound (sh, ch, o‘...).
 */
export interface TilesConfig {
  /** The word to rewrite, shown in a card. */
  source: string;
  /** Small label above the source word, such as "Kirill". */
  sourceLabel?: T;
  /** What the word means, shown once solved. */
  meaning?: T;
  /** The correct spelling, as tiles. Compared as joined text, so `s`+`h` also spells `sh`. */
  answer: string[];
  /** Extra tiles that don't belong. Mixed in with the answer tiles. */
  distractors: string[];
}

/** Indices into the tile pool, in the order chosen. */
export type TilesState = number[];

/** A stable, scrambled pool: same order every render, different per word. */
export function poolOf(c: TilesConfig): string[] {
  const all = [...c.answer, ...c.distractors];
  let h = 0;
  for (const ch of c.source) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  const out = all.map((t, i) => ({ t, k: ((h ^ (i * 2654435761)) >>> 0) % 1000 }));
  out.sort((a, b) => a.k - b.k);
  return out.map((o) => o.t);
}

function TilesView({ config, state, setState, locked, wrong }: WidgetProps<TilesConfig, TilesState>) {
  const { u } = useT();
  const pool = poolOf(config);
  const used = new Set(state);

  return (
    <div className="tiles-widget">
      <div className="word-card">
        {config.sourceLabel && (
          <span className="word-card-label">
            <Rich text={config.sourceLabel} inline />
          </span>
        )}
        <span className="word-card-word">{config.source}</span>
        {locked && config.meaning && (
          <span className="word-card-meaning">
            <Rich text={config.meaning} inline />
          </span>
        )}
      </div>

      <div className="tiles-arrow" aria-hidden>
        <svg viewBox="0 0 24 24" width="26" height="26">
          <path d="M12 4v14M6 12l6 6 6-6" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>

      <div
        className={`tiles-answer ${locked ? 'is-solved' : ''} ${wrong ? 'is-wrong' : ''} ${state.length === 0 ? 'is-empty' : ''}`}
        aria-label={state.map((i) => pool[i]).join('')}
        aria-live="polite"
      >
        {state.map((i, k) => (
          <button
            key={`${i}-${k}`}
            type="button"
            className="tile tile-placed"
            disabled={locked}
            style={{ animationDelay: locked ? `${k * 60}ms` : undefined }}
            aria-label={`${pool[i]} – ${u('tilesTapToRemove')}`}
            onClick={() => setState(state.filter((_, j) => j !== k))}
          >
            {pool[i]}
          </button>
        ))}
        {!locked && <span className="tiles-caret" aria-hidden />}
      </div>

      {!locked && (
        <>
          <div className="tiles-pool">
            {pool.map((t, i) => (
              <button
                key={i}
                type="button"
                className={`tile ${used.has(i) ? 'is-used' : ''}`}
                disabled={used.has(i)}
                onClick={() => setState([...state, i])}
              >
                {t}
              </button>
            ))}
          </div>
          <div className="scale-tools">
            <button type="button" className="btn btn-ghost" disabled={state.length === 0} onClick={() => setState(state.slice(0, -1))}>
              <span aria-hidden>↶</span> {u('undo')}
            </button>
            <button type="button" className="btn btn-ghost" disabled={state.length === 0} onClick={() => setState([])}>
              <span aria-hidden>↺</span> {u('tilesClear')}
            </button>
          </div>
        </>
      )}
    </div>
  );
}

export const tilesWidget: WidgetDef<TilesConfig, TilesState> = {
  initial: () => [],
  ready: (_c, s) => s.length > 0,
  check: (c, s) => {
    const pool = poolOf(c);
    const built = s.map((i) => pool[i]).join('');
    if (built === c.answer.join('')) return { correct: true };
    if (s.length !== c.answer.length) return { correct: false, message: ut('tilesWrongLen') };
    return { correct: false };
  },
  Component: TilesView,
};
