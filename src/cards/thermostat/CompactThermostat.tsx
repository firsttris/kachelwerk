import AppWindowIcon from '~icons/lucide/app-window';
import FlameIcon from '~icons/lucide/flame';
import PowerIcon from '~icons/lucide/power';
import TargetIcon from '~icons/lucide/target';
import { Tile, type TileStatus } from '../../components/Tile';
import { m } from '../../i18n/messages';
import { formatTemperature } from '../../lib/format';
import { cn } from '../../lib/utils';
import type { ClimateView } from './climateModel';
import { heatOf } from './heat';

interface CompactThermostatProps {
  name: string;
  view: ClimateView;
  windowOpen: boolean;
  valve?: number;
  status?: TileStatus;
  onOpen: () => void;
}

const pillOf = (view: ClimateView, windowOpen: boolean, demand: boolean) => {
  if (windowOpen)
    return { icon: <AppWindowIcon />, text: m.WINDOW_OPEN(), className: 'bg-blue-500/15 text-blue-700 dark:text-blue-300' };
  if (view.off) return { icon: <PowerIcon />, text: m.OFF(), className: 'bg-muted text-muted-foreground' };
  return demand
    ? { icon: <FlameIcon />, text: m.HEATING(), className: 'bg-orange-500/15 text-orange-700 dark:text-orange-300' }
    : { icon: <TargetIcon />, text: m.IDLE(), className: 'bg-muted text-muted-foreground' };
};

// The room at a glance, for many thermostats on one page: the actual
// temperature large, the target in a pill that says whether it heats. A tap
// opens the dial.
export const CompactThermostat = ({ name, view, windowOpen, valve, status, onOpen }: CompactThermostatProps) => {
  const { demand } = heatOf(view, view.target, valve);
  const pill = pillOf(view, windowOpen, demand);
  const current = `${formatTemperature(view.current)}°`;
  const target = view.off ? m.OFF() : `${formatTemperature(view.target)}°`;
  return (
    <Tile status={status}>
      <button
        type="button"
        onClick={onOpen}
        aria-haspopup="dialog"
        aria-label={`${name}: ${m.ACTUAL()} ${current}, ${m.TARGET_TEMPERATURE()} ${target}, ${pill.text}`}
        className="press flex w-full flex-col gap-1.5 p-3.5 text-left"
      >
        <span className="w-full truncate text-sm leading-snug font-medium" title={name}>
          {name}
        </span>
        <span className="flex w-full items-center justify-between gap-2">
          <span className="text-[22px] leading-none font-semibold tracking-[-0.03em] tabular-nums">{current}</span>
          <span
            title={pill.text}
            className={cn(
              'flex shrink-0 items-center gap-1 rounded-full px-2 py-1 text-xs leading-none font-medium tabular-nums transition-colors [&_svg]:size-3.5',
              pill.className,
            )}
          >
            {pill.icon}
            {target}
          </span>
        </span>
      </button>
    </Tile>
  );
};
