/**
 * A counting frame (cho‘t / abacus) in the style used for mental arithmetic:
 * every rod has one five-bead above the bar and four one-beads below it.
 * A bead counts only when it is pushed against the bar.
 */
export interface Rod {
  five: boolean;
  /** One-beads pushed up to the bar, 0..4. */
  ones: number;
}

/** Rods are stored most significant first, so the ones rod is last. */
export type Frame = Rod[];

export const rodValue = (r: Rod) => (r.five ? 5 : 0) + r.ones;

export function frameValue(frame: Frame): number {
  return frame.reduce((n, r) => n * 10 + rodValue(r), 0);
}

export function toFrame(value: number, rods: number): Frame {
  const out: Frame = [];
  let v = Math.max(0, Math.floor(value));
  for (let i = 0; i < rods; i++) {
    const d = v % 10;
    v = Math.floor(v / 10);
    out.unshift({ five: d >= 5, ones: d % 5 });
  }
  return out;
}

/** Tap the five-bead: it slides to the bar, or back away from it. */
export function toggleFive(frame: Frame, rod: number): Frame {
  return frame.map((r, i) => (i === rod ? { ...r, five: !r.five } : r));
}

/**
 * Tap one-bead `bead` (0 is the one nearest the bar). If it is away from the
 * bar, it and every bead between it and the bar move up. If it is already up,
 * it and every bead below it drop back down, like fingers on a real frame.
 */
export function tapOne(frame: Frame, rod: number, bead: number): Frame {
  return frame.map((r, i) => {
    if (i !== rod) return r;
    const ones = bead < r.ones ? bead : bead + 1;
    return { ...r, ones };
  });
}

export function placeName(rodsFromRight: number): 'ones' | 'tens' | 'hundreds' {
  return rodsFromRight === 0 ? 'ones' : rodsFromRight === 1 ? 'tens' : 'hundreds';
}
