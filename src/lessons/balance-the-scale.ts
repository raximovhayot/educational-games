import type { Lesson } from '../engine/types';

const s = (lb: number, lk: number, rb: number, rk: number) => ({
  left: { boxes: lb, blocks: lk },
  right: { boxes: rb, blocks: rk },
});

/**
 * Balance the scale: linear equations by hand before notation.
 *
 * Arc: what a balanced scale means -> find a hidden weight -> the "same to
 * both sides" rule -> splitting both sides -> boxes on both sides -> the
 * notation `x + 3 = 7` -> solving on paper -> a final challenge.
 */
export const balanceTheScale: Lesson = {
  id: 'balance-the-scale',
  title: 'Balance the scale',
  subtitle: 'Find the weight of a mystery box, and discover how equations work along the way.',
  topic: 'Algebra',
  minutes: 15,
  steps: [
    {
      id: 'intro',
      eyebrow: 'Balance the scale',
      prompt: `
This scale is **balanced**: both sides weigh exactly the same, so the beam sits level.

Every gold block weighs **1 kg**.`,
      figure: { type: 'scale', scale: s(0, 3, 0, 3), x: 1 },
    },
    {
      id: 'which-way',
      eyebrow: 'Warm up',
      prompt: `Someone is holding this scale level. When they let go, what happens?`,
      figure: { type: 'scale', scale: s(0, 3, 0, 5), x: 1, holdLevel: true },
      interaction: {
        type: 'choice',
        answer: 'right',
        options: [
          { id: 'left', label: 'The left side drops', feedback: 'Count the blocks on each side. Which side is heavier?' },
          { id: 'right', label: 'The right side drops' },
          { id: 'level', label: 'It stays level', feedback: 'It only stays level if both sides weigh the same. Do they?' },
        ],
      },
      reveal: `The heavier side drops. The right has 5 kg and the left only 3 kg.`,
    },
    {
      id: 'meet-box',
      eyebrow: 'The mystery box',
      prompt: `
Meet the **mystery box**. You can’t see inside it, but this scale balances.

How much does the box weigh?`,
      figure: { type: 'scale', scale: s(1, 0, 0, 4), x: 4 },
      interaction: { type: 'number', answer: 4, label: 'The box weighs', unit: 'kg' },
      hints: ['The scale is level, so both sides weigh the same. What is on the right?'],
      reveal: `A balanced scale is a **fact**: both sides weigh the same. The box is alone on its side, so it weighs exactly what’s on the other side: 4 kg.`,
    },
    {
      id: 'box-with-company',
      prompt: `Now the box has company. How much does the box weigh?`,
      figure: { type: 'scale', scale: s(1, 2, 0, 7), x: 5 },
      interaction: { type: 'number', answer: 5, label: 'The box weighs', unit: 'kg' },
      hints: [
        'Together, the box and its 2 blocks weigh 7 kg.',
        'Imagine lifting 2 blocks off each side. What is left?',
      ],
      reveal: `
You probably imagined taking the 2 blocks away. Here’s the careful version: take 2 blocks off **both** sides. The scale stays balanced, and now the box sits alone across from 5 blocks.`,
    },
    {
      id: 'first-puzzle',
      eyebrow: 'Your turn',
      prompt: `
Now do it for real. **Tap a block** to take it off the scale.

Get the box alone on its side, keep the scale balanced, then say what the box weighs.`,
      interaction: { type: 'balance', config: { start: s(1, 3, 0, 9), x: 6 } },
      hints: ['Take a block off the left, then one off the right. Repeat.'],
      reveal: `You kept the scale honest: every block you took from one side, you also took from the other. The box weighs 6 kg.`,
    },
    {
      id: 'one-side-only',
      prompt: `This scale balances. What happens if you take **2 blocks off the left side only**?`,
      figure: { type: 'scale', scale: s(1, 2, 0, 6), x: 4 },
      interaction: {
        type: 'choice',
        answer: 'left-up',
        options: [
          { id: 'left-up', label: 'The left side rises' },
          { id: 'level', label: 'It stays level', feedback: 'The left just lost 2 kg, but the right didn’t change.' },
          { id: 'left-down', label: 'The left side drops', feedback: 'Taking weight away makes a side lighter. Lighter sides go up.' },
        ],
      },
      reveal: `
The left gets lighter and rises, and the scale stops telling the truth.

**The golden rule:** whatever you do to one side, do the same to the other. That’s how the scale stays balanced.`,
    },
    {
      id: 'box-on-right',
      prompt: `This time the box is on the right. Get it alone and find its weight.`,
      interaction: { type: 'balance', config: { start: s(0, 12, 1, 5), x: 7 } },
      hints: ['Pairs of moves: one block from the right, one block from the left.'],
      reveal: `It doesn’t matter which side the box is on. Take the same from both sides until it stands alone: 7 kg.`,
    },
    {
      id: 'two-boxes',
      eyebrow: 'More boxes',
      prompt: `All mystery boxes in this lesson are identical. Two of them balance 8 blocks. How much does **one** box weigh?`,
      figure: { type: 'scale', scale: s(2, 0, 0, 8), x: 4 },
      interaction: { type: 'number', answer: 4, label: 'One box weighs', unit: 'kg' },
      hints: ['Two boxes share 8 kg equally.'],
      reveal: `
Split each side into two equal groups: one box on the left, 4 blocks on the right. Keep one group from each side and the scale still balances.

**Splitting both sides the same way** is another fair move.`,
    },
    {
      id: 'split-puzzle',
      prompt: `You now have a new tool: **split both sides** into equal groups and keep one group. Find the weight of one box.`,
      interaction: { type: 'balance', config: { start: s(2, 3, 0, 11), x: 4, divideBy: [2] } },
      hints: [
        'The split only works when everything divides evenly. Clear the loose blocks first, from both sides.',
        'Once the left has just 2 boxes, split both sides into 2 groups.',
      ],
      reveal: `Order matters: first remove the loose blocks, then split. One box weighs 4 kg.`,
    },
    {
      id: 'boxes-both-sides',
      eyebrow: 'Trickier',
      prompt: `
Boxes on **both** sides! You can take boxes off too, as long as you treat both sides the same.

Find the weight of one box.`,
      interaction: { type: 'balance', config: { start: s(3, 1, 1, 9), x: 4, divideBy: [2] } },
      hints: [
        'A box on the right weighs the same as a box on the left. Remove one box from each side.',
        'Now clear the loose block from both sides, then split.',
      ],
      reveal: `Removing a box from each side is fair, even though you don’t know its weight yet. Whatever it weighs, both sides lose the same amount.`,
    },
    {
      id: 'notation',
      eyebrow: 'Writing it down',
      prompt: `
Drawing scales gets slow, so mathematicians use a shorthand.

Call the weight of one box \`x\`. Each side of the scale becomes one side of an **equation**, and the \`=\` sign means “balanced.”

This scale says \`x + 3 = 7\`.`,
      figure: { type: 'scale', scale: s(1, 3, 0, 7), x: 4, boxLabel: 'x', showEquation: true },
    },
    {
      id: 'match-equation',
      prompt: `Which equation describes this scale?`,
      figure: { type: 'scale', scale: s(2, 1, 0, 9), x: 4, boxLabel: 'x' },
      interaction: {
        type: 'choice',
        answer: 'a',
        options: [
          { id: 'b', label: '`x + 1 = 9`', feedback: 'There are two boxes, so the left side has `x` twice. We write that as `2x`.' },
          { id: 'a', label: '`2x + 1 = 9`' },
          { id: 'c', label: '`2x = 9 + 1`', feedback: 'The single block sits on the left, with the boxes.' },
        ],
      },
      reveal: `Two boxes and one block on the left: \`2x + 1\`. Nine blocks on the right: \`9\`.`,
    },
    {
      id: 'move-in-symbols',
      prompt: `On the scale \`x + 3 = 7\`, you would take 3 blocks off both sides. Which line shows that move?`,
      interaction: {
        type: 'choice',
        answer: 'both',
        options: [
          { id: 'left', label: '`x + 3 − 3 = 7`', feedback: 'That takes 3 from the left only. The scale would tip.' },
          { id: 'both', label: '`x + 3 − 3 = 7 − 3`' },
          { id: 'right', label: '`x + 3 = 7 − 3`', feedback: 'That takes 3 from the right only. The scale would tip.' },
        ],
      },
      reveal: `**Subtract 3 from both sides** is the written version of lifting 3 blocks off both pans. It leaves \`x = 4\`.`,
    },
    {
      id: 'live-equation',
      prompt: `Solve this one on the scale and watch the equation change with every move.`,
      interaction: {
        type: 'balance',
        config: { start: s(3, 2, 0, 14), x: 4, boxLabel: 'x', showEquation: true, divideBy: [2, 3] },
      },
      hints: ['Remove the 2 loose blocks from both sides first.', 'With `3x` on the left, split both sides into 3 groups.'],
      reveal: `
Each move was a line of algebra:

\`3x + 2 = 14\` → subtract 2 from both sides → \`3x = 12\` → divide both sides by 3 → \`x = 4\`.`,
    },
    {
      id: 'no-scale-1',
      eyebrow: 'No scale',
      prompt: `No scale this time. Solve \`x + 6 = 11\`.`,
      interaction: { type: 'number', answer: 5, label: '`x =`' },
      hints: ['Picture `x` and 6 blocks balancing 11 blocks. Take 6 off both sides.'],
      reveal: `Subtract 6 from both sides: \`x = 11 − 6 = 5\`.`,
    },
    {
      id: 'no-scale-2',
      prompt: `Solve \`2x + 3 = 15\`.`,
      interaction: { type: 'number', answer: 6, label: '`x =`' },
      hints: ['First subtract 3 from both sides.', 'Now `2x = 12`. Split both sides in half.'],
      reveal: `\`2x + 3 = 15\` → \`2x = 12\` → \`x = 6\`. Same moves as on the scale, just written down.`,
    },
    {
      id: 'final',
      eyebrow: 'Final challenge',
      prompt: `Solve \`4x + 1 = 2x + 9\` on the scale.`,
      interaction: {
        type: 'balance',
        config: { start: s(4, 1, 2, 9), x: 4, boxLabel: 'x', showEquation: true, divideBy: [2] },
      },
      hints: [
        'Take 2 boxes off each side so that `x` only appears on the left.',
        'Then clear the loose block from both sides, and split.',
      ],
      reveal: `
You just solved an equation with \`x\` on **both** sides, which trips up a lot of people on paper.

It’s the same idea every time: keep the scale balanced, and peel things away until \`x\` stands alone.`,
    },
  ],
  summary: [
    'A balanced scale means both sides weigh the same. An equation is a balanced scale written in symbols.',
    'You can take the same thing off both sides, even an unknown box, and it stays balanced.',
    'You can split both sides into the same number of equal groups.',
    'Solving an equation means using those fair moves until `x` stands alone.',
  ],
};
