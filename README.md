# Educational games

Interactive, hands-on lessons where you learn by doing: every step poses a
question, lets you act on it, gives feedback, and then reveals the idea behind it.

The app is in **Uzbek (Latin script) by default, with English** a tap away.
Lessons so far:

- **Mental arifmetika**: a bead frame (abacus), friends of 5 and 10, flash sums
- **Kasrlar sonlar oʻqida**: fractions as places on a number line
- **Tarozini muvozanatlang**: linear equations on a balance scale
- **Alifbo**: rewriting Uzbek from Cyrillic to Latin with letter tiles

Why these: see [docs/research/uzbek-edtech.md](docs/research/uzbek-edtech.md).

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
npm test         # unit tests
npm run build    # type check + production build
```

`npm run build` writes a static site to `dist/` with relative paths, so it can be
served from any static host or sub-folder (GitHub Pages, Netlify, Cloudflare
Pages, S3, nginx) with no server code.

## How it's organized

```
src/
  engine/            the lesson engine
    types.ts         Lesson / Step / Interaction data types and the widget contract
    LessonPlayer.tsx plays a lesson: question → act → feedback → reveal
    Rich.tsx         tiny markup for lesson text (**bold**, `math`)
    progress.ts      remembers your place in each lesson
    motion.ts        a tiny spring (useSpring) for physical motion
    Burst.tsx        CSS confetti for correct answers and the finish screen
    icons.tsx        inline SVG icons and illustrations
  i18n/              Uzbek / English: language switch and interface strings
  widgets/           interactive pieces a step can use
    balance/         the balance scale (pure model + SVG drawing + equation + puzzle widget)
    abacus/          the bead frame and the flash-sum (mental arithmetic) widget
    numberline/      the number line with a draggable marker and adjustable parts
    tiles/           build a word from letter tiles (Cyrillic to Latin)
    ChoiceWidget.tsx multiple choice
    NumberWidget.tsx type a number
    registry.ts      maps an interaction type to its widget
  lessons/           lessons are plain data
    balance-the-scale.ts
  styles/
    tokens.css       colors, fonts, radii, motion curves: swap this to restyle everything
    app.css          components; every animation respects prefers-reduced-motion
```

## Writing a lesson

A lesson is a list of steps. Each step has a `prompt`, an optional `figure`,
an optional `interaction` (`choice`, `number`, `balance`, `abacus`, `flash`,
`numberline` or `tiles`), `hints` shown
after wrong attempts, and a `reveal` shown once it's solved. See
`src/lessons/balance-the-scale.ts` for a full example, and add new lessons to
`src/lessons/index.ts`.

Every piece of lesson text is either a plain string (when it reads the same in
both languages, such as `2x + 1 = 9`) or `{ uz: '…', en: '…' }`. Interface
strings live in `src/i18n/ui.ts`. Write Uzbek with the ‘ mark for oʻ and gʻ
(U+2018, which the app's fonts draw well) and ’ for the stop mark.

To add a new kind of puzzle, write a `WidgetDef` (initial state, `ready`,
`check`, and a React component) and register it in `src/widgets/registry.ts`.
