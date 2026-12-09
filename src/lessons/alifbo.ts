import type { Lesson } from '../engine/types';
import type { TilesConfig } from '../widgets/tiles/TilesWidget';

const cyr = { uz: 'Kirill yozuvi', en: 'Cyrillic' };
const word = (source: string, answer: string[], distractors: string[], meaning: { uz: string; en: string }): TilesConfig => ({
  source,
  sourceLabel: cyr,
  answer,
  distractors,
  meaning,
});

/**
 * Alifbo: from Cyrillic to Latin. Uzbekistan has been moving from the
 * Cyrillic to the Latin alphabet since 1993, and both are still everywhere:
 * older books, signs and many adults use Cyrillic, while schools teach Latin.
 * This lesson teaches the letters that don't map one to one.
 */
export const alifbo: Lesson = {
  id: 'alifbo',
  title: { uz: 'Alifbo: kirilldan lotinga', en: 'Alifbo: Cyrillic to Latin' },
  subtitle: {
    uz: 'So‘zlarni kirill yozuvidan lotin yozuviga o‘giring va qiyin harflarni o‘rganing: sh, ch, o‘, g‘, q, h, x.',
    en: 'Rewrite Uzbek words from Cyrillic to Latin, and master the tricky letters: sh, ch, o‘, g‘, q, h, x.',
  },
  topic: { uz: 'Ona tili', en: 'Uzbek language' },
  minutes: 10,
  steps: [
    {
      id: 'intro',
      eyebrow: { uz: 'Ikki alifbo', en: 'Two alphabets' },
      prompt: {
        uz: `
O‘zbek tili ikki xil yozuvda uchraydi: **kirill** (\`Ўзбекистон\`) va **lotin** (\`O‘zbekiston\`). Maktabda lotin yozuvi o‘rgatiladi, lekin eski kitoblar, gazetalar va ko‘plab yozuvlar hanuz kirillda.

Ko‘p harflar oson: \`а → a\`, \`к → k\`, \`т → t\`. Bu darsda **qiyin** harflarni o‘rganamiz.`,
        en: `
Uzbek is written in two scripts: **Cyrillic** (\`Ўзбекистон\`) and **Latin** (\`O‘zbekiston\`). Schools teach the Latin script, but older books, newspapers and many signs are still in Cyrillic.

Many letters are easy: \`а → a\`, \`к → k\`, \`т → t\`. This lesson is about the **tricky** ones.`,
      },
    },
    {
      id: 'kitob',
      eyebrow: { uz: 'Qizishish', en: 'Warm up' },
      prompt: {
        uz: `Harflarni bosib, so‘zni **lotin** yozuvida yozing.`,
        en: `Tap the letters to write the word in the **Latin** script.`,
      },
      interaction: { type: 'tiles', config: word('китоб', ['k', 'i', 't', 'o', 'b'], ['q', 'u'], { uz: 'kitob', en: 'book' }) },
      reveal: { uz: `Har bir harf o‘z juftiga ega: \`китоб → kitob\`.`, en: `Each letter has a partner: \`китоб → kitob\`.` },
    },
    {
      id: 'sh',
      eyebrow: { uz: 'Ikki harfli tovushlar', en: 'Two-letter sounds' },
      prompt: { uz: `Lotin yozuvida \`Ш\` qanday yoziladi?`, en: `How is \`Ш\` written in the Latin script?` },
      interaction: {
        type: 'choice',
        answer: 'sh',
        options: [
          { id: 's', label: 's', feedback: { uz: '`с` bu s. `Ш` boshqa tovush.', en: '`с` is s. `Ш` is a different sound.' } },
          { id: 'sh', label: 'sh' },
          { id: 'ch', label: 'ch', feedback: { uz: '`ch` bu `Ч`.', en: '`ch` is `Ч`.' } },
        ],
      },
      reveal: {
        uz: `Lotin alifbosida \`Ш\` uchun alohida harf yo‘q, shuning uchun ikki harf bilan yoziladi: **sh**. Xuddi shunday \`Ч → ch\`.`,
        en: `The Latin alphabet has no single letter for \`Ш\`, so it takes two: **sh**. In the same way, \`Ч → ch\`.`,
      },
    },
    {
      id: 'shahar',
      prompt: { uz: `Bu so‘zni lotinda yozing.`, en: `Write this word in Latin.` },
      interaction: {
        type: 'tiles',
        config: word('шаҳар', ['sh', 'a', 'h', 'a', 'r'], ['s', 'x', 'ch'], { uz: 'shahar', en: 'city' }),
      },
      hints: [{ uz: '`ш → sh`, `ҳ → h`.', en: '`ш → sh`, `ҳ → h`.' }],
      reveal: { uz: `\`шаҳар → shahar\`.`, en: `\`шаҳар → shahar\` (city).` },
    },
    {
      id: 'choy',
      prompt: { uz: `Endi bunisini.`, en: `Now this one.` },
      interaction: { type: 'tiles', config: word('чой', ['ch', 'o', 'y'], ['sh', 'i', 'j'], { uz: 'choy', en: 'tea' }) },
      hints: [{ uz: '`й` lotinda `y` bo‘ladi.', en: '`й` becomes `y` in Latin.' }],
      reveal: { uz: `\`чой → choy\`. \`Й\` har doim \`y\`.`, en: `\`чой → choy\` (tea). \`Й\` is always \`y\`.` },
    },
    {
      id: 'x-or-h',
      eyebrow: { uz: 'X va H', en: 'X and H' },
      prompt: {
        uz: `Kirillda ikki xil “x” bor: \`х\` va \`ҳ\`. \`хат\` (maktub) so‘zi lotinda qanday yoziladi?`,
        en: `Cyrillic has two kinds of “h”: \`х\` and \`ҳ\`. How is \`хат\` (a letter, as in mail) written in Latin?`,
      },
      interaction: {
        type: 'choice',
        answer: 'xat',
        options: [
          { id: 'hat', label: 'hat', feedback: { uz: '`h` bu `ҳ` uchun.', en: '`h` is for `ҳ`.' } },
          { id: 'xat', label: 'xat' },
          { id: 'kat', label: 'kat', feedback: { uz: '`к` bu k, `х` emas.', en: '`к` is k, not `х`.' } },
        ],
      },
      reveal: {
        uz: `\`х → x\` (tomoqdan chiqadigan, “xat”), \`ҳ → h\` (yumshoq, “havo”). Lotin \`x\` hech qachon “ks” deb o‘qilmaydi.`,
        en: `\`х → x\` (a throaty sound, as in “xat”), \`ҳ → h\` (a soft breath, as in “havo”). Latin \`x\` is never read “ks” in Uzbek.`,
      },
    },
    {
      id: 'havo',
      prompt: { uz: `Lotinda yozing.`, en: `Write it in Latin.` },
      interaction: { type: 'tiles', config: word('ҳаво', ['h', 'a', 'v', 'o'], ['x', 'w', 'u'], { uz: 'havo', en: 'air' }) },
      hints: [{ uz: 'Bu yumshoq `ҳ`.', en: 'This is the soft `ҳ`.' }],
      reveal: { uz: `\`ҳаво → havo\`.`, en: `\`ҳаво → havo\` (air).` },
    },
    {
      id: 'qalam',
      prompt: {
        uz: `\`қ\` ham \`к\` dan farq qiladi. Lotinda yozing.`,
        en: `\`қ\` is different from \`к\` too. Write it in Latin.`,
      },
      interaction: { type: 'tiles', config: word('қалам', ['q', 'a', 'l', 'a', 'm'], ['k', 'g'], { uz: 'qalam', en: 'pencil' }) },
      hints: [{ uz: '`қ → q`, `к → k`.', en: '`қ → q`, `к → k`.' }],
      reveal: { uz: `\`қалам → qalam\`.`, en: `\`қалам → qalam\` (pencil).` },
    },
    {
      id: 'o-tick',
      eyebrow: { uz: 'O‘ va G‘', en: 'O‘ and G‘' },
      prompt: { uz: `\`Ў\` lotinda qanday yoziladi?`, en: `How is \`Ў\` written in Latin?` },
      interaction: {
        type: 'choice',
        answer: 'o',
        options: [
          { id: 'u', label: 'u', feedback: { uz: '`у → u`. `Ў` boshqa tovush.', en: '`у → u`. `Ў` is a different sound.' } },
          { id: 'o', label: 'o‘' },
          { id: 'plain', label: 'o', feedback: { uz: '`о → o`. `Ў` ga belgi kerak.', en: '`о → o`. `Ў` needs a mark.' } },
        ],
      },
      reveal: {
        uz: `\`Ў → o‘\` va \`Ғ → g‘\`. Harfdan keyingi kichik belgi (‘) uni boshqa tovushga aylantiradi.`,
        en: `\`Ў → o‘\` and \`Ғ → g‘\`. The small mark (‘) after the letter turns it into a different sound.`,
      },
    },
    {
      id: 'ozbek',
      prompt: { uz: `Lotinda yozing.`, en: `Write it in Latin.` },
      interaction: {
        type: 'tiles',
        config: word('ўзбек', ['o‘', 'z', 'b', 'e', 'k'], ['o', 'u', 'q'], { uz: 'o‘zbek', en: 'Uzbek' }),
      },
      reveal: { uz: `\`ўзбек → o‘zbek\`.`, en: `\`ўзбек → o‘zbek\` (Uzbek).` },
    },
    {
      id: 'galaba',
      prompt: { uz: `Va bunisi.`, en: `And this one.` },
      interaction: {
        type: 'tiles',
        config: word('ғалаба', ['g‘', 'a', 'l', 'a', 'b', 'a'], ['g', 'q'], { uz: 'g‘alaba', en: 'victory' }),
      },
      reveal: { uz: `\`ғалаба → g‘alaba\`.`, en: `\`ғалаба → g‘alaba\` (victory).` },
    },
    {
      id: 'yu',
      eyebrow: { uz: 'Bitta harf, ikki tovush', en: 'One letter, two sounds' },
      prompt: {
        uz: `\`ё\`, \`ю\`, \`я\` lotinda ikki harf bilan yoziladi: \`yo\`, \`yu\`, \`ya\`. Bu so‘zni yozing.`,
        en: `\`ё\`, \`ю\`, \`я\` take two letters in Latin: \`yo\`, \`yu\`, \`ya\`. Write this word.`,
      },
      interaction: {
        type: 'tiles',
        config: word('юлдуз', ['yu', 'l', 'd', 'u', 'z'], ['u', 'ya', 's'], { uz: 'yulduz', en: 'star' }),
      },
      reveal: { uz: `\`юлдуз → yulduz\`.`, en: `\`юлдуз → yulduz\` (star).` },
    },
    {
      id: 'ye',
      prompt: {
        uz: `\`ер\` (yer, zamin) so‘zi lotinda qanday yoziladi?`,
        en: `How is \`ер\` (earth, land) written in Latin?`,
      },
      interaction: {
        type: 'choice',
        answer: 'yer',
        options: [
          {
            id: 'er',
            label: 'er',
            feedback: {
              uz: 'So‘z boshidagi `е` “ye” deb o‘qiladi. Lotinda ham shunday yoziladi.',
              en: 'An `е` at the start of a word is read “ye”. Latin spells it that way too.',
            },
          },
          { id: 'yer', label: 'yer' },
        ],
      },
      reveal: {
        uz: `So‘z boshida va unlidan keyin \`е → ye\`: \`ер → yer\`. Boshqa joyda \`е → e\`: \`кема → kema\`. \`э\` esa doim \`e\`: \`эшик → eshik\`.`,
        en: `At the start of a word and after a vowel, \`е → ye\`: \`ер → yer\`. Elsewhere \`е → e\`: \`кема → kema\`. And \`э\` is always \`e\`: \`эшик → eshik\`.`,
      },
    },
    {
      id: 'mano',
      eyebrow: { uz: 'Tutuq belgisi', en: 'The glottal stop' },
      prompt: {
        uz: `Kirildagi \`ъ\` (ayirish belgisi) lotinda tutuq belgisi \`’\` bo‘ladi. Bu so‘zni yozing.`,
        en: `The Cyrillic hard sign \`ъ\` becomes the stop mark \`’\` in Latin. Write this word.`,
      },
      interaction: {
        type: 'tiles',
        config: word('маъно', ['m', 'a', '’', 'n', 'o'], ['‘', 'y'], { uz: 'ma’no', en: 'meaning' }),
      },
      hints: [
        {
          uz: 'Ikki belgini adashtirmang: `‘` (o‘, g‘ uchun) va `’` (tutuq).',
          en: 'Don’t mix up the two marks: `‘` (for o‘, g‘) and `’` (the stop).',
        },
      ],
      reveal: { uz: `\`маъно → ma’no\`.`, en: `\`маъно → ma’no\` (meaning).` },
    },
    {
      id: 'samarqand',
      eyebrow: { uz: 'Yakuniy sinov', en: 'Final challenge' },
      prompt: { uz: `Mashhur shahar nomini lotinda yozing.`, en: `Write the name of a famous city in Latin.` },
      interaction: {
        type: 'tiles',
        config: word('Самарқанд', ['S', 'a', 'm', 'a', 'r', 'q', 'a', 'n', 'd'], ['k', 's', 'x'], {
          uz: 'Samarqand',
          en: 'Samarkand',
        }),
      },
      hints: [{ uz: 'Bosh harf bilan boshlang. `қ → q`.', en: 'Start with the capital letter. `қ → q`.' }],
      reveal: { uz: `\`Самарқанд → Samarqand\`.`, en: `\`Самарқанд → Samarqand\`.` },
    },
    {
      id: 'oqituvchi',
      prompt: { uz: `Oxirgisi: uzun so‘z!`, en: `Last one: a long word!` },
      interaction: {
        type: 'tiles',
        config: word('ўқитувчи', ['o‘', 'q', 'i', 't', 'u', 'v', 'ch', 'i'], ['k', 'sh', 'o'], {
          uz: 'o‘qituvchi',
          en: 'teacher',
        }),
      },
      reveal: {
        uz: `\`ўқитувчи → o‘qituvchi\`. Endi siz istalgan kirill matnini lotinda o‘qiy olasiz.`,
        en: `\`ўқитувчи → o‘qituvchi\` (teacher). Now you can read any Cyrillic text in Latin.`,
      },
    },
  ],
  summary: [
    { uz: '`ш → sh`, `ч → ch`, `ё → yo`, `ю → yu`, `я → ya`: bitta harf, ikki lotin harfi.', en: '`ш → sh`, `ч → ch`, `ё → yo`, `ю → yu`, `я → ya`: one letter becomes two.' },
    { uz: '`х → x`, `ҳ → h`, `қ → q`, `к → k`.', en: '`х → x`, `ҳ → h`, `қ → q`, `к → k`.' },
    { uz: '`ў → o‘`, `ғ → g‘`, `ъ → ’`.', en: '`ў → o‘`, `ғ → g‘`, `ъ → ’`.' },
    { uz: 'So‘z boshida `е → ye`, `э` esa doim `e`.', en: '`е` at the start of a word is `ye`; `э` is always `e`.' },
  ],
};
