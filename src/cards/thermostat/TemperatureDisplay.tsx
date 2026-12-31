import type { ComponentChildren } from 'preact';
import { useEffect, useRef, useState } from 'preact/hooks';
import AppWindowIcon from '~icons/lucide/app-window';
import DropletIcon from '~icons/lucide/droplet';
import ThermometerIcon from '~icons/lucide/thermometer';
import { useEffects } from '../../contexts/EffectsContext';
import { m } from '../../i18n/messages';
import { cn } from '../../lib/utils';
import { formatTemperature } from '../../lib/format';

interface TemperatureDisplayProps {
  localTarget: number;
  currentTemperature: number;
  unit: string;
  humidity?: number;
  windowOpen: boolean;
  color: string;
}

// Counts changes of a value, to restart an animation on each one
const useChangeCount = (value: number) => {
  const [count, setCount] = useState(0);
  const previous = useRef(value);
  useEffect(() => {
    if (previous.current !== value) {
      previous.current = value;
      setCount((c) => c + 1);
    }
  }, [value]);
  return count;
};

const Reading = ({ icon, label, value }: { icon: ComponentChildren; label: string; value: string }) => (
  <div
    title={label}
    className="flex items-center justify-center gap-[2px] whitespace-nowrap [&_svg]:size-[clamp(11px,6cqw,14px)] [&_svg]:shrink-0 [&_svg]:text-muted-foreground"
  >
    {icon}
    <span className="sr-only">{label}</span>
    <span className="text-[clamp(12px,6.4cqw,14px)] font-medium tabular-nums">{value}</span>
  </div>
);

export const TemperatureDisplay = ({
  localTarget,
  currentTemperature,
  unit,
  humidity,
  windowOpen,
  color,
}: TemperatureDisplayProps) => {
  const effects = useEffects();
  const changes = useChangeCount(localTarget);
  const hasHumidity = humidity !== undefined && humidity > 0;
  return (
    // Sized by the dial (cqw: % of its width), so it stays inside the arc on a narrow card
    <div className="pointer-events-none absolute inset-x-[15%] top-[17%] flex flex-col items-center">
      {/* Only while a window is open; the space stays, so nothing jumps */}
      {windowOpen ? (
        <AppWindowIcon
          role="img"
          aria-label={m.WINDOW_OPEN()}
          className={cn('size-5 text-blue-500 dark:text-blue-400', effects.on && 'fx-pulse')}
        />
      ) : (
        <span className="h-5" />
      )}
      <div
        key={effects.on ? changes % 2 : 0}
        className={cn(
          'mt-0.5 text-[clamp(30px,21cqw,46px)] leading-none font-semibold tracking-[-0.04em] tabular-nums',
          effects.on && changes > 0 && (changes % 2 ? 'fx-rise-a' : 'fx-rise-b'),
        )}
        style={effects.on ? { textShadow: `0 0 ${18 * effects.k}px ${color}59` } : undefined}
      >
        {formatTemperature(localTarget)}
        <span className="ml-0.5 align-top text-[clamp(13px,8cqw,18px)] font-medium text-muted-foreground">{unit}</span>
      </div>
      <div className="my-1.5 h-px w-8 bg-border" />
      {/* Icons instead of words: "Luftfeuchte" is wider than the space beside
          the arc. Two columns of the same width keep both centered below the
          target. */}
      <div className={cn('grid gap-[clamp(6px,5cqw,14px)]', hasHumidity ? 'grid-cols-2' : 'grid-cols-1')}>
        <Reading icon={<ThermometerIcon />} label={m.ACTUAL()} value={`${formatTemperature(currentTemperature)}°`} />
        {hasHumidity && <Reading icon={<DropletIcon />} label={m.HUMIDITY()} value={`${humidity} %`} />}
      </div>
    </div>
  );
};
