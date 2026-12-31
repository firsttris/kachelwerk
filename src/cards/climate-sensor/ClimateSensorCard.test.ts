// @vitest-environment happy-dom
import { cleanup, render } from '@testing-library/preact';
import { h } from 'preact';
import { afterEach, describe, expect, it } from 'vitest';
import { EffectsProvider } from '../../contexts/EffectsContext';
import { HassContext } from '../../ha/context';
import type { Hass, HassEntity } from '../../ha/types';
import { ClimateSensorCard } from './ClimateSensorCard';

const entity = (entity_id: string, state: string, attributes: Record<string, unknown> = {}): HassEntity => ({
  entity_id,
  state,
  attributes,
  last_changed: '',
  last_updated: '',
});

// A temperature sensor beside a humidity sensor at 50 %, in a HA with the given unit system
const show = (system: string, state: string, unit_of_measurement?: string) => {
  const hass: Hass = {
    states: { 'sensor.t': entity('sensor.t', state, { unit_of_measurement }), 'sensor.h': entity('sensor.h', '50') },
    callService: async () => {},
    config: { unit_system: { temperature: system } },
  };
  const config = { type: 'custom:kachelwerk-climate-sensor', entity: 'sensor.t', humidity_entity: 'sensor.h' };
  const card = h(ClimateSensorCard, { hass, config });
  return render(
    h(HassContext.Provider, {
      value: { hass, host: document.body },
      children: h(EffectsProvider, { level: 'subtle', children: card }),
    }),
  );
};

// What the tile says and the glow behind the temperature
const read = ({ container, getByRole }: ReturnType<typeof show>) => ({
  text: container.textContent,
  label: getByRole('img', { name: /^Temperature|^Temperatur/ }).getAttribute('aria-label'),
  glow: getByRole('img', { name: /^Temperature|^Temperatur/ }).getAttribute('style'),
});

afterEach(cleanup);

describe('ClimateSensorCard', () => {
  it('shows a °F sensor in °F, with the dew point and the colour of the same °C', () => {
    const celsius = read(show('°C', '20', '°C'));
    expect(celsius.text).toContain('9.3 °C');
    cleanup();
    // 68 °F is 20 °C; the sensor's unit counts, not the unit system
    const fahrenheit = read(show('°C', '68', '°F'));
    expect(fahrenheit.label).toMatch(/ 68\.0 °F$/);
    expect(fahrenheit.text).toContain('48.7 °F');
    expect(fahrenheit.text).not.toContain('°C');
    expect(celsius.glow).toContain('rgba(52,');
    expect(fahrenheit.glow).toBe(celsius.glow);
  });

  it('takes the unit system where the sensor names no unit', () => {
    expect(read(show('°F', '68')).label).toMatch(/ 68\.0 °F$/);
  });
});
