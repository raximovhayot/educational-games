import { useEffect, useId, useRef, useState, type PointerEvent as RPointerEvent, type RefObject } from 'react';
import { useSpring } from '../../engine/motion';
import { useT } from '../../i18n';
import { formatFraction } from './model';

export interface Mark {
  at: [number, number];
  label?: string;
  tone?: 'accent' | 'box' | 'good';
}

interface Props {
  max: number;
  /** Equal parts per whole. */
  parts: number;
  /** Static pins (figures). */
  marks?: Mark[];
  /** The learner's marker, in ticks from 0. */
  marker?: number | null;
  onPick?: (tick: number) => void;
  solved?: boolean;
}

const H = 168;
const X0 = 52;
const LINE_Y = 112;

/**
 * Draw at the container's real width (between 320 and 640 units), so ticks,
 * numbers and the marker keep a readable size on phones instead of shrinking.
 */
function useWidth(ref: RefObject<SVGSVGElement>) {
  const [w, setW] = useState(640);
  useEffect(() => {
    const el = ref.current?.parentElement;
    if (!el || typeof ResizeObserver === 'undefined') return;
    const ro = new ResizeObserver(([e]) => setW(Math.max(320, Math.min(640, Math.round(e.contentRect.width)))));
    ro.observe(el);
    return () => ro.disconnect();
  }, [ref]);
  return w;
}

function Pin({ x, tone, label, lift = 0 }: { x: number; tone: string; label?: string; lift?: number }) {
  return (
    <g className={`nl-pin tone-${tone}`} style={{ transform: `translate(${x}px, ${-lift}px)` }}>
      <path className="nl-pin-edge" d="M 0 -8 L -13 -38 A 19 19 0 1 1 13 -38 Z" transform={`translate(0 ${LINE_Y + 3})`} />
      <path className="nl-pin-body" d="M 0 -10 L -13 -40 A 19 19 0 1 1 13 -40 Z" transform={`translate(0 ${LINE_Y})`} />
      <circle className="nl-pin-eye" cx={0} cy={LINE_Y - 54} r={label ? 13 : 6.5} />
      {label && (
        <text className="nl-pin-label" x={0} y={LINE_Y - 54} textAnchor="middle" dominantBaseline="central">
          {label}
        </text>
      )}
    </g>
  );
}

/** A number line from 0 to `max`, cut into `parts` per whole, with an optional draggable marker. */
export function NumberLine({ max, parts, marks = [], marker = null, onPick, solved = false }: Props) {
  const { u } = useT();
  const gid = useId().replace(/:/g, '');
  const svg = useRef<SVGSVGElement>(null);
  const dragging = useRef(false);
  const W = useWidth(svg);
  const X1 = W - X0;
  const total = max * parts;
  const xOf = (tick: number, p = parts) => X0 + ((X1 - X0) * tick) / (max * p);
  const markerX = useSpring(marker === null ? X0 : xOf(marker), 220, 18).value;
  const interactive = Boolean(onPick);

  const tickAt = (clientX: number) => {
    const el = svg.current;
    if (!el) return 0;
    const pt = el.createSVGPoint();
    pt.x = clientX;
    pt.y = 0;
    const ctm = el.getScreenCTM();
    const x = ctm ? pt.matrixTransform(ctm.inverse()).x : 0;
    return Math.max(0, Math.min(total, Math.round(((x - X0) / (X1 - X0)) * total)));
  };

  const down = (e: RPointerEvent<SVGSVGElement>) => {
    if (!onPick) return;
    dragging.current = true;
    e.currentTarget.setPointerCapture(e.pointerId);
    onPick(tickAt(e.clientX));
  };
  const move = (e: RPointerEvent<SVGSVGElement>) => {
    if (onPick && dragging.current) {
      const t = tickAt(e.clientX);
      if (t !== marker) onPick(t);
    }
  };
  const up = () => {
    dragging.current = false;
  };

  return (
    <svg
      ref={svg}
      className={`numberline ${interactive ? 'is-interactive' : ''} ${solved ? 'is-solved' : ''}`}
      viewBox={`0 0 ${W} ${H}`}
      role={interactive ? 'slider' : 'img'}
      tabIndex={interactive ? 0 : undefined}
      aria-label={interactive ? u('nlDrag') : marks.map((m) => formatFraction(m.at[0], m.at[1])).join(', ')}
      aria-valuemin={interactive ? 0 : undefined}
      aria-valuemax={interactive ? max : undefined}
      aria-valuenow={interactive && marker !== null ? marker / parts : undefined}
      aria-valuetext={interactive && marker !== null ? formatFraction(marker, parts) : undefined}
      onPointerDown={down}
      onPointerMove={move}
      onPointerUp={up}
      onPointerCancel={up}
      onKeyDown={
        interactive
          ? (e) => {
              const cur = marker ?? 0;
              if (e.key === 'ArrowRight' || e.key === 'ArrowUp') {
                e.preventDefault();
                onPick?.(Math.min(total, marker === null ? 0 : cur + 1));
              } else if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') {
                e.preventDefault();
                onPick?.(Math.max(0, cur - 1));
              }
            }
          : undefined
      }
    >
      <defs>
        <linearGradient id={`${gid}-seg`} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" style={{ stopColor: 'var(--color-block-hi)' }} />
          <stop offset="1" style={{ stopColor: 'var(--color-block)' }} />
        </linearGradient>
      </defs>

      {/* hit area */}
      {interactive && <rect className="nl-hit" x={0} y={0} width={W} height={H} />}

      {/* the line */}
      <rect className="nl-track" x={X0 - 14} y={LINE_Y - 5} width={X1 - X0 + 28} height={10} rx={5} />

      {/* filled parts from 0 to the marker */}
      {marker !== null &&
        Array.from({ length: marker }, (_, k) => (
          <g key={`${parts}-${k}`} className="nl-seg" style={{ animationDelay: `${Math.min(k, 12) * 18}ms` }}>
            <rect className="nl-seg-edge" x={xOf(k) + 2} y={LINE_Y - 7 + 2.5} width={xOf(k + 1) - xOf(k) - 4} height={14} rx={6} />
            <rect x={xOf(k) + 2} y={LINE_Y - 7} width={xOf(k + 1) - xOf(k) - 4} height={12} rx={6} fill={`url(#${gid}-seg)`} />
          </g>
        ))}

      {/* ticks */}
      {Array.from({ length: total + 1 }, (_, i) => {
        const whole = i % parts === 0;
        return (
          <g key={`${parts}-${i}`} className={`nl-tick ${whole ? 'is-whole' : ''}`}>
            <rect x={xOf(i) - (whole ? 2 : 1.25)} y={LINE_Y - (whole ? 18 : 11)} width={whole ? 4 : 2.5} height={whole ? 36 : 22} rx={1.5} />
            {whole && (
              <text className="nl-num" x={xOf(i)} y={LINE_Y + 44} textAnchor="middle">
                {i / parts}
              </text>
            )}
          </g>
        );
      })}

      {marks.map((m, i) => (
        <Pin key={i} x={X0 + ((X1 - X0) * m.at[0]) / (m.at[1] * max)} tone={m.tone ?? 'box'} label={m.label} />
      ))}

      {marker !== null && <Pin x={markerX} tone={solved ? 'good' : 'box'} lift={dragging.current ? 4 : 0} />}
    </svg>
  );
}
