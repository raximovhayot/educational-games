import type { ComponentType } from 'react';
import type { ScaleState } from '../widgets/balance/model';

/**
 * A lesson is plain data: a list of steps. Each step follows the same loop:
 *
 *   question  ->  act  ->  feedback  ->  reveal
 *
 * - question: `prompt` (and an optional `figure`) poses a problem.
 * - act:      the learner works with an `interaction` (puzzle, choice, input).
 * - feedback: the interaction's `check` says right or wrong, with a nudge.
 * - reveal:   once correct, `reveal` explains the idea behind the answer.
 *
 * Steps with no interaction are short "read and continue" moments.
 */
export interface Lesson {
  id: string;
  title: string;
  subtitle: string;
  /** Subject tag shown on the lesson card, such as "Algebra". */
  topic?: string;
  /** Rough length shown on the lesson card. */
  minutes: number;
  steps: Step[];
  /** Shown on the final screen. */
  summary: string[];
}

export interface Step {
  id: string;
  /** Small label above the prompt, such as "Warm up" or "Challenge". */
  eyebrow?: string;
  prompt: RichText;
  figure?: Figure;
  interaction?: Interaction;
  /** Shown after a correct answer (or after a read-only step's prompt). */
  reveal?: RichText;
  /** Shown one at a time after each wrong attempt. */
  hints?: string[];
}

/**
 * Lesson text. Strings support a tiny markup: `**bold**` and `` `math` ``.
 * Paragraphs are separated with a blank line.
 */
export type RichText = string;

export interface Figure {
  type: 'scale';
  scale: ScaleState;
  x: number;
  boxLabel?: string;
  showEquation?: boolean;
  /** Draw the beam level until the step is solved, as if someone is holding it. */
  holdLevel?: boolean;
}

export type Interaction =
  | { type: 'choice'; options: ChoiceOption[]; answer: string }
  | { type: 'number'; answer: number; label?: string; unit?: string }
  | { type: 'balance'; config: BalanceConfig };

export interface ChoiceOption {
  id: string;
  label: string;
  /** Feedback when this (wrong) option is picked. */
  feedback?: string;
}

export interface BalanceConfig {
  start: ScaleState;
  /** The hidden weight of one mystery box. */
  x: number;
  /** Text on each box: "?" early in the lesson, "x" after notation is introduced. */
  boxLabel?: string;
  /** Show the equation for the current scale under it, updating live. */
  showEquation?: boolean;
  /** Offer "split both sides into n groups" buttons for these n. */
  divideBy?: number[];
}

export interface CheckResult {
  correct: boolean;
  message?: string;
}

/** What every interaction widget implements. */
export interface WidgetProps<C, S> {
  config: C;
  state: S;
  setState: (next: S) => void;
  /** True once the step is solved; the widget should stop taking input. */
  locked: boolean;
  /** True right after a wrong check, until the learner changes their answer. */
  wrong?: boolean;
}

export interface WidgetDef<C, S> {
  initial: (config: C) => S;
  /** Whether the Check button should be enabled. */
  ready: (config: C, state: S) => boolean;
  check: (config: C, state: S) => CheckResult;
  Component: ComponentType<WidgetProps<C, S>>;
}
