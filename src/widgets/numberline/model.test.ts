import { describe, expect, it } from 'vitest';
import { formatFraction, regrid, sameValue } from './model';
import { numberLineWidget } from './NumberLineWidget';
import { fractionsNumberLine } from '../../lessons/fractions-number-line';

describe('number line', () => {
  it('compares fractions by value', () => {
    expect(sameValue([2, 4], [1, 2])).toBe(true);
    expect(sameValue([4, 6], [2, 3])).toBe(true);
    expect(sameValue([3, 4], [2, 3])).toBe(false);
  });

  it('keeps the marker when a tick lands on the same value', () => {
    expect(regrid(2, 4, 8)).toBe(4);
    expect(regrid(1, 2, 3)).toBe(null);
    expect(regrid(null, 2, 4)).toBe(null);
  });

  it('formats', () => {
    expect(formatFraction(3, 4)).toBe('3/4');
    expect(formatFraction(4, 2)).toBe('2');
  });

  it('accepts equivalent fractions', () => {
    const c = { max: 1, parts: 6, target: [2, 3] as [number, number] };
    expect(numberLineWidget.check(c, { parts: 6, marker: 4 }).correct).toBe(true);
    expect(numberLineWidget.check(c, { parts: 6, marker: 3 }).correct).toBe(false);
  });

  it('every target in the lesson is reachable', () => {
    for (const step of fractionsNumberLine.steps) {
      if (step.interaction?.type !== 'numberline') continue;
      const c = step.interaction.config;
      const [lo, hi] = c.adjustable ?? [c.parts, c.parts];
      const [n, d] = c.target;
      expect(n / d, step.id).toBeLessThanOrEqual(c.max);
      const ok = Array.from({ length: hi - lo + 1 }, (_, i) => lo + i).some((p) => Number.isInteger((n * p) / d));
      expect(ok, step.id).toBe(true);
    }
  });
});
