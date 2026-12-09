import type { Lesson } from '../engine/types';

/**
 * Mental arithmetic on a counting frame. Mental-arithmetic clubs are one of
 * the most popular after-school activities in Uzbekistan; this lesson teaches
 * the core of what they practise, from reading beads to "friends of 5" and
 * "friends of 10", and ends with flash sums done in the head.
 */
export const mentalArithmetic: Lesson = {
  id: 'mental-arithmetic',
  title: { uz: 'Mental arifmetika', en: 'Mental math with beads' },
  subtitle: {
    uz: 'Hisob cho‘tida sonlarni yasang, “besh do‘stlari” va “o‘n do‘stlari”ni o‘rganing, keyin hammasini xayolan hisoblang.',
    en: 'Build numbers on a bead frame, learn the “friends of 5” and “friends of 10”, then do it all in your head.',
  },
  topic: { uz: 'Arifmetika', en: 'Arithmetic' },
  minutes: 12,
  steps: [
    {
      id: 'meet-frame',
      eyebrow: { uz: 'Hisob cho‘ti', en: 'The bead frame' },
      prompt: {
        uz: `
Bu **hisob cho‘ti**. Har bir ustunda o‘rta to‘sinning tepasida bitta **qizil munchoq**, pastida esa to‘rtta **sariq munchoq** bor.

Munchoq faqat **to‘singa tegib turganda** hisoblanadi. Hozir hech biri tegmayapti, shuning uchun cho‘t **0** ni ko‘rsatyapti.`,
        en: `
This is a **bead frame**. Each rod has one **coral bead** above the middle bar and four **gold beads** below it.

A bead only counts when it is **pushed against the bar**. None are touching now, so the frame shows **0**.`,
      },
      figure: { type: 'abacus', value: 0, rods: 1 },
    },
    {
      id: 'show-3',
      eyebrow: { uz: 'Sinab ko‘ring', en: 'Try it' },
      prompt: {
        uz: `Har bir sariq munchoq **1** ga teng. Munchoqni bosib to‘singa suring va **3** ni yasang.`,
        en: `Each gold bead is worth **1**. Tap beads to push them to the bar, and make **3**.`,
      },
      interaction: { type: 'abacus', config: { rods: 1, target: 3 } },
      hints: [{ uz: 'Uchta sariq munchoqni yuqoriga, to‘singa suring.', en: 'Push three gold beads up to the bar.' }],
      reveal: {
        uz: `Uchta sariq munchoq to‘sinda: 1 + 1 + 1 = 3.`,
        en: `Three gold beads at the bar: 1 + 1 + 1 = 3.`,
      },
    },
    {
      id: 'show-5',
      prompt: {
        uz: `Sariq munchoqlar faqat 4 ta. Unda **5** ni qanday yasaymiz? Qizil munchoq **5** ga teng. **5** ni yasang.`,
        en: `There are only 4 gold beads. So how do we make **5**? The coral bead is worth **5**. Make **5**.`,
      },
      interaction: { type: 'abacus', config: { rods: 1, target: 5 } },
      hints: [
        {
          uz: 'Qizil munchoqni pastga, to‘singa tushiring. Sariqlarga tegmang.',
          en: 'Bring the coral bead down to the bar. Leave the gold beads alone.',
        },
      ],
      reveal: {
        uz: `Bitta qizil munchoq beshta birlikning o‘rnini bosadi. Shu sababli bitta ustunda 0 dan 9 gacha bo‘lgan istalgan sonni yasash mumkin.`,
        en: `One coral bead stands in for five ones. That is why one rod can hold any number from 0 to 9.`,
      },
    },
    {
      id: 'read-7',
      prompt: { uz: `Cho‘t qaysi sonni ko‘rsatyapti?`, en: `What number does the frame show?` },
      figure: { type: 'abacus', value: 7, rods: 1 },
      interaction: { type: 'number', answer: 7 },
      hints: [
        {
          uz: 'Faqat to‘singa tegib turganlarini sanang: qizil munchoq 5, har bir sariq 1.',
          en: 'Count only the beads touching the bar: coral is 5, each gold is 1.',
        },
      ],
      reveal: { uz: `Qizil 5, ikkita sariq 2: 5 + 2 = 7.`, en: `Coral 5 plus two gold 2: 5 + 2 = 7.` },
    },
    {
      id: 'show-9',
      prompt: { uz: `Endi **9** ni yasang.`, en: `Now make **9**.` },
      interaction: { type: 'abacus', config: { rods: 1, target: 9 } },
      hints: [{ uz: '9 = 5 + 4.', en: '9 = 5 + 4.' }],
      reveal: {
        uz: `9 = 5 + 4: hamma munchoq to‘sinda. Bu bitta ustunning eng katta soni.`,
        en: `9 = 5 + 4: every bead is at the bar. That is the most one rod can hold.`,
      },
    },
    {
      id: 'tens',
      eyebrow: { uz: 'O‘nliklar', en: 'Tens' },
      prompt: {
        uz: `
Endi ikkita ustun bor. O‘ngdagisi **birlar**, chapdagisi **o‘nlar**: undagi har bir sariq munchoq 10, qizil munchoq esa 50 ga teng.

**23** ni yasang.`,
        en: `
Now there are two rods. The right one is the **ones**, the left one is the **tens**: each gold bead there is worth 10, and its coral bead 50.

Make **23**.`,
      },
      interaction: { type: 'abacus', config: { rods: 2, target: 23 } },
      hints: [
        {
          uz: '23 bu 2 ta o‘nlik va 3 ta birlik. O‘nlar ustunida 2 ta, birlar ustunida 3 ta munchoq.',
          en: '23 is 2 tens and 3 ones. Two beads on the tens rod, three on the ones rod.',
        },
      ],
      reveal: {
        uz: `Har bir ustun bitta raqamni saqlaydi, xuddi yozuvdagidek: 2 o‘nlik, 3 birlik.`,
        en: `Each rod holds one digit, exactly like the written number: 2 tens, 3 ones.`,
      },
    },
    {
      id: 'read-68',
      prompt: { uz: `Bu qaysi son?`, en: `What number is this?` },
      figure: { type: 'abacus', value: 68, rods: 2 },
      interaction: { type: 'number', answer: 68 },
      hints: [
        {
          uz: 'Har bir ustunni alohida o‘qing. O‘nlar: 5 + 1. Birlar: 5 + 3.',
          en: 'Read each rod on its own. Tens: 5 + 1. Ones: 5 + 3.',
        },
      ],
      reveal: { uz: `O‘nlar ustunida 6, birlar ustunida 8: **68**.`, en: `6 on the tens rod, 8 on the ones rod: **68**.` },
    },
    {
      id: 'stuck',
      eyebrow: { uz: 'Besh do‘stlari', en: 'Friends of 5' },
      prompt: {
        uz: `
Cho‘tda **4** turibdi va **3** qo‘shmoqchimiz. Lekin pastda bo‘sh sariq munchoq qolmadi!

Qanday qilib 3 qo‘shamiz?`,
        en: `
The frame shows **4** and we want to add **3**. But there are no gold beads left below the bar!

How can we add 3?`,
      },
      figure: { type: 'abacus', value: 4, rods: 1 },
      interaction: {
        type: 'choice',
        answer: 'five',
        options: [
          { id: 'five', label: { uz: '5 qo‘shib, keyin 2 ni olib tashlash', en: 'Add 5, then take away 2' } },
          {
            id: 'tens',
            label: { uz: '3 ni o‘nlar ustuniga qo‘yish', en: 'Put 3 on the tens rod' },
            feedback: { uz: 'O‘nlar ustunidagi munchoq 10 ga teng, 1 ga emas.', en: 'Beads on the tens rod are worth 10, not 1.' },
          },
          {
            id: 'cant',
            label: { uz: 'Buning iloji yo‘q', en: 'It can’t be done' },
            feedback: { uz: 'Qizil munchoq hali bo‘sh. U nimaga teng edi?', en: 'The coral bead is still free. What is it worth?' },
          },
        ],
      },
      reveal: {
        uz: `
3 qo‘shish bu 5 qo‘shib, 2 ni olib tashlash bilan bir xil, chunki 5 − 2 = 3.

3 va 2 **besh do‘stlari**: birgalikda ular 5 ni beradi. Do‘stlar juftligi: 1 va 4, 2 va 3.`,
        en: `
Adding 3 is the same as adding 5 and taking away 2, because 5 − 2 = 3.

3 and 2 are **friends of 5**: together they make 5. The pairs are 1 and 4, and 2 and 3.`,
      },
    },
    {
      id: 'do-4-plus-3',
      prompt: {
        uz: `Endi cho‘tda bajaring: qizil munchoqni tushiring, keyin 2 ta sariqni olib tashlang.`,
        en: `Now do it on the frame: bring the coral bead down, then take 2 gold beads away.`,
      },
      interaction: { type: 'abacus', config: { rods: 1, start: 4, target: 7, expr: '4 + 3' } },
      hints: [{ uz: '+3 = +5 − 2', en: '+3 = +5 − 2' }],
      reveal: { uz: `4 + 3 = 7. Besh do‘sti yordam berdi.`, en: `4 + 3 = 7, with a little help from a friend of 5.` },
    },
    {
      id: 'do-6-minus-3',
      prompt: {
        uz: `Ayirish ham xuddi shunday ishlaydi. **6 − 3** ni hisoblang. Faqat bitta sariq munchoq bor, uchtasini ololmaysiz.`,
        en: `Taking away works the same way. Work out **6 − 3**. There is only one gold bead up, so you can’t take three.`,
      },
      interaction: { type: 'abacus', config: { rods: 1, start: 6, target: 3, expr: '6 − 3' } },
      hints: [
        {
          uz: '3 ning besh do‘sti 2. Qizil munchoqni olib tashlang (−5) va 2 ta sariqni qo‘shing (+2).',
          en: 'The friend of 3 is 2. Take the coral bead away (−5) and add 2 gold beads (+2).',
        },
      ],
      reveal: { uz: `−3 = −5 + 2. Natija: 3.`, en: `−3 = −5 + 2. That leaves 3.` },
    },
    {
      id: 'big-friends',
      eyebrow: { uz: 'O‘n do‘stlari', en: 'Friends of 10' },
      prompt: {
        uz: `
**8 + 5** ni hisoblaymiz. Birlar ustunida joy yetmaydi.

Endi **o‘n do‘stlari** yordam beradi: 5 va 5 birgalikda 10. Shuning uchun +5 = +10 − 5. O‘nlar ustuniga bitta munchoq qo‘shing, birlardan 5 ni oling.`,
        en: `
Let’s do **8 + 5**. The ones rod doesn’t have room.

Now the **friends of 10** help: 5 and 5 make 10. So +5 = +10 − 5. Add one bead on the tens rod and take 5 from the ones.`,
      },
      interaction: { type: 'abacus', config: { rods: 2, start: 8, target: 13, expr: '8 + 5' } },
      hints: [
        {
          uz: 'O‘nlar ustunida bitta sariq munchoqni suring. Keyin birlar ustunidagi qizil munchoqni olib tashlang.',
          en: 'Push one gold bead up on the tens rod. Then take the coral bead away on the ones rod.',
        },
      ],
      reveal: {
        uz: `8 + 5 = 13. O‘n do‘stlari juftligi: 1 va 9, 2 va 8, 3 va 7, 4 va 6, 5 va 5.`,
        en: `8 + 5 = 13. The friends of 10 are 1 and 9, 2 and 8, 3 and 7, 4 and 6, 5 and 5.`,
      },
    },
    {
      id: 'pick-move',
      prompt: {
        uz: `Cho‘tda 7 turibdi. **6** qo‘shish uchun qaysi harakat to‘g‘ri?`,
        en: `The frame shows 7. Which move adds **6**?`,
      },
      figure: { type: 'abacus', value: 7, rods: 2 },
      interaction: {
        type: 'choice',
        answer: 'ten-four',
        options: [
          {
            id: 'five-one',
            label: '+5 +1',
            feedback: {
              uz: 'Birlar ustunida qizil munchoq allaqachon band.',
              en: 'The coral bead on the ones rod is already in use.',
            },
          },
          { id: 'ten-four', label: '+10 − 4' },
          {
            id: 'ten-six',
            label: '+10 − 6',
            feedback: { uz: '10 − 6 = 4, bu 6 emas.', en: '10 − 6 = 4, not 6.' },
          },
        ],
      },
      reveal: {
        uz: `6 ning o‘n do‘sti 4, demak +6 = +10 − 4. Natija: 13.`,
        en: `6 and 4 are friends of 10, so +6 = +10 − 4. That gives 13.`,
      },
    },
    {
      id: 'challenge',
      eyebrow: { uz: 'Sinov', en: 'Challenge' },
      prompt: { uz: `Cho‘tda hisoblang: **27 + 15**.`, en: `Work it out on the frame: **27 + 15**.` },
      interaction: { type: 'abacus', config: { rods: 2, start: 27, target: 42, expr: '27 + 15' } },
      hints: [
        {
          uz: 'Avval o‘nlarni qo‘shing: +10. Keyin birlarni: +5 = +10 − 5.',
          en: 'Add the tens first: +10. Then the ones: +5 = +10 − 5.',
        },
      ],
      reveal: {
        uz: `27 + 10 = 37, keyin 37 + 5 = 42. Mental arifmetikachilar aynan shunday, chapdan o‘ngga hisoblaydi.`,
        en: `27 + 10 = 37, then 37 + 5 = 42. Mental-math pros work exactly like this, from left to right.`,
      },
    },
    {
      id: 'flash-1',
      eyebrow: { uz: 'Xayolan', en: 'In your head' },
      prompt: {
        uz: `
Endi cho‘tsiz. Sonlar birin-ketin chiqadi. Cho‘tni **ko‘z oldingizga keltiring** va munchoqlarni xayolan suring.`,
        en: `
Now without the frame. Numbers will flash one at a time. **Picture the frame** and slide the beads in your mind.`,
      },
      interaction: { type: 'flash', config: { numbers: [3, 4, 2, -5], interval: 1300 } },
      hints: [{ uz: '3 + 4 = 7, 7 + 2 = 9, 9 − 5 = 4.', en: '3 + 4 = 7, 7 + 2 = 9, 9 − 5 = 4.' }],
      reveal: {
        uz: `Ichki cho‘t shunday ishlaydi. Mashq qilgan sari sonlar tezroq chiqsa ham ulgurasiz.`,
        en: `That’s the frame in your head. With practice, you can keep up as the numbers get faster.`,
      },
    },
    {
      id: 'flash-2',
      prompt: { uz: `Kattaroq sonlar bilan. Tayyormisiz?`, en: `Bigger numbers this time. Ready?` },
      interaction: { type: 'flash', config: { numbers: [12, 7, -5, 9, 6], interval: 1400 } },
      hints: [
        {
          uz: '12 + 7 = 19, 19 − 5 = 14, 14 + 9 = 23, 23 + 6 = 29.',
          en: '12 + 7 = 19, 19 − 5 = 14, 14 + 9 = 23, 23 + 6 = 29.',
        },
      ],
      reveal: {
        uz: `29! Siz besh va o‘n do‘stlarini xayolan ishlatdingiz.`,
        en: `29! You used the friends of 5 and 10 entirely in your head.`,
      },
    },
  ],
  summary: [
    {
      uz: 'Cho‘tda munchoq faqat to‘singa tegib turganda hisoblanadi: qizil 5, sariq 1.',
      en: 'On the frame, a bead counts only when it touches the bar: coral is 5, gold is 1.',
    },
    {
      uz: 'Har bir ustun bitta raqam: birlar, o‘nlar, yuzlar.',
      en: 'Each rod holds one digit: ones, tens, hundreds.',
    },
    {
      uz: '**Besh do‘stlari** (1 va 4, 2 va 3): +3 = +5 − 2.',
      en: '**Friends of 5** (1 and 4, 2 and 3): +3 = +5 − 2.',
    },
    {
      uz: '**O‘n do‘stlari** (1 va 9 … 5 va 5): +6 = +10 − 4.',
      en: '**Friends of 10** (1 and 9 … 5 and 5): +6 = +10 − 4.',
    },
  ],
};
