import type { Interaction, WidgetDef } from '../engine/types';
import { balanceWidget } from './balance/BalanceWidget';
import { choiceWidget } from './ChoiceWidget';
import { numberWidget } from './NumberWidget';
import { abacusWidget } from './abacus/AbacusWidget';
import { flashWidget } from './abacus/FlashWidget';
import { numberLineWidget } from './numberline/NumberLineWidget';
import { tilesWidget } from './tiles/TilesWidget';

/**
 * Maps an interaction's `type` to its widget. To add a new kind of puzzle,
 * write a WidgetDef and register it here.
 */
const widgets: Record<Interaction['type'], WidgetDef<any, any>> = {
  choice: choiceWidget,
  number: numberWidget,
  balance: balanceWidget,
  abacus: abacusWidget,
  flash: flashWidget,
  numberline: numberLineWidget,
  tiles: tilesWidget,
};

/** The config object a widget receives for an interaction. */
export function configOf(interaction: Interaction): unknown {
  return 'config' in interaction ? interaction.config : interaction;
}

export function widgetFor(interaction: Interaction): WidgetDef<any, any> {
  return widgets[interaction.type];
}
