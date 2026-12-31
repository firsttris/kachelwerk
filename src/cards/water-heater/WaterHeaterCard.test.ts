// @vitest-environment happy-dom
import { cleanup, render } from '@testing-library/preact';
import { h } from 'preact';
import { afterEach, describe, expect, it } from 'vitest';
import { HassContext } from '../../ha/context';
import type { Hass } from '../../ha/types';
import { WaterHeaterCard } from './WaterHeaterCard';

// Without temperature_unit, as older HA versions report a water heater
const show = (unit: string) => {
  const attributes = { temperature: 120, current_temperature: 100, supported_features: 1 };
  const entity = { entity_id: 'water_heater.boiler', state: 'eco', attributes, last_changed: '', last_updated: '' };
  const hass: Hass = { states: { 'water_heater.boiler': entity }, callService: async () => {}, config: { unit_system: { temperature: unit } } };
  return render(
    h(HassContext.Provider, {
      value: { hass, host: document.body },
      children: h(WaterHeaterCard, { hass, config: { type: 'custom:kachelwerk-water-heater', entity: 'water_heater.boiler' } }),
    }),
  );
};

afterEach(cleanup);

describe('WaterHeaterCard', () => {
  it.each(['°C', '°F'])('takes %s from the unit system without temperature_unit', (unit) => {
    const { container, getByRole } = show(unit);
    expect(container.querySelector('output')?.textContent).toBe(`120${unit}`);
    expect(getByRole('meter').getAttribute('aria-valuetext')).toBe(`100 ${unit}`);
  });
});
