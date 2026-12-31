import { describe, expect, it } from 'vitest';
import type { HassEntity } from '../../ha/types';
import { boostCall, powerOffCall, rangeOf, toggleModeCall, viewOfClimate } from './climateModel';
import { heatOf, OFF_COLOR } from './heat';

const climate = (state: string, attributes: Record<string, unknown> = {}): HassEntity => ({
  entity_id: 'climate.bad',
  state,
  attributes,
  last_changed: '',
  last_updated: '',
});

// As homematicip_local reports a radiator thermostat
const hmip = {
  hvac_modes: ['auto', 'heat', 'off'],
  preset_modes: ['boost', 'none', 'week_program_1'],
  preset_mode: 'none',
  min_temp: 4.5,
  max_temp: 30.5,
  target_temp_step: 0.5,
  current_temperature: 20.3,
  temperature: 21,
  current_humidity: 54,
  hvac_action: 'heating',
};

describe('rangeOf', () => {
  it('keeps the dial within 5–30 °C and turns off at the minimum', () => {
    expect(rangeOf(climate('auto', hmip))).toEqual({ min: 5, max: 30, off: 4.5, step: 0.5 });
    expect(rangeOf(climate('heat', { min_temp: 7, max_temp: 25 }))).toEqual({ min: 7, max: 25, off: 7, step: undefined });
  });
});

// A °F system: HA converts min_temp, max_temp and the temperatures to it and
// rounds to whole degrees (climate/entity.py), 7–35 °C is 45–95 °F
describe('°F', () => {
  const nest = { hvac_modes: ['heat', 'off'], min_temp: 45, max_temp: 95, current_temperature: 68, temperature: 70 };

  it('keeps the dial within MUI\'s limits in °F and steps by 1', () => {
    expect(rangeOf(climate('heat', nest), '°F')).toEqual({ min: 45, max: 86, off: 45, step: 1 });
    // The HmIP limits 4.5–30.5 °C, as HA reports them in °F
    expect(rangeOf(climate('auto', { min_temp: 40, max_temp: 87, target_temp_step: 0.5 }), '°F')).toEqual({ min: 41, max: 86, off: 40, step: 0.5 });
  });

  it('has its defaults in °F without the limits', () => {
    expect(rangeOf(undefined, '°F')).toEqual({ min: 41, max: 86, off: 40, step: 1 });
    expect(powerOffCall(climate('heat', { hvac_modes: ['heat'] }), '°F').data).toEqual({ temperature: 40 });
  });

  it('takes the unit into the view', () => {
    expect(viewOfClimate(climate('heat', nest), '°F')).toMatchObject({ unit: '°F', target: 70, range: { max: 86 } });
    expect(viewOfClimate(climate('heat', nest)).unit).toBe('°C');
  });

  it('greys the off temperature below 41 °F as below 5 °C', () => {
    const view = viewOfClimate(climate('heat', { ...nest, temperature: 40, hvac_action: 'idle' }), '°F');
    expect(heatOf(view, view.target).color).toBe(OFF_COLOR);
  });
});

describe('viewOfClimate', () => {
  it('reads target, actual, humidity and what the thermostat does', () => {
    const view = viewOfClimate(climate('auto', hmip));
    expect(view).toMatchObject({ target: 21, current: 20.3, humidity: 54, manual: false, heating: true });
    expect(view).toMatchObject({ canToggleMode: true, canBoost: true, boost: false, canComfort: false });
  });

  it('takes heat as manual, the preset boost as boost', () => {
    expect(viewOfClimate(climate('heat', hmip)).manual).toBe(true);
    expect(viewOfClimate(climate('auto', { ...hmip, preset_mode: 'boost' })).boost).toBe(true);
  });

  it('knows nothing of heating when HA has no hvac_action', () => {
    expect(viewOfClimate(climate('heat', { temperature: 20 })).heating).toBeNull();
  });
});

describe('service calls', () => {
  it('switches off by the off mode, else at the lowest temperature', () => {
    expect(powerOffCall(climate('auto', hmip))).toEqual({ service: 'set_hvac_mode', data: { hvac_mode: 'off' } });
    expect(powerOffCall(climate('heat', { hvac_modes: ['heat'], min_temp: 7, max_temp: 25 }))).toEqual({
      service: 'set_temperature',
      data: { temperature: 7 },
    });
  });

  it('toggles between auto and heat', () => {
    expect(toggleModeCall(viewOfClimate(climate('auto', hmip))).data).toEqual({ hvac_mode: 'heat' });
    expect(toggleModeCall(viewOfClimate(climate('heat', hmip))).data).toEqual({ hvac_mode: 'auto' });
  });

  it('starts boost and ends it in none', () => {
    const entity = climate('auto', hmip);
    expect(boostCall(entity, viewOfClimate(entity)).data).toEqual({ preset_mode: 'boost' });
    const boosting = climate('auto', { ...hmip, preset_mode: 'boost' });
    expect(boostCall(boosting, viewOfClimate(boosting)).data).toEqual({ preset_mode: 'none' });
  });
});
