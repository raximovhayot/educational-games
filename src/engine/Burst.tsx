import { useMemo, type CSSProperties } from 'react';

const COLORS = ['var(--color-block)', 'var(--color-box)', 'var(--color-accent)', 'var(--color-good)', 'var(--color-accent-hi)'];

/**
 * A small celebratory burst of confetti. Pure CSS: each piece gets its own
 * angle, distance and spin through custom properties. Hidden with reduced motion.
 */
export function Burst({ pieces = 18, spread = 90, seed = 1 }: { pieces?: number; spread?: number; seed?: number }) {
  const bits = useMemo(() => {
    let s = seed * 9301 + 49297;
    const rand = () => {
      s = (s * 9301 + 49297) % 233280;
      return s / 233280;
    };
    return Array.from({ length: pieces }, (_, i) => {
      const angle = (i / pieces) * Math.PI * 2 + rand() * 0.5;
      const dist = spread * (0.55 + rand() * 0.6);
      return {
        dx: Math.cos(angle) * dist,
        dy: Math.sin(angle) * dist * 0.8 - 18,
        rot: Math.round(rand() * 540 - 270),
        delay: Math.round(rand() * 80),
        color: COLORS[i % COLORS.length],
        shape: i % 3,
      };
    });
  }, [pieces, spread, seed]);

  return (
    <span className="burst" aria-hidden>
      {bits.map((b, i) => (
        <span
          key={i}
          className={`burst-bit shape-${b.shape}`}
          style={
            {
              '--dx': `${b.dx}px`,
              '--dy': `${b.dy}px`,
              '--rot': `${b.rot}deg`,
              '--delay': `${b.delay}ms`,
              background: b.color,
            } as CSSProperties
          }
        />
      ))}
    </span>
  );
}
