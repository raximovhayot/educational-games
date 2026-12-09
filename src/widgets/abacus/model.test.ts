import { describe, expect, it } from 'vitest';
import { frameValue, tapOne, toFrame, toggleFive } from './model';
import { abacusWidget } from './AbacusWidget';
import { flashWidget } from './FlashWidget';
import { mentalArithmetic } from '../../lessons/mental-arithmetic';

describe('abacus model', () => {
  it('round-trips numbers through the frame', () => {
    for (const n of [0, 3, 5, 7, 9, 23, 68, 99]) expect(frameValue(toFrame(n, 2))).toBe(n);
    expect(toFrame(7, 1)).toEqual([{ five: true, ones: 2 }]);
  });

  it('moves one-beads like fingers: up pushes the ones above it, down drops the ones below it', () => {
    let f = toFrame(0, 1);
    f = tapOne(f, 0, 2); // third bead up: three beads move
    expect(frameValue(f)).toBe(3);
    f = tapOne(f, 0, 1); // second bead down: it and the one below drop
    expect(frameValue(f)).toBe(1);
    f = toggleFive(f, 0);
    expect(frameValue(f)).toBe(6);
  });

  it('checks the target', () => {
    const cfg = { rods: 1, start: 4, target: 7 };
    expect(abacusWidget.ready(cfg, abacusWidget.initial(cfg))).toBe(false);
    expect(abacusWidget.check(cfg, toFrame(7, 1)).correct).toBe(true);
    expect(abacusWidget.check(cfg, toFrame(8, 1)).correct).toBe(false);
  });

  it('flash sums add signed steps', () => {
    expect(flashWidget.check({ numbers: [12, 7, -5, 9, 6] }, { seen: true, value: '29' }).correct).toBe(true);
  });

  it('every abacus step in the lesson can be reached and is not already solved', () => {
    for (const step of mentalArithmetic.steps) {
      if (step.interaction?.type === 'abacus') {
        const c = step.interaction.config;
        expect(c.target, step.id).toBeLessThan(10 ** c.rods);
        expect(c.target, step.id).not.toBe(c.start ?? 0);
      }
      if (step.figure?.type === 'abacus') expect(step.figure.value).toBeLessThan(10 ** step.figure.rods);
    }
  });
});
