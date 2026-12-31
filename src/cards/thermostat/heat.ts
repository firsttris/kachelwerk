import type { ClimateView } from './climateModel';
import { defaultRangeOf } from './constants';

export const BOOST_COLOR = '#FF7043';
// The color says what the thermostat does: orange while it heats, a cool
// blue while it holds the temperature, grey when it is off
export const HEATING_COLOR = '#FB923C';
export const IDLE_COLOR = '#38BDF8';
export const OFF_COLOR = '#A1A1AA';

// Heating: what HA says, else as MUI guesses it (boost, the target above the
// room, a radiator's valve open). The target is the dial's own while it is
// turned, before HA has it.
export const heatOf = (
  { off, heating, boost, current, unit }: Pick<ClimateView, 'off' | 'heating' | 'boost' | 'current' | 'unit'>,
  target: number,
  valve?: number,
) => {
  const demand = !off && (heating ?? (boost || target > current || (valve ?? 0) > 0));
  const color = boost ? BOOST_COLOR : off || target < defaultRangeOf(unit).min ? OFF_COLOR : demand ? HEATING_COLOR : IDLE_COLOR;
  return { demand, color };
};
