// The parts of Home Assistant's frontend objects the cards use. HA hands
// every card a new `hass` object on each state change anywhere in the house.

export interface HassEntity {
  entity_id: string;
  state: string;
  attributes: Record<string, unknown> & {
    friendly_name?: string;
    supported_features?: number;
    device_class?: string;
    unit_of_measurement?: string;
  };
  last_changed: string;
  last_updated: string;
}

export interface Hass {
  states: Record<string, HassEntity | undefined>;
  callService: (domain: string, service: string, data?: Record<string, unknown>) => Promise<unknown>;
  language?: string;
  locale?: { language?: string };
  themes?: { darkMode?: boolean };
  // HA's unit system (°C or °F)
  config?: { unit_system?: { temperature?: string } };
  // Forecast card: HA's websocket, for weather/subscribe_forecast
  connection?: HassConnection;
}

// What every card's YAML has
export interface BaseConfig {
  type: string;
  entity: string;
  name?: string;
  // Glow and motion: off, subtle (default) or strong, as MUI's effects menu
  effects?: 'off' | 'subtle' | 'strong';
}

// Unavailable entity: the device is unreachable (or its integration is down)
export const isUnavailable = (entity: HassEntity | undefined) =>
  !entity || entity.state === 'unavailable' || entity.state === 'unknown';

// The unit HA's climate and water_heater temperatures are in: its unit system
export const temperatureUnitOf = (hass: Hass) => hass.config?.unit_system?.temperature ?? '°C';

export const nameOf = (config: BaseConfig, entity: HassEntity | undefined) =>
  config.name ?? entity?.attributes.friendly_name ?? config.entity;

export const supports = (entity: HassEntity | undefined, feature: number) =>
  ((entity?.attributes.supported_features ?? 0) & feature) !== 0;

export const numberAttr = (entity: HassEntity | undefined, key: string): number | null => {
  const value = entity?.attributes[key];
  return typeof value === 'number' && Number.isFinite(value) ? value : null;
};

// A sensor's state as a number, undefined while it has none
export const numberState = (entity: HassEntity | undefined): number | undefined => {
  if (!entity) return undefined;
  const value = Number(entity.state);
  return entity.state !== '' && Number.isFinite(value) ? value : undefined;
};

// Forecast card: the part of home-assistant-js-websocket's Connection that
// hass.connection is. subscribeMessage sends a subscription and resolves to
// the function that ends it.
export interface HassConnection {
  subscribeMessage: <T>(
    callback: (message: T) => void,
    message: Record<string, unknown>,
  ) => Promise<() => Promise<unknown> | void>;
}
