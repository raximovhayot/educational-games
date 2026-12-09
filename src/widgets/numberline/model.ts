export const gcd = (a: number, b: number): number => (b === 0 ? Math.abs(a) : gcd(b, a % b));

/** `3/4`, or a whole number when the fraction is whole. Not simplified: 2/4 stays 2/4. */
export function formatFraction(n: number, d: number): string {
  return n % d === 0 ? String(n / d) : `${n}/${d}`;
}

export function sameValue(a: [number, number], b: [number, number]): boolean {
  return a[0] * b[1] === b[0] * a[1];
}

/** Move a marker to a new number of parts, keeping its value if a tick lands there. */
export function regrid(marker: number | null, from: number, to: number): number | null {
  if (marker === null) return null;
  const exact = (marker * to) / from;
  return Number.isInteger(exact) ? exact : null;
}
