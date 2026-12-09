import { describe, expect, it } from 'vitest';
import { canDivide, divide, isBalanced, isolatedSide, removeItem, tiltDegrees, toEquation } from './model';
import { balanceTheScale } from '../../lessons/balance-the-scale';
import type { ScaleState } from './model';

const s = (lb: number, lk: number, rb: number, rk: number): ScaleState => ({
  left: { boxes: lb, blocks: lk },
  right: { boxes: rb, blocks: rk },
});

describe('balance model', () => {
  it('weighs both sides using the hidden box weight', () => {
    expect(isBalanced(s(1, 3, 0, 7), 4)).toBe(true);
    expect(isBalanced(s(1, 3, 0, 7), 5)).toBe(false);
  });

  it('tilts toward the heavier side', () => {
    expect(tiltDegrees(s(0, 5, 0, 3), 1)).toBeGreaterThan(0);
    expect(tiltDegrees(s(0, 3, 0, 5), 1)).toBeLessThan(0);
    expect(tiltDegrees(s(0, 3, 0, 3), 1)).toBe(0);
  });

  it('removing from one side breaks balance, both sides restores it', () => {
    let st = s(1, 3, 0, 7);
    st = removeItem(st, 'left', 'blocks');
    expect(isBalanced(st, 4)).toBe(false);
    st = removeItem(st, 'right', 'blocks');
    expect(isBalanced(st, 4)).toBe(true);
  });

  it('only divides when every count splits evenly', () => {
    expect(canDivide(s(2, 3, 0, 11), 2)).toBe(false);
    expect(canDivide(s(2, 0, 0, 8), 2)).toBe(true);
    expect(divide(s(2, 0, 0, 8), 2)).toEqual(s(1, 0, 0, 4));
  });

  it('finds the isolated box', () => {
    expect(isolatedSide(s(1, 0, 0, 4))).toBe('left');
    expect(isolatedSide(s(0, 4, 1, 0))).toBe('right');
    expect(isolatedSide(s(1, 1, 0, 5))).toBeNull();
  });

  it('writes equations', () => {
    expect(toEquation(s(1, 3, 0, 7))).toBe('x + 3 = 7');
    expect(toEquation(s(4, 1, 2, 9))).toBe('4x + 1 = 2x + 9');
    expect(toEquation(s(1, 0, 0, 0))).toBe('x = 0');
  });
});

describe('balance the scale lesson', () => {
  it('every scale in the lesson starts balanced (except deliberate held-level figures)', () => {
    for (const step of balanceTheScale.steps) {
      if (step.figure?.type === 'scale' && !step.figure.holdLevel) {
        expect(isBalanced(step.figure.scale, step.figure.x), step.id).toBe(true);
      }
      if (step.interaction?.type === 'balance') {
        const { start, x } = step.interaction.config;
        expect(isBalanced(start, x), step.id).toBe(true);
      }
    }
  });

  it('has unique step ids and valid choice answers', () => {
    const ids = balanceTheScale.steps.map((st) => st.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const step of balanceTheScale.steps) {
      if (step.interaction?.type === 'choice') {
        const answer = step.interaction.answer;
        expect(step.interaction.options.some((o) => o.id === answer), step.id).toBe(true);
      }
    }
  });
});
