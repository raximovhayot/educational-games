import { useId } from 'react';
import { useT } from '../../i18n';
import type { Frame } from './model';
import { placeName, toFrame } from './model';

interface Props {
  /** Either a frame (interactive widgets) or a plain value (figures). */
  frame?: Frame;
  value?: number;
  rods?: number;
  onFive?: (rod: number) => void;
  onOne?: (rod: number, bead: number) => void;
  /** Rods whose digit should glow, such as the rod being worked on. */
  highlight?: number[];
}

const RW = 104; // rod pitch
const PAD = 26;
const TOP = 20; // inner top of frame
const BAR_Y = 118; // top of the reckoning bar
const BAR_H = 14;
const BOTTOM = 316; // inner bottom of frame
const BEAD_W = 76;
const BEAD_H = 30;
const GAP = 1;

const fiveY = (on: boolean) => (on ? BAR_Y - BEAD_H / 2 - GAP : TOP + BEAD_H / 2 + 3);
const oneY = (i: number, up: boolean) =>
  up ? BAR_Y + BAR_H + GAP + BEAD_H / 2 + i * (BEAD_H + GAP) : BOTTOM - 3 - BEAD_H / 2 - (3 - i) * (BEAD_H + GAP);

const BEAD_PATH = `M ${-BEAD_W / 2} 0 Q ${-BEAD_W / 2 + 6} ${-BEAD_H / 2} 0 ${-BEAD_H / 2} Q ${BEAD_W / 2 - 6} ${-BEAD_H / 2} ${BEAD_W / 2} 0 Q ${BEAD_W / 2 - 6} ${BEAD_H / 2} 0 ${BEAD_H / 2} Q ${-BEAD_W / 2 + 6} ${BEAD_H / 2} ${-BEAD_W / 2} 0 Z`;

function Bead({
  kind,
  x,
  y,
  on,
  gid,
  label,
  onActivate,
}: {
  kind: 'five' | 'one';
  x: number;
  y: number;
  on: boolean;
  gid: string;
  label?: string;
  onActivate?: () => void;
}) {
  const interactive = Boolean(onActivate);
  return (
    <g
      className={`bead bead-${kind} ${on ? 'is-on' : ''} ${interactive ? 'is-interactive' : ''}`}
      style={{ transform: `translate(${x}px, ${y}px)` }}
      role={interactive ? 'button' : undefined}
      tabIndex={interactive ? 0 : undefined}
      aria-label={interactive ? label : undefined}
      aria-pressed={interactive ? on : undefined}
      onClick={onActivate}
      onKeyDown={
        interactive
          ? (e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                e.stopPropagation();
                onActivate?.();
              }
            }
          : undefined
      }
    >
      <g className="bead-body">
        <path d={BEAD_PATH} className="bead-edge" transform="translate(0 2.5)" />
        <path d={BEAD_PATH} fill={`url(#${gid}-${kind})`} />
        <path d={BEAD_PATH} fill={`url(#${gid}-gloss)`} />
        <ellipse className="bead-shine" cx={-12} cy={-8} rx={14} ry={3.2} />
      </g>
    </g>
  );
}

/** An SVG counting frame. Beads slide with a springy transition when the frame changes. */
export function Abacus({ frame: given, value = 0, rods = 1, onFive, onOne, highlight }: Props) {
  const { u } = useT();
  const frame = given ?? toFrame(value, rods);
  const gid = useId().replace(/:/g, '');
  const n = frame.length;
  const W = n * RW + PAD * 2;
  const H = BOTTOM + TOP + (n > 1 ? 34 : 4);
  const rodX = (i: number) => PAD + RW / 2 + i * RW;

  return (
    <svg className="abacus" viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`${u('abacusValue')}: ${frame.map((r) => (r.five ? 5 : 0) + r.ones).join('')}`}>
      <defs>
        <linearGradient id={`${gid}-five`} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" style={{ stopColor: 'var(--color-box-hi)' }} />
          <stop offset="1" style={{ stopColor: 'var(--color-box)' }} />
        </linearGradient>
        <linearGradient id={`${gid}-one`} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" style={{ stopColor: 'var(--color-block-hi)' }} />
          <stop offset="1" style={{ stopColor: 'var(--color-block)' }} />
        </linearGradient>
        <radialGradient id={`${gid}-gloss`} cx="0.35" cy="0.25" r="0.7">
          <stop offset="0" stopColor="#fff" stopOpacity="0.35" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${gid}-wood`} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" style={{ stopColor: 'var(--scale-beam-hi)' }} />
          <stop offset="1" style={{ stopColor: 'var(--scale-beam)' }} />
        </linearGradient>
      </defs>

      {/* back panel */}
      <rect className="abacus-panel" x={8} y={6} width={W - 16} height={BOTTOM + 8} rx={18} />

      {/* rods */}
      {frame.map((_, i) => (
        <rect key={i} className={`abacus-rod ${highlight?.includes(i) ? 'is-hot' : ''}`} x={rodX(i) - 3} y={TOP} width={6} height={BOTTOM - TOP} rx={3} />
      ))}

      {/* frame */}
      <rect x={4} y={2} width={W - 8} height={TOP} rx={9} fill={`url(#${gid}-wood)`} />
      <rect x={4} y={BOTTOM} width={W - 8} height={TOP} rx={9} fill={`url(#${gid}-wood)`} />
      <rect x={4} y={2} width={14} height={BOTTOM + TOP - 2} rx={7} fill={`url(#${gid}-wood)`} />
      <rect x={W - 18} y={2} width={14} height={BOTTOM + TOP - 2} rx={7} fill={`url(#${gid}-wood)`} />
      <rect className="abacus-bar" x={10} y={BAR_Y} width={W - 20} height={BAR_H} rx={4} />
      <rect className="abacus-bar-shine" x={14} y={BAR_Y + 2.5} width={W - 28} height={2.5} rx={1.25} />
      {frame.map((_, i) => (
        <circle key={i} className="abacus-dot" cx={rodX(i)} cy={BAR_Y + BAR_H / 2} r={3} />
      ))}

      {/* beads */}
      {frame.map((r, i) => (
        <g key={i}>
          <Bead
            kind="five"
            x={rodX(i)}
            y={fiveY(r.five)}
            on={r.five}
            gid={gid}
            label={`${u(placeName(n - 1 - i))}: ${u('heavenBead')} (5)`}
            onActivate={onFive ? () => onFive(i) : undefined}
          />
          {[0, 1, 2, 3].map((b) => (
            <Bead
              key={b}
              kind="one"
              x={rodX(i)}
              y={oneY(b, b < r.ones)}
              on={b < r.ones}
              gid={gid}
              label={`${u(placeName(n - 1 - i))}: ${u('earthBead')} ${b + 1}`}
              onActivate={onOne ? () => onOne(i, b) : undefined}
            />
          ))}
        </g>
      ))}

      {/* place labels */}
      {n > 1 &&
        frame.map((_, i) => (
          <text key={i} className="abacus-place" x={rodX(i)} y={H - 10} textAnchor="middle">
            {u(placeName(n - 1 - i))}
          </text>
        ))}
    </svg>
  );
}
