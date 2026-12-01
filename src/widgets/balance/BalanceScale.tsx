import type { ItemKind, ScaleState, Side, SideName } from './model';
import { tiltDegrees } from './model';

interface Props {
  scale: ScaleState;
  x: number;
  boxLabel?: string;
  /** Keep the beam level regardless of weights (someone is holding it). */
  holdLevel?: boolean;
  /** When set, items can be clicked (or activated with the keyboard) to remove them. */
  onRemove?: (side: SideName, kind: ItemKind) => void;
}

const PIVOT_X = 260;
const PIVOT_Y = 64;
const HALF_BEAM = 180;
const STRING = 128;
const PAN_W = 176;
const CELL = 33;
const PER_ROW = 5;

interface Placed {
  kind: ItemKind;
  index: number;
  x: number;
  y: number;
}

/** Lay items out in rows on the pan, boxes first, stacking upward. */
function layout(side: Side): Placed[] {
  const items: { kind: ItemKind; index: number }[] = [
    ...Array.from({ length: side.boxes }, (_, i) => ({ kind: 'boxes' as const, index: i })),
    ...Array.from({ length: side.blocks }, (_, i) => ({ kind: 'blocks' as const, index: i })),
  ];
  return items.map((item, i) => {
    const row = Math.floor(i / PER_ROW);
    const col = i % PER_ROW;
    const inRow = Math.min(PER_ROW, items.length - row * PER_ROW);
    const rowWidth = inRow * CELL;
    return {
      ...item,
      x: -rowWidth / 2 + col * CELL + CELL / 2,
      y: -8 - row * CELL - CELL / 2,
    };
  });
}

function Item({
  item,
  side,
  boxLabel,
  onRemove,
}: {
  item: Placed;
  side: SideName;
  boxLabel: string;
  onRemove?: Props['onRemove'];
}) {
  const isBox = item.kind === 'boxes';
  const size = isBox ? 30 : 25;
  const interactive = Boolean(onRemove);
  const name = isBox ? 'mystery box' : '1 kg block';
  const activate = () => onRemove?.(side, item.kind);
  return (
    <g
      className={`scale-item ${isBox ? 'is-box' : 'is-block'} ${interactive ? 'is-interactive' : ''}`}
      transform={`translate(${item.x} ${item.y})`}
      role={interactive ? 'button' : undefined}
      tabIndex={interactive ? 0 : undefined}
      aria-label={interactive ? `Remove a ${name} from the ${side} side` : undefined}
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
      {interactive && <rect className="scale-hit" x={-CELL / 2} y={-CELL / 2} width={CELL} height={CELL} />}
      <g className="scale-item-body">
        <rect x={-size / 2} y={-size / 2} width={size} height={size} rx={isBox ? 6 : 4} />
        <text y={1} textAnchor="middle" dominantBaseline="middle">
          {isBox ? boxLabel : '1'}
        </text>
      </g>
    </g>
  );
}

function Pan({
  side,
  contents,
  cx,
  cy,
  boxLabel,
  onRemove,
}: {
  side: SideName;
  contents: Side;
  cx: number;
  cy: number;
  boxLabel: string;
  onRemove?: Props['onRemove'];
}) {
  const items = layout(contents);
  return (
    <g className="scale-pan" style={{ transform: `translate(${cx}px, ${cy}px)` }}>
      <line className="scale-string" x1={0} y1={0} x2={-PAN_W / 2 + 8} y2={STRING} />
      <line className="scale-string" x1={0} y1={0} x2={PAN_W / 2 - 8} y2={STRING} />
      <circle className="scale-hook" r={5} />
      <g transform={`translate(0 ${STRING})`}>
        <path
          className="scale-dish"
          d={`M ${-PAN_W / 2} 0 L ${PAN_W / 2} 0 Q ${PAN_W / 2 - 14} 16 ${PAN_W / 2 - 34} 16 L ${-PAN_W / 2 + 34} 16 Q ${-PAN_W / 2 + 14} 16 ${-PAN_W / 2} 0 Z`}
        />
        {items.map((item) => (
          <Item key={`${item.kind}-${item.index}`} item={item} side={side} boxLabel={boxLabel} onRemove={onRemove} />
        ))}
      </g>
    </g>
  );
}

export function BalanceScale({ scale, x, boxLabel = '?', holdLevel = false, onRemove }: Props) {
  const tilt = holdLevel ? 0 : tiltDegrees(scale, x);
  const rad = (tilt * Math.PI) / 180;
  const dx = HALF_BEAM * Math.cos(rad);
  const dy = HALF_BEAM * Math.sin(rad);
  const state = holdLevel ? 'held level' : tilt === 0 ? 'balanced' : tilt > 0 ? 'tipped left' : 'tipped right';

  return (
    <svg
      className="balance-scale"
      viewBox="0 0 520 330"
      role="img"
      aria-label={`Balance scale, ${state}. Left: ${scale.left.boxes} boxes and ${scale.left.blocks} blocks. Right: ${scale.right.boxes} boxes and ${scale.right.blocks} blocks.`}
    >
      {/* stand */}
      <path className="scale-stand" d={`M ${PIVOT_X - 10} ${PIVOT_Y} L ${PIVOT_X + 10} ${PIVOT_Y} L ${PIVOT_X + 16} 300 L ${PIVOT_X - 16} 300 Z`} />
      <rect className="scale-base" x={PIVOT_X - 90} y={298} width={180} height={18} rx={9} />

      <g transform={`translate(${PIVOT_X} ${PIVOT_Y})`}>
        {/* beam: positive tilt means left side down, which is a counter-clockwise rotation */}
        <g className="scale-beam" style={{ transform: `rotate(${-tilt}deg)` }}>
          <rect x={-HALF_BEAM - 6} y={-6} width={HALF_BEAM * 2 + 12} height={12} rx={6} />
        </g>
        <circle className="scale-pivot" r={11} />
        <Pan side="left" contents={scale.left} cx={-dx} cy={dy} boxLabel={boxLabel} onRemove={onRemove} />
        <Pan side="right" contents={scale.right} cx={dx} cy={-dy} boxLabel={boxLabel} onRemove={onRemove} />
      </g>
    </svg>
  );
}
