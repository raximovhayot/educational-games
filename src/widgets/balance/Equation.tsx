/** Typesets a "2x + 4 = 10" string: variables in italic coral, operators spaced out. */
export function Equation({ text, isFalse = false }: { text: string; isFalse?: boolean }) {
  const shown = isFalse ? text.replace(' = ', ' ≠ ') : text;
  const tokens = shown.split(' ');
  return (
    <p className={`equation ${isFalse ? 'is-false' : ''}`} aria-live="polite" aria-label={shown}>
      <span className="equation-card" key={shown}>
        {tokens.map((t, i) => {
          if (t === '=' || t === '≠' || t === '+' || t === '−' || t === '-')
            return (
              <span key={i} className={`eq-op ${t === '≠' ? 'is-neq' : ''}`}>
                {t}
              </span>
            );
          const m = t.match(/^(\d*)([^\d]+)$/);
          if (m)
            return (
              <span key={i} className="eq-term">
                {m[1] && <span className="eq-num">{m[1]}</span>}
                <span className="eq-var">{m[2]}</span>
              </span>
            );
          return (
            <span key={i} className="eq-num">
              {t}
            </span>
          );
        })}
      </span>
    </p>
  );
}
