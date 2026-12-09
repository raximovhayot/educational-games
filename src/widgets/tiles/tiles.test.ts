import { describe, expect, it } from 'vitest';
import { poolOf, tilesWidget } from './TilesWidget';
import { alifbo } from '../../lessons/alifbo';

describe('letter tiles', () => {
  it('the pool holds every answer tile', () => {
    for (const step of alifbo.steps) {
      if (step.interaction?.type !== 'tiles') continue;
      const c = step.interaction.config;
      const pool = poolOf(c);
      expect(pool.length, step.id).toBe(c.answer.length + c.distractors.length);
      // picking the answer tiles in order solves the step
      const used = new Set<number>();
      const picks = c.answer.map((t) => {
        const i = pool.findIndex((p, j) => p === t && !used.has(j));
        used.add(i);
        return i;
      });
      expect(tilesWidget.check(c, picks).correct, step.id).toBe(true);
    }
  });

  it('accepts s + h for sh, since it spells the same', () => {
    const c = { source: 'ш', answer: ['sh'], distractors: ['s', 'h'] };
    const pool = poolOf(c);
    expect(tilesWidget.check(c, [pool.indexOf('s'), pool.indexOf('h')]).correct).toBe(true);
  });

  it('rejects a wrong spelling', () => {
    const c = { source: 'хат', answer: ['x', 'a', 't'], distractors: ['h'] };
    const pool = poolOf(c);
    const wrong = [pool.indexOf('h'), pool.indexOf('a'), pool.indexOf('t')];
    expect(tilesWidget.check(c, wrong).correct).toBe(false);
  });
});
