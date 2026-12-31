// The units HA's temperature sensors come in (UnitOfTemperature in
// homeassistant/const.py), to and from °C for what is defined in °C
const TO_CELSIUS: Record<string, (value: number) => number> = {
  '°F': (value) => ((value - 32) * 5) / 9,
  K: (value) => value - 273.15,
};

const FROM_CELSIUS: Record<string, (value: number) => number> = {
  '°F': (value) => (value * 9) / 5 + 32,
  K: (value) => value + 273.15,
};

export const toCelsius = (value: number, unit: string) => TO_CELSIUS[unit]?.(value) ?? value;

export const fromCelsius = (value: number, unit: string) => FROM_CELSIUS[unit]?.(value) ?? value;
