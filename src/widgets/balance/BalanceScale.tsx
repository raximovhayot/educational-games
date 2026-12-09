import { useEffect, useId, useRef, useState } from 'react';
import type { ItemKind, ScaleState, Side, SideName } from './model';
import { tiltDegrees } from './model';
import { useSpring } from '../../engine/motion';
import { useT } from '../../i18n';

interface Props {
  scale: ScaleState;
  x: number;
  boxLabel?: string;
  /** Keep the beam level regardless of weights (someone is holding it). */
  holdLevel?: boolean;
  /** When set, items can be clicked (or activated with the keyboard) to remove them. */
  onRemove?: (side: SideName, kind: ItemKind) => void;
}

const W = 560;
const H = 326;
const PIVOT_X = W / 2;
const PIVOT_Y = 82;
const HALF_BEAM = 180;
const STRING = 112;
const PAN_W = 188;
const GROUND_Y = 312;
const ROW_MAX = 176;

const SIZE: Record<ItemKind, number> = { boxes: 36, blocks: 26 };
const GAP = 3;

interface Placed {
  kind: ItemKind;
  index: number;
  /** Center of the item, horizontally. */
  x: number;
  /** Bottom edge of the item. */
  y: number;
}

/** Pack items into rows that fit the pan, boxes first, stacking upward. */
function layout(side: Side): Placed[] {
  const items: { kind: ItemKind; index: number }[] = [
    ...Array.from({ length: side.boxes }, (_, i) => ({ kind: 'boxes' as const, index: i })),
    ...Array.from({ length: side.blocks }, (_, i) => ({ kind: 'blocks' as const, index: i })),
  ];
  const rows: { kind: ItemKind; index: number }[][] = [];
  let row: typeof items = [];
  let width = 0;
  for (const item of items) {
    const w = SIZE[item.kind] + GAP;
    if (row.length && width + w > ROW_MAX) {
      rows.push(row);
      row = [];
      width = 0;
    }
    row.push(item);
    width += w;
  }
  if (row.length) rows.push(row);

  const placed: Placed[] = [];
  let baseline = 3;
  for (const r of rows) {
    const rowWidth = r.reduce((sum, it) => sum + SIZE[it.kind] + GAP, -GAP);
    let cursor = -rowWidth / 2;
    for (const it of r) {
      const s = SIZE[it.kind];
      placed.push({ ...it, x: cursor + s / 2, y: baseline });
      cursor += s + GAP;
    }
    baseline -= Math.max(...r.map((it) => SIZE[it.kind])) + 1;
  }
  return placed;
}

interface Ghost extends Placed {
  id: number;
  side: SideName;
}

function ItemShape({ kind, label, gid }: { kind: ItemKind; label: string; gid: string }) {
  const s = SIZE[kind];
  const isBox = kind === 'boxes';
  const r = isBox ? 7 : 5;
  return (
    <>
      <rect className="item-edge" x={-s / 2} y={-s} width={s} height={s} rx={r} />
      <rect x={-s / 2} y={-s} width={s} height={s - 4} rx={r} fill={`url(#${gid}-${isBox ? 'box' : 'block'})`} />
      <rect className="item-shine" x={-s / 2 + 4} y={-s + 3} width={s * 0.38} height={3} rx={1.5} />
            <text
        className={isBox && label !== '?' ? 'is-symbol' : undefined}
        y={-s / 2 - 1}
        textAnchor="middle"
        dominantBaseline="central"
      >
        {isBox ? label : '1'}
      </text>
    </>
  );
}

function Item({
  item,
  side,
  boxLabel,
  gid,
  onRemove,
}: {
  item: Placed;
  side: SideName;
  boxLabel: string;
  gid: string;
  onRemove?: Props['onRemove'];
}) {
  const isBox = item.kind === 'boxes';
  const s = SIZE[item.kind];
  const interactive = Boolean(onRemove);
  const { u } = useT();
  const name = u(isBox ? 'mysteryBox' : 'block');
  const activate = () => onRemove?.(side, item.kind);
  return (
    <g
      className={`scale-item ${isBox ? 'is-box' : 'is-block'} ${interactive ? 'is-interactive' : ''}`}
      transform={`translate(${item.x} ${item.y})`}
      role={interactive ? 'button' : undefined}
      tabIndex={interactive ? 0 : undefined}
      aria-label={interactive ? u('removeItem', { name, side: u(side) }) : undefined}
      onClick={interactive ? activate : undefined}
      onKeyDown={
        interactive
          ? (e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                activate();
              }
            }
          : undefined
      }
    >
      {interactive && <rect className="scale-hit" x={-s / 2 - 1} y={-s - 1} width={s + 2} height={s + 2} />}
      <g className="scale-item-body">
        <ItemShape kind={item.kind} label={boxLabel} gid={gid} />
      </g>
    </g>
  );
}

