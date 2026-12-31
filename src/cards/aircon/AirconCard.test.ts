// @vitest-environment happy-dom
import { cleanup, render } from '@testing-library/preact';
import { h } from 'preact';
import { afterEach, describe, expect, it } from 'vitest';
import { HassContext } from '../../ha/context';
import type { Hass } from '../../ha/types';
import { AirconCard } from './AirconCard';

const show = (unit: string, attributes: Record<string, unknown>) => {
  const entity = { entity_id: 'climate.klima', state: 'heat_cool', attributes, last_changed: '', last_updated: '' };
  const hass: Hass = { states: { 'climate.klima': entity }, callService: async () => {}, config: { unit_system: { temperature: unit } } };
  return render(
    h(HassContext.Provider, {
      value: { hass, host: document.body },
      children: h(AirconCard, { hass, config: { type: 'custom:kachelwerk-aircon', entity: 'climate.klima' } }),
    }),
  );
};

afterEach(cleanup);

describe('AirconCard', () => {
  it.each(['°C', '°F'])('labels one target and a range in %s', (unit) => {
    const single = show(unit, { temperature: 72, supported_features: 1 });
    expect(single.container.querySelector('output')?.textContent).toBe(`72.0${unit}`);
    cleanup();
    const range = show(unit, { target_temp_low: 68, target_temp_high: 75, supported_features: 2 });
    expect(range.getByRole('button', { name: `Heat to 68.0 ${unit}` })).toBeTruthy();
  });
});
