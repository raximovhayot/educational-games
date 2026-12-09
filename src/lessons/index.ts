import type { Lesson } from '../engine/types';
import { balanceTheScale } from './balance-the-scale';
import { mentalArithmetic } from './mental-arithmetic';
import { fractionsNumberLine } from './fractions-number-line';
import { alifbo } from './alifbo';

/** Every lesson in the app, in the order they appear on the home screen. */
export const lessons: Lesson[] = [mentalArithmetic, fractionsNumberLine, balanceTheScale, alifbo];