function Pan({
  side,
  contents,
  ghosts,
  cx,
  cy,
  swing,
  boxLabel,
  gid,
  onRemove,
}: {
  side: SideName;
  contents: Side;
  ghosts: Ghost[];
  cx: number;
  cy: number;
  swing: number;
  boxLabel: string;
  gid: string;
  onRemove?: Props['onRemove'];
}) {
  const items = layout(contents);
  const half = PAN_W / 2;
  return (
    <g className="scale-pan" transform={`translate(${cx} ${cy}) rotate(${swing})`}>
      <line className="scale-string" x1={0} y1={0} x2={-half + 6} y2={STRING} />
      <line className="scale-string" x1={0} y1={0} x2={half - 6} y2={STRING} />
      <g transform={`translate(0 ${STRING})`}>
        <ellipse className="scale-dish-inner" rx={half} ry={7} />
        {items.map((item) => (
          <Item
            key={`${item.kind}-${item.index}`}
            item={item}
            side={side}
            boxLabel={boxLabel}
            gid={gid}
            onRemove={onRemove}
          />
        ))}
        {ghosts.map((g) => (
          <g key={g.id} className="scale-ghost" transform={`translate(${g.x} ${g.y})`}>
            <g className="scale-ghost-body">
              <ItemShape kind={g.kind} label={boxLabel} gid={gid} />
            </g>
          </g>
        ))}
        <path
          d={`M ${-half} 0 A ${half} 7 0 0 0 ${half} 0 Q ${half - 5} 22 ${half - 38} 22 L ${-half + 38} 22 Q ${-half + 5} 22 ${-half} 0 Z`}
          fill={`url(#${gid}-dish)`}
        />
        <path className="scale-dish-rim" d={`M ${-half} 0 A ${half} 7 0 0 0 ${half} 0`} />
      </g>
      <circle className="scale-hook" r={5.5} />
    </g>
  );
}

let ghostId = 0;

