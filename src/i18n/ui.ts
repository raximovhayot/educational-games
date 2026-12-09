/** Interface strings, in Uzbek (Latin script) and English. */
export const ui = {
  brand: { uz: 'Darslar', en: 'Lessons' },
  homeEyebrow: { uz: 'Qilib o‘rganing', en: 'Learn by doing' },
  homeTitle: { uz: 'G‘oya bilan o‘ynang, toki tushunmaguningizcha.', en: 'Play with an idea until it clicks.' },
  homeLead: {
    uz: 'Qisqa, interaktiv darslar. Har bir qadam o‘zingiz yechadigan jumboq.',
    en: 'Short, hands-on lessons. Every step is a puzzle you solve yourself.',
  },
  start: { uz: 'Boshlash', en: 'Start' },
  continue: { uz: 'Davom etish', en: 'Continue' },
  playAgain: { uz: 'Qayta o‘ynash', en: 'Play again' },
  completed: { uz: 'Tugallangan', en: 'Completed' },
  minutes: { uz: '{n} daqiqa', en: '{n} min' },
  steps: { uz: '{n} qadam', en: '{n} steps' },
  leaveLesson: { uz: 'Darsdan chiqish', en: 'Leave lesson' },
  notQuite: { uz: 'Unchalik emas', en: 'Not quite' },
  hint: { uz: 'Maslahat', en: 'Hint' },
  showMe: { uz: 'Ko‘rsating', en: 'Show me' },
  check: { uz: 'Tekshirish', en: 'Check' },
  hereIsTheIdea: { uz: 'G‘oya mana bunday', en: 'Here is the idea' },
  lessonComplete: { uz: 'Dars tugadi', en: 'Lesson complete' },
  whatYouFound: { uz: 'Siz nimalarni kashf qildingiz:', en: 'Here’s what you figured out:' },
  backToLessons: { uz: 'Darslarga qaytish', en: 'Back to lessons' },
  undo: { uz: 'Bekor qilish', en: 'Undo' },
  startOver: { uz: 'Boshidan', en: 'Start over' },
  praise1: { uz: 'Zo‘r!', en: 'Nice!' },
  praise2: { uz: 'Aynan!', en: 'Exactly!' },
  praise3: { uz: 'To‘ppa-to‘g‘ri!', en: 'That’s it!' },
  praise4: { uz: 'Barakalla!', en: 'Spot on!' },
  praise5: { uz: 'Ha!', en: 'Yes!' },

  // balance scale
  scaleTipped: {
    uz: 'Tarozi og‘ib ketdi. Endi u haqiqatni ko‘rsatmaydi. Tenglashtiring yoki bekor qiling.',
    en: 'The scale tipped. It no longer tells us anything true. Even it out, or undo.',
  },
  scaleIsolated: {
    uz: 'Quti yolg‘iz qoldi va tarozi hali ham muvozanatda.',
    en: 'A box is on its own and the scale still balances.',
  },
  scaleBalanced: {
    uz: 'Muvozanatda. Olib tashlash uchun buyumni bosing.',
    en: 'Balanced. Tap an item to take it off the scale.',
  },
  splitInto: { uz: 'Ikkala tomonni {n} guruhga bo‘lish', en: 'Split both sides into {n} groups' },
  splitTitle: {
    uz: 'Har bir tomonni {n} ta teng guruhga bo‘lib, bittasini qoldiring',
    en: 'Split each side into {n} equal groups and keep one group',
  },
  oneBoxWeighs: { uz: 'Bitta quti og‘irligi', en: 'One box weighs' },
  oneSymbolWeighs: { uz: 'Bitta {s} og‘irligi', en: 'One {s} weighs' },
  kg: { uz: 'kg', en: 'kg' },
  mustBalance: {
    uz: 'Og‘irlikni bilish uchun tarozi muvozanatda bo‘lishi kerak.',
    en: 'The scale has to be balanced for it to tell you the weight.',
  },
  boxAloneFirst: {
    uz: 'Avval bitta qutini bir tomonda yolg‘iz qoldiring.',
    en: 'Get a single box alone on one side first.',
  },
  lookOtherSide: {
    uz: 'Narigi tomonga qarang: quti {n} ta kubik bilan muvozanatda, har bir kubik 1 kg.',
    en: 'Look at the other side: the box balances {n} blocks, and each block is 1 kg.',
  },
  removeItem: { uz: '{side} tomondan {name} olib tashlash', en: 'Remove a {name} from the {side} side' },
  left: { uz: 'chap', en: 'left' },
  right: { uz: 'o‘ng', en: 'right' },
  mysteryBox: { uz: 'sirli qutini', en: 'mystery box' },
  block: { uz: '1 kg kubikni', en: '1 kg block' },

  // abacus
  abacusValue: { uz: 'Cho‘tdagi son', en: 'The frame shows' },
  abacusRod: { uz: '{place} ustuni', en: '{place} rod' },
  ones: { uz: 'Birlar', en: 'Ones' },
  tens: { uz: 'O‘nlar', en: 'Tens' },
  hundreds: { uz: 'Yuzlar', en: 'Hundreds' },
  abacusClear: { uz: 'Tozalash', en: 'Clear' },
  abacusMakeTarget: { uz: 'Maqsad: {n}', en: 'Goal: {n}' },
  abacusWrong: { uz: 'Cho‘tda hozir {n} turibdi.', en: 'The frame shows {n} right now.' },
  heavenBead: { uz: 'beshlik munchoq', en: 'five bead' },
  earthBead: { uz: 'birlik munchoq', en: 'one bead' },

  // flash
  flashPlay: { uz: 'Sonlarni ko‘rsatish', en: 'Flash the numbers' },
  flashAgain: { uz: 'Yana ko‘rsatish', en: 'Flash again' },
  flashReady: { uz: 'Tayyormisiz? Sonlar birin-ketin chiqadi.', en: 'Ready? The numbers appear one by one.' },
  flashSum: { uz: 'Yig‘indi', en: 'The total is' },

  // number line
  nlParts: { uz: 'Har bir birlikni {n} qismga bo‘lish', en: 'Split each whole into {n} parts' },
  nlPartsLabel: { uz: 'Qismlar', en: 'Parts' },
  nlFewer: { uz: 'Kamroq qism', en: 'Fewer parts' },
  nlMore: { uz: 'Ko‘proq qism', en: 'More parts' },
  nlMarker: { uz: 'Maqsad', en: 'Goal' },
  nlDrag: { uz: 'Belgini sudrang yoki chiziqni bosing', en: 'Drag the marker or tap the line' },
  nlAt: { uz: 'Belgi {v} da turibdi.', en: 'The marker is at {v}.' },
  nlNoTick: {
    uz: 'Bu nuqtaga tushish uchun birlikni boshqacha bo‘lib ko‘ring.',
    en: 'Try splitting the wholes a different way so a tick lands there.',
  },

  // tiles
  tilesClear: { uz: 'Tozalash', en: 'Clear' },
  tilesTapToRemove: { uz: 'Olib tashlash uchun harfni bosing', en: 'Tap a letter to take it back' },
  tilesWrongLen: {
    uz: 'Harflar soni to‘g‘ri emas: kirill yozuvidagi har bir tovushni tekshiring.',
    en: 'The letter count is off: check each sound in the Cyrillic word.',
  },
} satisfies Record<string, { uz: string; en: string }>;

export type UiKey = keyof typeof ui;
