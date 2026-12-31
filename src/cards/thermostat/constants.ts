// Constants for the ThermostatControl component
export const RADIUS = 110;
export const MAX_ANGLE = 270;
export const ROTATE_ANGLE = 225; // Gap at bottom
export const CENTER_X = 130;
export const CENTER_Y = 130;
export const MIN_TEMP = 5;
export const MAX_TEMP = 30;
export const STEP = 0.5;
// The range the dial offers, and the setting for "off"
export interface TemperatureRange {
  min: number;
  max: number;
  off: number;
  // HA's target_temp_step; MUI's thermostats step by 0.5
  step?: number;
}

export const stepOf = (range: TemperatureRange) => range.step ?? STEP;

export const DEFAULT_RANGE: TemperatureRange = { min: MIN_TEMP, max: MAX_TEMP, off: 4.5 };

// The same in °F, HA's other unit: 5–30 °C is 41–86 °F, and 4.5 °C is 40 °F
// in the whole degrees HA rounds to, hence also the step of 1.
export const FAHRENHEIT_RANGE: TemperatureRange = { min: 41, max: 86, off: 40, step: 1 };

export const defaultRangeOf = (unit: string) => (unit === '°F' ? FAHRENHEIT_RANGE : DEFAULT_RANGE);

// As the WebUI's thermostat control (webui.js, iseThermostat): the device's
// TEMPERATURE_MINIMUM/MAXIMUM (MASTER), within 5-30 °C; "off" is 4.5 °C
// (offTemp) when the minimum allows it, else the minimum.
export const temperatureRange = (master?: Record<string, unknown>): TemperatureRange => {
  const confMin = Number(master?.TEMPERATURE_MINIMUM);
  const confMax = Number(master?.TEMPERATURE_MAXIMUM);
  if (!Number.isFinite(confMin) || !Number.isFinite(confMax) || confMin >= confMax) return DEFAULT_RANGE;
  return {
    min: confMin < MIN_TEMP ? MIN_TEMP : confMin,
    max: confMax > MAX_TEMP ? MAX_TEMP : confMax,
    off: confMin < MIN_TEMP ? 4.5 : confMin,
  };
};
