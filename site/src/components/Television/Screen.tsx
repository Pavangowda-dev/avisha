import { useLayoutEffect, useRef } from 'react';
import { channels, pad } from '../../content';
import type { Power, Readout } from '../../hooks/useChannel';
import { ChannelReadout } from '../crt/ChannelReadout';
import { GlassOverlay } from '../crt/GlassOverlay';
import { Scanlines } from '../crt/Scanlines';
import { StaticCanvas } from '../crt/StaticCanvas';
import { HomeChannel } from '../../screens/HomeChannel';
import { BrandChannel } from '../../screens/BrandChannel';
import { AboutChannel } from '../../screens/AboutChannel';
import { WhatWeDoChannel } from '../../screens/WhatWeDoChannel';
import s from './Screen.module.css';

interface Props {
  power: Power;
  shown: number;
  switching: boolean;
  readout: Readout | null;
  reducedMotion: boolean;
  onTune: (index: number) => void;
}

/**
 * The tube. Layers, bottom to top:
 *   picture (scrollable content) → static → readout → scanlines → glass → vignette
 * plus the electron "beam" used by the power-on / power-off animations.
 */
export function Screen({ power, shown, switching, readout, reducedMotion, onTune }: Props) {
  const scroller = useRef<HTMLDivElement>(null);
  const channel = channels[shown];

  useLayoutEffect(() => {
    scroller.current?.scrollTo({ top: 0 });
  }, [shown]);

  const next = () => onTune((shown + 1) % channels.length);
  const live = power === 'on' || power === 'warming';

  return (
    <div className={s.screen} data-power={power} data-switching={switching || undefined}>
      <div className={s.picture}>
        <div
          ref={scroller}
          className={s.scroll}
          tabIndex={live ? 0 : -1}
          role="region"
          aria-live="polite"
          aria-label={live ? `Now showing: channel ${pad(channel.number)}, ${channel.label}` : 'The television is off'}
        >
          {live || power === 'cooling' ? (
            channel.kind === 'home' ? (
              <HomeChannel number={channel.number} />
            ) : channel.kind === 'brand' ? (
              <BrandChannel brand={channel.brand} number={channel.number} onNext={next} nextLabel={channels[(shown + 1) % channels.length].label} />
            ) : channel.kind === 'about' ? (
              <AboutChannel number={channel.number} onNext={next} nextLabel={channels[(shown + 1) % channels.length].label} />
            ) : (
              <WhatWeDoChannel number={channel.number} onNext={next} />
            )
          ) : null}
        </div>
      </div>

      <StaticCanvas active={switching && !reducedMotion} />
      <ChannelReadout readout={live ? readout : null} />
      <span className={s.beam} aria-hidden="true" />
      <Scanlines />
      <GlassOverlay />
    </div>
  );
}
