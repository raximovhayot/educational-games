import type { Interaction, WidgetDef } from '../engine/types';
import { balanceWidget } from './balance/BalanceWidget';
import { choiceWidget } from './ChoiceWidget';
import { numberWidget } from './NumberWidget';

/**
 * Maps an interaction's `type` to its widget. To add a new kind of puzzle,
 * write a WidgetDef and register it here.
 */
const widgets: Record<Interaction['type'], WidgetDef<any, any>> = {
  choice: choiceWidget,
  number: numberWidget,
  balance: balanceWidget,
};

/** The config object a widget receives for an interaction. */
export function configOf(interaction: Interaction): unknown {
  return interaction.type === 'balance' ? interaction.config : interaction;
}

export function widgetFor(interaction: Interaction): WidgetDef<any, any> {
  return widgets[interaction.type];
}
