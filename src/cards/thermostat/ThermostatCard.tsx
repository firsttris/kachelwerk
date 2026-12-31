import { useState } from 'preact/hooks';
import { Dialog } from '../../components/Dialog';
import { useCallService, useMoreInfo } from '../../ha/context';
import type { CardProps } from '../../ha/defineCard';
import { type BaseConfig, isUnavailable, nameOf } from '../../ha/types';
import {
  boostCall,
  powerOffCall,
  presetCall,
  type ServiceCall,
  temperatureCall,
  toggleModeCall,
  viewOfClimate,
} from './climateModel';
import { CompactThermostat } from './CompactThermostat';
import { Thermostat } from './Thermostat';

export interface ThermostatConfig extends BaseConfig {
  // A window contact: the badge and icon show "window open" while it is on
  window_entity?: string;
  // The valve opening in percent (a radiator thermostat's level sensor)
  valve_entity?: string;
  // A humidity sensor, where the climate entity has no current_humidity
  humidity_entity?: string;
  // compact: a small tile, a tap opens the dial in a dialog
  layout?: 'dial' | 'compact';
}

// The HA side of MUI's thermostat tile: a climate entity in, climate
// services out
export const ThermostatCard = ({ hass, config }: CardProps<ThermostatConfig>) => {
  const entity = hass.states[config.entity];
  const call = useCallService();
  const moreInfo = useMoreInfo();
  const [open, setOpen] = useState(false);
  // The entity's temperatures are in HA's unit system
  const unit = hass.config?.unit_system?.temperature ?? '°C';
  const view = viewOfClimate(entity, unit);
  const run = ({ service, data }: ServiceCall) => call('climate', service, { entity_id: config.entity, ...data });

  const window = config.window_entity ? hass.states[config.window_entity] : undefined;
  const valveState = config.valve_entity ? Number(hass.states[config.valve_entity]?.state) : Number.NaN;
  const humidityState = config.humidity_entity ? Number(hass.states[config.humidity_entity]?.state) : Number.NaN;

  const compact = config.layout === 'compact';
  const close = () => setOpen(false);
  // What both layouts show
  const shown = {
    name: nameOf(config, entity),
    view: { ...view, humidity: view.humidity ?? (Number.isFinite(humidityState) ? Math.round(humidityState) : undefined) },
    windowOpen: window?.state === 'on' || window?.state === 'open',
    valve: Number.isFinite(valveState) ? Math.round(valveState) : undefined,
    status: { UNREACH: isUnavailable(entity) },
  };

  const dial = (
    <Thermostat
      {...shown}
      onTemperature={(temp) => run(temperatureCall(temp))}
      onPowerOff={() => run(powerOffCall(entity, unit))}
      onToggleMode={() => run(toggleModeCall(view))}
      onToggleBoost={() => run(boostCall(entity, view))}
      onComfort={() => run(presetCall('comfort'))}
      onEco={() => run(presetCall('eco'))}
      onName={() => {
        // HA's dialog would open below this one
        close();
        moreInfo(config.entity);
      }}
      onClose={compact ? close : undefined}
    />
  );

  if (!compact) return dial;
  return (
    <>
      <CompactThermostat {...shown} onOpen={() => setOpen(true)} />
      {open && (
        <Dialog label={shown.name} onClose={close}>
          {dial}
        </Dialog>
      )}
    </>
  );
};

export const thermostatEntities = (config: ThermostatConfig) =>
  [config.entity, config.window_entity, config.valve_entity, config.humidity_entity].filter(
    (id): id is string => !!id,
  );

export const thermostatSchema = [
  { name: 'entity', required: true, selector: { entity: { domain: 'climate' } } },
  { name: 'name', selector: { text: {} } },
  { name: 'layout', selector: { select: { mode: 'dropdown', options: ['dial', 'compact'] } } },
  { name: 'window_entity', selector: { entity: { domain: 'binary_sensor' } } },
  { name: 'valve_entity', selector: { entity: { domain: ['sensor', 'number'] } } },
  { name: 'humidity_entity', selector: { entity: { domain: 'sensor', device_class: 'humidity' } } },
  { name: 'effects', selector: { select: { mode: 'dropdown', options: ['off', 'subtle', 'strong'] } } },
];
