// @vitest-environment happy-dom
import { cleanup, render } from '@testing-library/preact';
import { h } from 'preact';
import { afterEach, describe, expect, it } from 'vitest';
import { HassContext } from '../../ha/context';
import type { Hass, HassEntity } from '../../ha/types';
import { SensorCard } from './SensorCard';

const entity = (entity_id: string, state: string, attributes: Record<string, unknown> = {}): HassEntity => ({
  entity_id,
  state,
  attributes,
  last_changed: '',
  last_updated: '',
});

const show = (system: string, unit_of_measurement?: string) => {
  const hass: Hass = {
    states: { 'sensor.co2': entity('sensor.co2', '600'), 'sensor.t': entity('sensor.t', '20', { unit_of_measurement }) },
    callService: async () => {},
    config: { unit_system: { temperature: system } },
  };
  const config = { type: 'custom:kachelwerk-sensor', entity: 'sensor.co2', temperature_entity: 'sensor.t' };
  return render(
    h(HassContext.Provider, { value: { hass, host: document.body }, children: h(SensorCard, { hass, config }) }),
  ).container.textContent;
};

afterEach(cleanup);

describe('SensorCard', () => {
  it('shows the extra temperature in the sensor’s unit, else in the unit system’s', () => {
    expect(show('°C', '°C')).toContain('20.0 °C');
    cleanup();
    expect(show('°C', '°F')).toContain('20.0 °F');
    cleanup();
    expect(show('°F')).toContain('20.0 °F');
  });
});
