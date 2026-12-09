import type { Lesson } from '../engine/types';

/**
 * Fractions as places on the number line. Fractions are a core grade 5–6
 * topic, and PISA 2022 found most 15-year-olds in Uzbekistan could not yet
 * turn a simple situation into maths; the last step is one such situation.
 */
export const fractionsNumberLine: Lesson = {
  id: 'fractions-number-line',
  title: { uz: 'Kasrlar sonlar o‘qida', en: 'Fractions on the number line' },
  subtitle: {
    uz: 'Kasr bu son o‘qidagi aniq bir nuqta. Birlikni bo‘laklarga bo‘ling va belgini kerakli joyga qo‘ying.',
    en: 'A fraction is a place on the number line. Cut the wholes into parts and drop the marker in the right spot.',
  },
  topic: { uz: 'Kasrlar', en: 'Fractions' },
  minutes: 10,
  steps: [
    {
      id: 'intro',
      eyebrow: { uz: 'Sonlar o‘qi', en: 'The number line' },
      prompt: {
        uz: `
Bu **sonlar o‘qi**: 0 dan 1 gacha bo‘lgan yo‘l.

Kasr bu yo‘ldagi **nuqta**. \`3/4\` deganda: birlikni **4** ta teng qismga bo‘lib, 0 dan **3** qadam yuring.`,
        en: `
This is a **number line**: the road from 0 to 1.

A fraction is a **spot** on that road. \`3/4\` means: cut the whole into **4** equal parts, then walk **3** of them from 0.`,
      },
      figure: { type: 'numberline', max: 1, parts: 4, marks: [{ at: [3, 4], label: '¾', tone: 'accent' }] },
    },
    {
      id: 'half',
      eyebrow: { uz: 'Sinab ko‘ring', en: 'Try it' },
      prompt: {
        uz: `Belgini **1/2** ga qo‘ying. Uni sudrang yoki chiziqni bosing.`,
        en: `Put the marker on **1/2**. Drag it, or tap the line.`,
      },
      interaction: { type: 'numberline', config: { max: 1, parts: 2, target: [1, 2] } },
      reveal: { uz: `Yarim: ikkita teng qismning bittasi.`, en: `One half: one of two equal parts.` },
    },
    {
      id: 'three-quarters',
      prompt: { uz: `Endi **3/4** ni belgilang.`, en: `Now mark **3/4**.` },
      interaction: { type: 'numberline', config: { max: 1, parts: 4, target: [3, 4] } },
      hints: [{ uz: '0 dan boshlab 3 ta qismni sanang.', en: 'Count 3 parts from 0.' }],
      reveal: {
        uz: `Pastki son (**maxraj**) qismlar sonini, yuqori son (**surat**) esa nechta qadam yurganingizni bildiradi.`,
        en: `The bottom number (the **denominator**) says how many parts; the top number (the **numerator**) says how many to walk.`,
      },
    },
    {
      id: 'read',
      prompt: { uz: `Belgi qaysi kasrda turibdi?`, en: `Which fraction is the pin on?` },
      figure: { type: 'numberline', max: 1, parts: 5, marks: [{ at: [3, 5], label: '?' }] },
      interaction: {
        type: 'choice',
        answer: 'b',
        options: [
          {
            id: 'a',
            label: '`3/4`',
            feedback: { uz: 'Birlik nechta qismga bo‘lingan? Sanab ko‘ring.', en: 'How many parts is the whole cut into? Count them.' },
          },
          { id: 'b', label: '`3/5`' },
          {
            id: 'c',
            label: '`2/5`',
            feedback: { uz: '0 dan sanang, 1 dan emas.', en: 'Count from 0, not from 1.' },
          },
        ],
      },
      reveal: { uz: `Beshta qism, 0 dan uch qadam: \`3/5\`.`, en: `Five parts, three steps from 0: \`3/5\`.` },
    },
    {
      id: 'choose-parts',
      eyebrow: { uz: 'Qismlarni tanlang', en: 'Choose the parts' },
      prompt: {
        uz: `
Endi birlikni qanday bo‘lishni **o‘zingiz** tanlaysiz.

Belgini **2/3** ga qo‘ying.`,
        en: `
Now **you** choose how to cut the whole.

Put the marker on **2/3**.`,
      },
      interaction: { type: 'numberline', config: { max: 1, parts: 2, adjustable: [1, 8], target: [2, 3] } },
      hints: [
        {
          uz: '2/3 dagi pastki son birlikni nechta qismga bo‘lishni aytadi.',
          en: 'The bottom number of 2/3 tells you how many parts to cut.',
        },
      ],
      reveal: {
        uz: `Uchta qism, ikki qadam. Agar 6 qismga bo‘lganingizda ham, \`4/6\` aynan shu nuqtaga tushardi.`,
        en: `Three parts, two steps. If you had cut 6 parts, \`4/6\` would land on this very same spot.`,
      },
    },
    {
      id: 'half-again',
      prompt: {
        uz: `Qismlar soni **3** ta. Belgini **1/2** ga qo‘yish uchun birlikni boshqacha bo‘ling.`,
        en: `There are **3** parts. Cut the whole differently so you can put the marker on **1/2**.`,
      },
      interaction: { type: 'numberline', config: { max: 1, parts: 3, adjustable: [1, 8], target: [1, 2] } },
      hints: [
        {
          uz: 'Uch qismning hech biri o‘rtaga tushmaydi. Juft son sinab ko‘ring.',
          en: 'None of the thirds lands in the middle. Try an even number of parts.',
        },
      ],
      reveal: {
        uz: `\`1/2 = 2/4 = 3/6 = 4/8\`: hammasi bitta nuqta. Bular **teng kasrlar**.`,
        en: `\`1/2 = 2/4 = 3/6 = 4/8\`: all the same spot. These are **equivalent fractions**.`,
      },
    },
    {
      id: 'equivalent',
      prompt: { uz: `Qaysi kasr \`2/3\` ga teng?`, en: `Which fraction equals \`2/3\`?` },
      figure: { type: 'numberline', max: 1, parts: 6, marks: [{ at: [2, 3], label: '⅔', tone: 'accent' }] },
      interaction: {
        type: 'choice',
        answer: 'b',
        options: [
          {
            id: 'a',
            label: '`3/6`',
            feedback: { uz: '`3/6` oltita qismning uchtasi, ya’ni yarim.', en: '`3/6` is three of six parts: a half.' },
          },
          { id: 'b', label: '`4/6`' },
          {
            id: 'c',
            label: '`2/6`',
            feedback: {
              uz: 'Qismlar ikki baravar ko‘paysa, qadamlar ham ikki baravar ko‘payishi kerak.',
              en: 'If the parts double, the steps must double too.',
            },
          },
        ],
      },
      reveal: {
        uz: `Har bir uchdan bir ikkiga bo‘lindi: qismlar 3 dan 6 ga, qadamlar 2 dan 4 ga oshdi.`,
        en: `Each third was cut in two: the parts went from 3 to 6, and the steps from 2 to 4.`,
      },
    },
    {
      id: 'beyond-one',
      eyebrow: { uz: 'Birdan katta', en: 'Past 1' },
      prompt: {
        uz: `Yo‘l endi 2 gacha davom etadi. Belgini **5/4** ga qo‘ying.`,
        en: `The road now goes on to 2. Put the marker on **5/4**.`,
      },
      interaction: { type: 'numberline', config: { max: 2, parts: 4, target: [5, 4] } },
      hints: [
        {
          uz: '4 ta chorak bitta butun. Yana bitta chorak yuring.',
          en: 'Four quarters make one whole. Walk one more quarter.',
        },
      ],
      reveal: {
        uz: `\`5/4\` bu bitta butun va yana chorak: \`1¼\`. Kasr 1 dan katta bo‘lishi mumkin.`,
        en: `\`5/4\` is one whole and a quarter more: \`1¼\`. A fraction can be bigger than 1.`,
      },
    },
    {
      id: 'compare',
      prompt: { uz: `Qaysi biri kattaroq: \`3/4\` yoki \`2/3\`?`, en: `Which is bigger: \`3/4\` or \`2/3\`?` },
      figure: {
        type: 'numberline',
        max: 1,
        parts: 12,
        marks: [
          { at: [2, 3], label: '⅔', tone: 'accent' },
          { at: [3, 4], label: '¾', tone: 'box' },
        ],
      },
      interaction: {
        type: 'choice',
        answer: 'a',
        options: [
          { id: 'a', label: '`3/4`' },
          {
            id: 'b',
            label: '`2/3`',
            feedback: { uz: 'Qaysi belgi 1 ga yaqinroq?', en: 'Which pin is closer to 1?' },
          },
          {
            id: 'c',
            label: { uz: 'Teng', en: 'They’re equal' },
            feedback: { uz: 'Belgilar turli joyda turibdi.', en: 'The pins are in different places.' },
          },
        ],
      },
      reveal: {
        uz: `O‘n ikkitadan qism qilsak: \`2/3 = 8/12\`, \`3/4 = 9/12\`. \`3/4\` bir qadam oldinda.`,
        en: `Cut into twelfths: \`2/3 = 8/12\` and \`3/4 = 9/12\`. \`3/4\` is one step further.`,
      },
    },
    {
      id: 'bakery',
      eyebrow: { uz: 'Hayotda', en: 'In real life' },
      prompt: {
        uz: `
Sardorning uyidan maktabgacha **2 km**. Yo‘lda **non do‘koni** bor, u uydan **1¼ km** uzoqlikda.

Sonlar o‘qi bu yo‘l, 0 esa uy. Non do‘konini belgilang.`,
        en: `
Sardor’s walk to school is **2 km**. On the way there is a **bakery**, **1¼ km** from home.

The number line is the road, and 0 is home. Mark the bakery.`,
      },
      interaction: { type: 'numberline', config: { max: 2, parts: 2, adjustable: [1, 8], target: [5, 4] } },
      hints: [
        {
          uz: '¼ km qadam qo‘yish uchun har bir kilometrni 4 qismga bo‘ling.',
          en: 'To take ¼ km steps, cut each kilometre into 4 parts.',
        },
        { uz: '1¼ = 5/4: beshta chorak.', en: '1¼ = 5/4: five quarters.' },
      ],
      reveal: {
        uz: `Siz hayotiy vaziyatni matematik tilga o‘girdingiz: \`1¼ km = 5/4\`. Bu matematikaning eng foydali ko‘nikmalaridan biri.`,
        en: `You just turned a real situation into maths: \`1¼ km = 5/4\`. That is one of the most useful skills in maths.`,
      },
    },
  ],
  summary: [
    {
      uz: 'Kasr bu sonlar o‘qidagi nuqta: maxraj qismlar sonini, surat esa qadamlar sonini bildiradi.',
      en: 'A fraction is a spot on the number line: the denominator counts the parts, the numerator the steps.',
    },
    {
      uz: 'Teng kasrlar bitta nuqtaga tushadi: `1/2 = 2/4 = 3/6`.',
      en: 'Equivalent fractions land on the same spot: `1/2 = 2/4 = 3/6`.',
    },
    {
      uz: 'Kasrlarni solishtirish uchun ularni bir xil qismlarga keltiring.',
      en: 'To compare fractions, cut them into the same parts.',
    },
    { uz: 'Kasr 1 dan katta bo‘lishi mumkin: `5/4 = 1¼`.', en: 'A fraction can be bigger than 1: `5/4 = 1¼`.' },
  ],
};
