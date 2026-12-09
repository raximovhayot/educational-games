/** Small inline icons and illustrations. All original, drawn in SVG so they inherit theme colors. */

export function CheckIcon() {
  return (
    <svg viewBox="0 0 24 24" width="1em" height="1em" aria-hidden>
      <path d="M5 12.5l4.2 4.2L19 7" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function CrossIcon() {
  return (
    <svg viewBox="0 0 24 24" width="1em" height="1em" aria-hidden>
      <path d="M7 7l10 10M17 7L7 17" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" />
    </svg>
  );
}

export function CloseIcon() {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden>
      <path d="M6 6l12 12M18 6L6 18" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" />
    </svg>
  );
}

/** The app's mark: a level beam on a post, with one gold block and one coral box. */
export function BrandMark({ size = 36 }: { size?: number }) {
  return (
    <svg viewBox="0 0 40 40" width={size} height={size} aria-hidden className="brand-mark">
      <rect width="40" height="40" rx="11" fill="var(--color-accent)" />
      <rect x="18.5" y="13" width="3" height="18" rx="1.5" fill="var(--color-accent-ink)" opacity="0.9" />
      <rect x="13" y="29.5" width="14" height="3.5" rx="1.75" fill="var(--color-accent-ink)" opacity="0.9" />
      <rect x="7" y="12" width="26" height="3.2" rx="1.6" fill="var(--color-accent-ink)" />
      <rect x="7.5" y="5" width="7" height="7" rx="2" fill="var(--color-box)" />
      <rect x="26" y="6.5" width="5.5" height="5.5" rx="1.6" fill="var(--color-block)" />
      <circle cx="20" cy="13.6" r="2.6" fill="var(--color-block)" />
    </svg>
  );
}

/** Finish screen art: a medal with a balanced beam, ringed by sparkles. */
export function FinishArt() {
  const sparkle = (x: number, y: number, s: number, c: string, d: number) => (
    <path
      className="sparkle"
      style={{ animationDelay: `${d}ms`, transformOrigin: `${x}px ${y}px` }}
      d={`M ${x} ${y - s} Q ${x} ${y} ${x + s} ${y} Q ${x} ${y} ${x} ${y + s} Q ${x} ${y} ${x - s} ${y} Q ${x} ${y} ${x} ${y - s} Z`}
      fill={c}
    />
  );
  return (
    <svg viewBox="0 0 220 170" className="finish-art" aria-hidden>
      <defs>
        <radialGradient id="medal-face" cx="0.35" cy="0.3" r="0.85">
          <stop offset="0" style={{ stopColor: 'var(--color-accent-hi)' }} />
          <stop offset="1" style={{ stopColor: 'var(--color-accent)' }} />
        </radialGradient>
      </defs>
      <g className="medal">
        <path d="M 86 112 L 74 160 L 94 150 L 104 166 L 112 118 Z" fill="var(--color-box)" />
        <path d="M 134 112 L 146 160 L 126 150 L 116 166 L 108 118 Z" fill="var(--color-box-edge)" />
        <circle cx="110" cy="80" r="52" fill="var(--color-block)" />
        <circle cx="110" cy="80" r="44" fill="url(#medal-face)" />
        <circle cx="110" cy="80" r="44" fill="none" stroke="var(--color-block-hi)" strokeWidth="2" strokeDasharray="2 6" />
        <rect x="107.5" y="68" width="5" height="34" rx="2.5" fill="#fff" />
        <rect x="96" y="100" width="28" height="6" rx="3" fill="#fff" />
        <rect x="80" y="64" width="60" height="6" rx="3" fill="#fff" />
        <rect x="80" y="50" width="13" height="13" rx="3.5" fill="var(--color-box)" />
        <rect x="128" y="52" width="11" height="11" rx="3" fill="var(--color-block)" />
        <circle cx="110" cy="67" r="4.5" fill="var(--color-block)" />
      </g>
      {sparkle(34, 50, 10, 'var(--color-block)', 0)}
      {sparkle(190, 40, 8, 'var(--color-accent)', 200)}
      {sparkle(186, 118, 11, 'var(--color-box)', 400)}
      {sparkle(28, 122, 7, 'var(--color-good)', 600)}
      {sparkle(60, 16, 6, 'var(--color-box)', 300)}
      {sparkle(160, 12, 5, 'var(--color-good)', 500)}
    </svg>
  );
}
