# Educational games

Interactive, hands-on lessons where you learn by doing: every step poses a
question, lets you act on it, gives feedback, and then reveals the idea behind it.

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
npm test         # unit tests
npm run build    # type check + production build
```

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
  widgets/           interactive pieces a step can use
    balance/         the balance scale (pure model + SVG drawing + equation + puzzle widget)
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
an optional `interaction` (`choice`, `number`, or `balance`), `hints` shown
after wrong attempts, and a `reveal` shown once it's solved. See
`src/lessons/balance-the-scale.ts` for a full example, and add new lessons to
`src/lessons/index.ts`.

To add a new kind of puzzle, write a `WidgetDef` (initial state, `ready`,
`check`, and a React component) and register it in `src/widgets/registry.ts`.
