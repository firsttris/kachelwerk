import { describe, expect, it } from 'vitest';
import { BOOST_COLOR, HEATING_COLOR, heatOf, IDLE_COLOR, OFF_COLOR } from './heat';

const view = { off: false, heating: null, boost: false, current: 20, unit: '°C' };

describe('heatOf', () => {
  it('takes what HA says over the guess', () => {
    expect(heatOf({ ...view, heating: false }, 22)).toEqual({ demand: false, color: IDLE_COLOR });
    expect(heatOf({ ...view, heating: true }, 18)).toEqual({ demand: true, color: HEATING_COLOR });
  });
  it('guesses from the target and the valve where HA says nothing', () => {
    expect(heatOf(view, 22).demand).toBe(true);
    expect(heatOf(view, 19).demand).toBe(false);
    expect(heatOf(view, 19, 12).demand).toBe(true);
  });
  it('is grey when off and has its own color while boosting', () => {
    expect(heatOf({ ...view, off: true }, 22)).toEqual({ demand: false, color: OFF_COLOR });
    expect(heatOf({ ...view, boost: true }, 19)).toEqual({ demand: true, color: BOOST_COLOR });
  });
});
