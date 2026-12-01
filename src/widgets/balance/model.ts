/**
 * Pure logic for the balance scale. No React here, so it is easy to test.
 *
 * A side of the scale holds some mystery boxes (each weighs `x`) and some
 * unit blocks (each weighs 1).
 */

export interface Side {
  boxes: number;
  blocks: number;
}

export interface ScaleState {
  left: Side;
  right: Side;
}

export type SideName = 'left' | 'right';
export type ItemKind = 'boxes' | 'blocks';

export function weight(side: Side, x: number): number {
  return side.boxes * x + side.blocks;
}

/** Positive when the left side is heavier, negative when the right is. */
export function difference(state: ScaleState, x: number): number {
  return weight(state.left, x) - weight(state.right, x);
}

export function isBalanced(state: ScaleState, x: number): boolean {
  return difference(state, x) === 0;
}

/** Tilt of the beam in degrees. Positive means the left pan goes down. */
export function tiltDegrees(state: ScaleState, x: number, maxDeg = 14): number {
  const diff = difference(state, x);
  if (diff === 0) return 0;
  const deg = Math.sign(diff) * Math.min(maxDeg, 5 + Math.abs(diff) * 1.5);
  return deg;
}

/**
 * The scale is "solved" when exactly one box sits alone on one side and the
 * other side has only blocks. That side's block count is the box's weight.
 */
export function isolatedSide(state: ScaleState): SideName | null {
  const alone = (s: Side) => s.boxes === 1 && s.blocks === 0;
  const onlyBlocks = (s: Side) => s.boxes === 0;
  if (alone(state.left) && onlyBlocks(state.right)) return 'left';
  if (alone(state.right) && onlyBlocks(state.left)) return 'right';
  return null;
}

export function removeItem(state: ScaleState, side: SideName, kind: ItemKind): ScaleState {
  if (state[side][kind] <= 0) return state;
  return { ...state, [side]: { ...state[side], [kind]: state[side][kind] - 1 } };
}

/** Whether every count on both sides can be split into `n` equal groups. */
export function canDivide(state: ScaleState, n: number): boolean {
  if (n < 2) return false;
  const counts = [state.left.boxes, state.left.blocks, state.right.boxes, state.right.blocks];
  if (counts.every((c) => c === 0)) return false;
  return counts.every((c) => c % n === 0);
}

export function divide(state: ScaleState, n: number): ScaleState {
  if (!canDivide(state, n)) return state;
  const split = (s: Side): Side => ({ boxes: s.boxes / n, blocks: s.blocks / n });
  return { left: split(state.left), right: split(state.right) };
}

function formatSide(side: Side, symbol: string): string {
  const parts: string[] = [];
  if (side.boxes === 1) parts.push(symbol);
  else if (side.boxes > 1) parts.push(`${side.boxes}${symbol}`);
  if (side.blocks > 0 || parts.length === 0) parts.push(String(side.blocks));
  return parts.join(' + ');
}

/** "2x + 4 = 10" style text for the current scale. */
export function toEquation(state: ScaleState, symbol = 'x'): string {
  return `${formatSide(state.left, symbol)} = ${formatSide(state.right, symbol)}`;
}
