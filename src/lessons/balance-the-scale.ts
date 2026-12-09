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
 * notation `x + 3 = 7` -> solving on paper -> a final challenge -> where the
 * word "algebra" comes from (al-Khwarizmi, born in Khorezm).
 */
export const balanceTheScale: Lesson = {
  id: 'balance-the-scale',
  title: { uz: 'Tarozini muvozanatlang', en: 'Balance the scale' },
  subtitle: {
    uz: 'Sirli qutining og‘irligini toping va tenglamalar qanday ishlashini kashf eting.',
    en: 'Find the weight of a mystery box, and discover how equations work along the way.',
  },
  topic: { uz: 'Algebra', en: 'Algebra' },
  minutes: 15,
  steps: [
    {
      id: 'intro',
      eyebrow: { uz: 'Tarozini muvozanatlang', en: 'Balance the scale' },
      prompt: {
        uz: `
Bu tarozi **muvozanatda**: ikkala tomon bir xil og‘irlikda, shuning uchun shayin tekis turibdi.

Har bir sariq kubik **1 kg**.`,
        en: `
This scale is **balanced**: both sides weigh exactly the same, so the beam sits level.

Every gold block weighs **1 kg**.`,
      },
      figure: { type: 'scale', scale: s(0, 3, 0, 3), x: 1 },
    },
    {
      id: 'which-way',
      eyebrow: { uz: 'Qizishish', en: 'Warm up' },
      prompt: {
        uz: `Kimdir bu tarozini tekis ushlab turibdi. Qo‘yib yuborsa, nima bo‘ladi?`,
        en: `Someone is holding this scale level. When they let go, what happens?`,
      },
      figure: { type: 'scale', scale: s(0, 3, 0, 5), x: 1, holdLevel: true },
      interaction: {
        type: 'choice',
        answer: 'right',
        options: [
          {
            id: 'left',
            label: { uz: 'Chap tomon pastga tushadi', en: 'The left side drops' },
            feedback: {
              uz: 'Har bir tomondagi kubiklarni sanang. Qaysi tomon og‘irroq?',
              en: 'Count the blocks on each side. Which side is heavier?',
            },
          },
          { id: 'right', label: { uz: 'O‘ng tomon pastga tushadi', en: 'The right side drops' } },
          {
            id: 'level',
            label: { uz: 'Tekis qoladi', en: 'It stays level' },
            feedback: {
              uz: 'Ikkala tomon bir xil og‘irlikda bo‘lsagina tekis qoladi. Shundaymi?',
              en: 'It only stays level if both sides weigh the same. Do they?',
            },
          },
        ],
      },
      reveal: {
        uz: `Og‘irroq tomon pastga tushadi. O‘ngda 5 kg, chapda esa atigi 3 kg.`,
        en: `The heavier side drops. The right has 5 kg and the left only 3 kg.`,
      },
    },
    {
      id: 'meet-box',
      eyebrow: { uz: 'Sirli quti', en: 'The mystery box' },
      prompt: {
        uz: `
Bu **sirli quti**. Ichini ko‘ra olmaysiz, lekin tarozi muvozanatda.

Quti necha kilogramm?`,
        en: `
Meet the **mystery box**. You can’t see inside it, but this scale balances.

How much does the box weigh?`,
      },
      figure: { type: 'scale', scale: s(1, 0, 0, 4), x: 4 },
      interaction: { type: 'number', answer: 4, label: { uz: 'Quti og‘irligi', en: 'The box weighs' }, unit: 'kg' },
      hints: [
        {
          uz: 'Tarozi tekis, demak ikkala tomon bir xil og‘irlikda. O‘ngda nima bor?',
          en: 'The scale is level, so both sides weigh the same. What is on the right?',
        },
      ],
      reveal: {
        uz: `Muvozanatdagi tarozi bu **haqiqat**: ikkala tomon bir xil og‘irlikda. Quti o‘z tomonida yolg‘iz, demak u narigi tomondagi narsa bilan teng: 4 kg.`,
        en: `A balanced scale is a **fact**: both sides weigh the same. The box is alone on its side, so it weighs exactly what’s on the other side: 4 kg.`,
      },
    },
    {
      id: 'box-with-company',
      prompt: {
        uz: `Endi qutining yonida hamrohlari bor. Quti necha kilogramm?`,
        en: `Now the box has company. How much does the box weigh?`,
      },
      figure: { type: 'scale', scale: s(1, 2, 0, 7), x: 5 },
      interaction: { type: 'number', answer: 5, label: { uz: 'Quti og‘irligi', en: 'The box weighs' }, unit: 'kg' },
      hints: [
        { uz: 'Quti va uning 2 ta kubigi birgalikda 7 kg.', en: 'Together, the box and its 2 blocks weigh 7 kg.' },
        {
          uz: 'Ikkala tomondan 2 tadan kubik olib qo‘yganingizni tasavvur qiling. Nima qoladi?',
          en: 'Imagine lifting 2 blocks off each side. What is left?',
        },
      ],
      reveal: {
        uz: `
Ehtimol, siz 2 ta kubikni olib qo‘yishni tasavvur qildingiz. Aniq usuli: **ikkala** tomondan 2 tadan kubik oling. Tarozi muvozanatda qoladi va quti 5 ta kubik qarshisida yolg‘iz turadi.`,
        en: `
You probably imagined taking the 2 blocks away. Here’s the careful version: take 2 blocks off **both** sides. The scale stays balanced, and now the box sits alone across from 5 blocks.`,
      },
    },
    {
      id: 'first-puzzle',
      eyebrow: { uz: 'Sizning navbatingiz', en: 'Your turn' },
      prompt: {
        uz: `
Endi buni haqiqatda bajaring. Tarozidan olib tashlash uchun **kubikni bosing**.

Qutini o‘z tomonida yolg‘iz qoldiring, tarozini muvozanatda saqlang va qutining og‘irligini ayting.`,
        en: `
Now do it for real. **Tap a block** to take it off the scale.

Get the box alone on its side, keep the scale balanced, then say what the box weighs.`,
      },
      interaction: { type: 'balance', config: { start: s(1, 3, 0, 9), x: 6 } },
      hints: [
        {
          uz: 'Chapdan bitta kubik oling, keyin o‘ngdan bitta. Takrorlang.',
          en: 'Take a block off the left, then one off the right. Repeat.',
        },
      ],
      reveal: {
        uz: `Siz tarozini halol saqladingiz: bir tomondan olgan har bir kubikni ikkinchi tomondan ham oldingiz. Quti 6 kg.`,
        en: `You kept the scale honest: every block you took from one side, you also took from the other. The box weighs 6 kg.`,
      },
    },
    {
      id: 'one-side-only',
      prompt: {
        uz: `Bu tarozi muvozanatda. Agar **faqat chap tomondan 2 ta kubik** olsangiz, nima bo‘ladi?`,
        en: `This scale balances. What happens if you take **2 blocks off the left side only**?`,
      },
      figure: { type: 'scale', scale: s(1, 2, 0, 6), x: 4 },
      interaction: {
        type: 'choice',
        answer: 'left-up',
        options: [
          { id: 'left-up', label: { uz: 'Chap tomon ko‘tariladi', en: 'The left side rises' } },
          {
            id: 'level',
            label: { uz: 'Tekis qoladi', en: 'It stays level' },
            feedback: {
              uz: 'Chap tomon 2 kg yo‘qotdi, o‘ng tomon esa o‘zgarmadi.',
              en: 'The left just lost 2 kg, but the right didn’t change.',
            },
          },
          {
            id: 'left-down',
            label: { uz: 'Chap tomon pastga tushadi', en: 'The left side drops' },
            feedback: {
              uz: 'Og‘irlik olinsa, tomon yengillashadi. Yengil tomon yuqoriga chiqadi.',
              en: 'Taking weight away makes a side lighter. Lighter sides go up.',
            },
          },
        ],
      },
      reveal: {
        uz: `
Chap tomon yengillashib ko‘tariladi va tarozi endi haqiqatni ko‘rsatmaydi.

**Oltin qoida:** bir tomonga nima qilsangiz, ikkinchi tomonga ham xuddi shuni qiling. Tarozi shunda muvozanatda qoladi.`,
        en: `
The left gets lighter and rises, and the scale stops telling the truth.

**The golden rule:** whatever you do to one side, do the same to the other. That’s how the scale stays balanced.`,
      },
    },
    {
      id: 'box-on-right',
      prompt: {
        uz: `Bu safar quti o‘ng tomonda. Uni yolg‘iz qoldiring va og‘irligini toping.`,
        en: `This time the box is on the right. Get it alone and find its weight.`,
      },
      interaction: { type: 'balance', config: { start: s(0, 12, 1, 5), x: 7 } },
      hints: [
        {
          uz: 'Juft harakatlar: o‘ngdan bitta kubik, chapdan bitta kubik.',
          en: 'Pairs of moves: one block from the right, one block from the left.',
        },
      ],
      reveal: {
        uz: `Quti qaysi tomonda turgani muhim emas. U yolg‘iz qolguncha ikkala tomondan bir xil narsani oling: 7 kg.`,
        en: `It doesn’t matter which side the box is on. Take the same from both sides until it stands alone: 7 kg.`,
      },
    },
    {
      id: 'two-boxes',
      eyebrow: { uz: 'Ko‘proq quti', en: 'More boxes' },
      prompt: {
        uz: `Bu darsdagi barcha sirli qutilar bir xil. Ikkitasi 8 ta kubik bilan muvozanatda. **Bitta** quti necha kilogramm?`,
        en: `All mystery boxes in this lesson are identical. Two of them balance 8 blocks. How much does **one** box weigh?`,
      },
      figure: { type: 'scale', scale: s(2, 0, 0, 8), x: 4 },
      interaction: { type: 'number', answer: 4, label: { uz: 'Bitta quti og‘irligi', en: 'One box weighs' }, unit: 'kg' },
      hints: [{ uz: 'Ikki quti 8 kg ni teng bo‘lishadi.', en: 'Two boxes share 8 kg equally.' }],
      reveal: {
        uz: `
Har bir tomonni ikkita teng guruhga bo‘ling: chapda bitta quti, o‘ngda 4 ta kubik. Har bir tomondan bitta guruhni qoldiring, tarozi baribir muvozanatda.

**Ikkala tomonni bir xil bo‘lish** ham halol harakat.`,
        en: `
Split each side into two equal groups: one box on the left, 4 blocks on the right. Keep one group from each side and the scale still balances.

**Splitting both sides the same way** is another fair move.`,
      },
    },
    {
      id: 'split-puzzle',
      prompt: {
        uz: `Sizda yangi vosita bor: **ikkala tomonni** teng guruhlarga bo‘ling va bitta guruhni qoldiring. Bitta qutining og‘irligini toping.`,
        en: `You now have a new tool: **split both sides** into equal groups and keep one group. Find the weight of one box.`,
      },
      interaction: { type: 'balance', config: { start: s(2, 3, 0, 11), x: 4, divideBy: [2] } },
      hints: [
        {
          uz: 'Bo‘lish faqat hammasi teng bo‘linganda ishlaydi. Avval ortiqcha kubiklarni ikkala tomondan oling.',
          en: 'The split only works when everything divides evenly. Clear the loose blocks first, from both sides.',
        },
        {
          uz: 'Chapda faqat 2 ta quti qolgach, ikkala tomonni 2 guruhga bo‘ling.',
          en: 'Once the left has just 2 boxes, split both sides into 2 groups.',
        },
      ],
      reveal: {
        uz: `Tartib muhim: avval ortiqcha kubiklarni oling, keyin bo‘ling. Bitta quti 4 kg.`,
        en: `Order matters: first remove the loose blocks, then split. One box weighs 4 kg.`,
      },
    },
    {
      id: 'boxes-both-sides',
      eyebrow: { uz: 'Qiyinroq', en: 'Trickier' },
      prompt: {
        uz: `
Qutilar **ikkala** tomonda! Qutilarni ham olishingiz mumkin, faqat ikkala tomonga bir xil munosabatda bo‘ling.

Bitta qutining og‘irligini toping.`,
        en: `
Boxes on **both** sides! You can take boxes off too, as long as you treat both sides the same.

Find the weight of one box.`,
      },
      interaction: { type: 'balance', config: { start: s(3, 1, 1, 9), x: 4, divideBy: [2] } },
      hints: [
        {
          uz: 'O‘ngdagi quti chapdagi quti bilan bir xil og‘irlikda. Har bir tomondan bittadan quti oling.',
          en: 'A box on the right weighs the same as a box on the left. Remove one box from each side.',
        },
        {
          uz: 'Endi ortiqcha kubikni ikkala tomondan oling, keyin bo‘ling.',
          en: 'Now clear the loose block from both sides, then split.',
        },
      ],
      reveal: {
        uz: `Har bir tomondan bittadan quti olish halol, garchi uning og‘irligini hali bilmasangiz ham. U qancha bo‘lmasin, ikkala tomon bir xil miqdorni yo‘qotadi.`,
        en: `Removing a box from each side is fair, even though you don’t know its weight yet. Whatever it weighs, both sides lose the same amount.`,
      },
    },
    {
      id: 'notation',
      eyebrow: { uz: 'Yozib olamiz', en: 'Writing it down' },
      prompt: {
        uz: `
Tarozilarni chizish sekin, shuning uchun matematiklar qisqa yozuvdan foydalanadi.

Bitta qutining og‘irligini \`x\` deb ataymiz. Tarozining har bir tomoni **tenglama**ning bir tomoniga aylanadi, \`=\` belgisi esa “muvozanatda” degani.

Bu tarozi \`x + 3 = 7\` deydi.`,
        en: `
Drawing scales gets slow, so mathematicians use a shorthand.

Call the weight of one box \`x\`. Each side of the scale becomes one side of an **equation**, and the \`=\` sign means “balanced.”

This scale says \`x + 3 = 7\`.`,
      },
      figure: { type: 'scale', scale: s(1, 3, 0, 7), x: 4, boxLabel: 'x', showEquation: true },
    },
    {
      id: 'match-equation',
      prompt: { uz: `Qaysi tenglama bu tarozini ifodalaydi?`, en: `Which equation describes this scale?` },
      figure: { type: 'scale', scale: s(2, 1, 0, 9), x: 4, boxLabel: 'x' },
      interaction: {
        type: 'choice',
        answer: 'a',
        options: [
          {
            id: 'b',
            label: '`x + 1 = 9`',
            feedback: {
              uz: 'Qutilar ikkita, demak chap tomonda `x` ikki marta bor. Buni `2x` deb yozamiz.',
              en: 'There are two boxes, so the left side has `x` twice. We write that as `2x`.',
            },
          },
          { id: 'a', label: '`2x + 1 = 9`' },
          {
            id: 'c',
            label: '`2x = 9 + 1`',
            feedback: {
              uz: 'Yolg‘iz kubik chap tomonda, qutilar bilan birga turibdi.',
              en: 'The single block sits on the left, with the boxes.',
            },
          },
        ],
      },
      reveal: {
        uz: `Chapda ikki quti va bitta kubik: \`2x + 1\`. O‘ngda to‘qqizta kubik: \`9\`.`,
        en: `Two boxes and one block on the left: \`2x + 1\`. Nine blocks on the right: \`9\`.`,
      },
    },
    {
      id: 'move-in-symbols',
      prompt: {
        uz: `\`x + 3 = 7\` tarozisida ikkala tomondan 3 tadan kubik olgan bo‘lardingiz. Qaysi qator shu harakatni ko‘rsatadi?`,
        en: `On the scale \`x + 3 = 7\`, you would take 3 blocks off both sides. Which line shows that move?`,
      },
      interaction: {
        type: 'choice',
        answer: 'both',
        options: [
          {
            id: 'left',
            label: '`x + 3 − 3 = 7`',
            feedback: {
              uz: 'Bu faqat chapdan 3 ni oladi. Tarozi og‘ib ketadi.',
              en: 'That takes 3 from the left only. The scale would tip.',
            },
          },
          { id: 'both', label: '`x + 3 − 3 = 7 − 3`' },
          {
            id: 'right',
            label: '`x + 3 = 7 − 3`',
            feedback: {
              uz: 'Bu faqat o‘ngdan 3 ni oladi. Tarozi og‘ib ketadi.',
              en: 'That takes 3 from the right only. The scale would tip.',
            },
          },
        ],
      },
      reveal: {
        uz: `**Ikkala tomondan 3 ni ayirish** ikkala palladan 3 ta kubik olishning yozma shakli. Natija: \`x = 4\`.`,
        en: `**Subtract 3 from both sides** is the written version of lifting 3 blocks off both pans. It leaves \`x = 4\`.`,
      },
    },
    {
      id: 'live-equation',
      prompt: {
        uz: `Buni tarozida yeching va har bir harakatda tenglama qanday o‘zgarishini kuzating.`,
        en: `Solve this one on the scale and watch the equation change with every move.`,
      },
      interaction: {
        type: 'balance',
        config: { start: s(3, 2, 0, 14), x: 4, boxLabel: 'x', showEquation: true, divideBy: [2, 3] },
      },
      hints: [
        {
          uz: 'Avval 2 ta ortiqcha kubikni ikkala tomondan oling.',
          en: 'Remove the 2 loose blocks from both sides first.',
        },
        {
          uz: 'Chapda `3x` qolganda, ikkala tomonni 3 guruhga bo‘ling.',
          en: 'With `3x` on the left, split both sides into 3 groups.',
        },
      ],
      reveal: {
        uz: `
Har bir harakat algebraning bir qatori edi:

\`3x + 2 = 14\` → ikkala tomondan 2 ni ayiramiz → \`3x = 12\` → ikkala tomonni 3 ga bo‘lamiz → \`x = 4\`.`,
        en: `
Each move was a line of algebra:

\`3x + 2 = 14\` → subtract 2 from both sides → \`3x = 12\` → divide both sides by 3 → \`x = 4\`.`,
      },
    },
    {
      id: 'no-scale-1',
      eyebrow: { uz: 'Tarozisiz', en: 'No scale' },
      prompt: { uz: `Bu safar tarozi yo‘q. \`x + 6 = 11\` ni yeching.`, en: `No scale this time. Solve \`x + 6 = 11\`.` },
      interaction: { type: 'number', answer: 5, label: '`x =`' },
      hints: [
        {
          uz: '`x` va 6 ta kubik 11 ta kubik bilan muvozanatda deb tasavvur qiling. Ikkala tomondan 6 tadan oling.',
          en: 'Picture `x` and 6 blocks balancing 11 blocks. Take 6 off both sides.',
        },
      ],
      reveal: {
        uz: `Ikkala tomondan 6 ni ayiramiz: \`x = 11 − 6 = 5\`.`,
        en: `Subtract 6 from both sides: \`x = 11 − 6 = 5\`.`,
      },
    },
    {
      id: 'no-scale-2',
      prompt: { uz: `\`2x + 3 = 15\` ni yeching.`, en: `Solve \`2x + 3 = 15\`.` },
      interaction: { type: 'number', answer: 6, label: '`x =`' },
      hints: [
        { uz: 'Avval ikkala tomondan 3 ni ayiring.', en: 'First subtract 3 from both sides.' },
        { uz: 'Endi `2x = 12`. Ikkala tomonni teng ikkiga bo‘ling.', en: 'Now `2x = 12`. Split both sides in half.' },
      ],
      reveal: {
        uz: `\`2x + 3 = 15\` → \`2x = 12\` → \`x = 6\`. Tarozidagi harakatlarning aynan o‘zi, faqat yozib qo‘yilgan.`,
        en: `\`2x + 3 = 15\` → \`2x = 12\` → \`x = 6\`. Same moves as on the scale, just written down.`,
      },
    },
    {
      id: 'final',
      eyebrow: { uz: 'Yakuniy sinov', en: 'Final challenge' },
      prompt: { uz: `\`4x + 1 = 2x + 9\` ni tarozida yeching.`, en: `Solve \`4x + 1 = 2x + 9\` on the scale.` },
      interaction: {
        type: 'balance',
        config: { start: s(4, 1, 2, 9), x: 4, boxLabel: 'x', showEquation: true, divideBy: [2] },
      },
      hints: [
        {
          uz: 'Har bir tomondan 2 tadan quti oling, shunda `x` faqat chapda qoladi.',
          en: 'Take 2 boxes off each side so that `x` only appears on the left.',
        },
        {
          uz: 'Keyin ortiqcha kubikni ikkala tomondan oling va bo‘ling.',
          en: 'Then clear the loose block from both sides, and split.',
        },
      ],
      reveal: {
        uz: `
Siz \`x\` **ikkala** tomonda bo‘lgan tenglamani yechdingiz. Qog‘ozda ko‘pchilik aynan shunda adashadi.

G‘oya har doim bir xil: tarozini muvozanatda saqlang va \`x\` yolg‘iz qolguncha ortiqchasini olib tashlang.`,
        en: `
You just solved an equation with \`x\` on **both** sides, which trips up a lot of people on paper.

It’s the same idea every time: keep the scale balanced, and peel things away until \`x\` stands alone.`,
      },
    },
    {
      id: 'al-khwarizmi',
      eyebrow: { uz: 'Bilasizmi?', en: 'Did you know?' },
      prompt: {
        uz: `
Siz hozir qilgan ishlarning nomi bor. Taxminan 1200 yil oldin Xorazmda tug‘ilgan olim **Muhammad ibn Muso al-Xorazmiy** tenglamalar yechish haqida kitob yozgan.

Unda ikki asosiy harakat bor: **al-jabr** (“to‘ldirish”) va **al-muqobala** (“qarama-qarshi qo‘yish”, ikkala tomondagi bir xil narsalarni qisqartirish). Tarozidagi harakatlaringizga juda o‘xshaydi.

“Algebra” so‘zi aynan **al-jabr** dan kelib chiqqan, “algoritm” so‘zi esa al-Xorazmiy ismidan.`,
        en: `
What you just did has a name. Around 1,200 years ago, a scholar born in Khorezm, **Muhammad ibn Musa al-Khwarizmi**, wrote a book about solving equations.

It rests on two moves: **al-jabr** (“restoring”) and **al-muqabala** (“balancing”, cancelling equal things on both sides). They are a lot like your moves on the scale.

The word “algebra” comes from **al-jabr**, and the word “algorithm” comes from al-Khwarizmi’s name.`,
      },
    },
  ],
  summary: [
    {
      uz: 'Muvozanatdagi tarozi ikkala tomon bir xil og‘irlikda ekanini bildiradi. Tenglama bu belgilar bilan yozilgan muvozanatdagi tarozi.',
      en: 'A balanced scale means both sides weigh the same. An equation is a balanced scale written in symbols.',
    },
    {
      uz: 'Ikkala tomondan bir xil narsani, hatto noma’lum qutini ham olsangiz, muvozanat saqlanadi.',
      en: 'You can take the same thing off both sides, even an unknown box, and it stays balanced.',
    },
    {
      uz: 'Ikkala tomonni bir xil sondagi teng guruhlarga bo‘lish mumkin.',
      en: 'You can split both sides into the same number of equal groups.',
    },
    {
      uz: 'Tenglamani yechish bu halol harakatlar bilan `x` ni yolg‘iz qoldirish demakdir.',
      en: 'Solving an equation means using those fair moves until `x` stands alone.',
    },
  ],
};