export function BalanceScale({ scale, x, boxLabel = '?', holdLevel = false, onRemove }: Props) {
  const gid = `s${useId().replace(/[^a-zA-Z0-9]/g, '')}`;
  const target = holdLevel ? 0 : tiltDegrees(scale, x);
  const { value: tilt, velocity } = useSpring(target, 120, 9);
  const rad = (tilt * Math.PI) / 180;
  const dx = HALF_BEAM * Math.cos(rad);
  const dy = HALF_BEAM * Math.sin(rad);
  // Pans lag behind the beam a little, so they swing as it moves.
  const swing = Math.max(-9, Math.min(9, velocity * 0.09));
  const balanced = target === 0 && !holdLevel;
  const state = holdLevel ? 'held level' : target === 0 ? 'balanced' : target > 0 ? 'tipped left' : 'tipped right';

  // Items that leave the scale float away instead of vanishing.
  const [ghosts, setGhosts] = useState<Ghost[]>([]);
  const prev = useRef(scale);
  useEffect(() => {
    const before = prev.current;
    prev.current = scale;
    if (before === scale) return;
    const gone: Ghost[] = [];
    for (const side of ['left', 'right'] as const) {
      const old = layout(before[side]);
      for (const kind of ['boxes', 'blocks'] as const) {
        const lost = before[side][kind] - scale[side][kind];
        if (lost <= 0) continue;
        old
          .filter((p) => p.kind === kind && p.index >= scale[side][kind])
          .forEach((p) => gone.push({ ...p, side, id: ++ghostId }));
      }
    }
    if (!gone.length) return;
    setGhosts((g) => [...g, ...gone]);
    const ids = new Set(gone.map((g) => g.id));
    // No cleanup on purpose: the ghosts must leave even if the scale changes again quickly.
    window.setTimeout(() => setGhosts((g) => g.filter((it) => !ids.has(it.id))), 650);
  }, [scale]);

  const leftY = PIVOT_Y + dy + STRING;
  const rightY = PIVOT_Y - dy + STRING;
  const shadowScale = (panY: number) => 0.55 + ((panY - 120) / 160) * 0.45;

  return (
    <svg
      className={`balance-scale ${balanced ? 'is-balanced' : ''} ${holdLevel ? 'is-held' : ''}`}
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-label={`Balance scale, ${state}. Left: ${scale.left.boxes} boxes and ${scale.left.blocks} blocks. Right: ${scale.right.boxes} boxes and ${scale.right.blocks} blocks.`}
    >
      <defs>
        <filter id={`${gid}-blur`} x="-50%" y="-200%" width="200%" height="500%">
          <feGaussianBlur stdDeviation="4" />
        </filter>
        <linearGradient id={`${gid}-post`} x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" style={{ stopColor: 'var(--scale-post)' }} />
          <stop offset="0.35" style={{ stopColor: 'var(--scale-post-hi)' }} />
          <stop offset="1" style={{ stopColor: 'var(--scale-post)' }} />
        </linearGradient>
        <linearGradient id={`${gid}-beam`} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" style={{ stopColor: 'var(--scale-beam-hi)' }} />
          <stop offset="1" style={{ stopColor: 'var(--scale-beam)' }} />
        </linearGradient>
        <radialGradient id={`${gid}-brass`} cx="0.35" cy="0.3" r="0.8">
          <stop offset="0" style={{ stopColor: 'var(--scale-brass-hi)' }} />
          <stop offset="1" style={{ stopColor: 'var(--scale-brass)' }} />
        </radialGradient>
        <linearGradient id={`${gid}-dish`} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" style={{ stopColor: 'var(--scale-dish-hi)' }} />
          <stop offset="1" style={{ stopColor: 'var(--scale-dish)' }} />
        </linearGradient>
        <linearGradient id={`${gid}-block`} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" style={{ stopColor: 'var(--color-block-hi)' }} />
          <stop offset="1" style={{ stopColor: 'var(--color-block)' }} />
        </linearGradient>
        <linearGradient id={`${gid}-box`} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" style={{ stopColor: 'var(--color-box-hi)' }} />
          <stop offset="1" style={{ stopColor: 'var(--color-box)' }} />
        </linearGradient>
      </defs>

      {/* ground shadows */}
      <g filter={`url(#${gid}-blur)`}>
      <ellipse className="scale-shadow" cx={PIVOT_X} cy={GROUND_Y} rx={120} ry={8} />
      <ellipse
        className="scale-shadow is-soft"
        cx={PIVOT_X - dx}
        cy={GROUND_Y}
        rx={78 * shadowScale(leftY)}
        ry={6 * shadowScale(leftY)}
      />
      <ellipse
        className="scale-shadow is-soft"
        cx={PIVOT_X + dx}
        cy={GROUND_Y}
        rx={78 * shadowScale(rightY)}
        ry={6 * shadowScale(rightY)}
      />
      </g>

      {/* stand */}
      <path
        d={`M ${PIVOT_X - 8} ${PIVOT_Y} L ${PIVOT_X + 8} ${PIVOT_Y} L ${PIVOT_X + 14} ${GROUND_Y - 26} L ${PIVOT_X - 14} ${GROUND_Y - 26} Z`}
        fill={`url(#${gid}-post)`}
      />
      <path
        d={`M ${PIVOT_X - 96} ${GROUND_Y - 6} Q ${PIVOT_X - 96} ${GROUND_Y - 28} ${PIVOT_X - 70} ${GROUND_Y - 28} L ${PIVOT_X + 70} ${GROUND_Y - 28} Q ${PIVOT_X + 96} ${GROUND_Y - 28} ${PIVOT_X + 96} ${GROUND_Y - 6} Z`}
        fill={`url(#${gid}-post)`}
      />
      <rect className="scale-foot" x={PIVOT_X - 108} y={GROUND_Y - 8} width={216} height={10} rx={5} />

      <g transform={`translate(${PIVOT_X} ${PIVOT_Y})`}>
        {/* level gauge: the needle points straight up when both sides weigh the same */}
        <g className="scale-gauge">
          <path className="scale-gauge-plate" d="M 0 0 L -29.6 -35.2 A 46 46 0 0 1 29.6 -35.2 Z" />
          <path className="scale-gauge-zero" d="M 0 0 L -3.6 -45.9 A 46 46 0 0 1 3.6 -45.9 Z" />
          {[-30, -15, 15, 30].map((a) => (
            <line
              key={a}
              className="scale-gauge-tick"
              x1={0}
              y1={-37}
              x2={0}
              y2={-43}
              transform={`rotate(${a})`}
            />
          ))}
        </g>
        <g style={{ transform: `rotate(${-tilt}deg)` }}>
          <line className="scale-needle" x1={0} y1={0} x2={0} y2={-42} />
          <rect x={-HALF_BEAM - 10} y={-7} width={HALF_BEAM * 2 + 20} height={14} rx={7} fill={`url(#${gid}-beam)`} />
          <rect className="scale-beam-shine" x={-HALF_BEAM} y={-5} width={HALF_BEAM * 2} height={2.5} rx={1.25} />
          <circle cx={-HALF_BEAM} r={6} fill={`url(#${gid}-brass)`} />
          <circle cx={HALF_BEAM} r={6} fill={`url(#${gid}-brass)`} />
        </g>
        <circle r={14} fill={`url(#${gid}-brass)`} className="scale-pivot" />
        <circle r={4.5} className="scale-pivot-pin" />
        <Pan
          side="left"
          contents={scale.left}
          ghosts={ghosts.filter((g) => g.side === 'left')}
          cx={-dx}
          cy={dy}
          swing={swing}
          boxLabel={boxLabel}
          gid={gid}
          onRemove={onRemove}
        />
        <Pan
          side="right"
          contents={scale.right}
          ghosts={ghosts.filter((g) => g.side === 'right')}
          cx={dx}
          cy={-dy}
          swing={swing}
          boxLabel={boxLabel}
          gid={gid}
          onRemove={onRemove}
        />
      </g>
    </svg>
  );
}
