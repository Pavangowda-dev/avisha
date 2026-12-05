import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { channels, indexOf, pad } from '../../content';
import type { Power, Readout } from '../../hooks/useChannel';
import { useSubPage } from '../../lib/route';
import { ChannelReadout } from '../crt/ChannelReadout';
import { GlassOverlay } from '../crt/GlassOverlay';
import { Scanlines } from '../crt/Scanlines';
import { StaticCanvas } from '../crt/StaticCanvas';
import { HomeChannel } from '../../screens/HomeChannel';
import { SpecProjectsChannel } from '../../screens/SpecProjectsChannel';
import { MockupsChannel } from '../../screens/MockupsChannel';
import { ContactChannel } from '../../screens/ContactChannel';
import { PlayChannel } from '../../screens/PlayChannel';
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
  const sub = useSubPage();

  // opening a project / mock-up inside a channel: back to the top, with a short burst of static
  const [blip, setBlip] = useState(false);
  const firstSub = useRef(true);
  useLayoutEffect(() => {
    scroller.current?.scrollTo({ top: 0 });
  }, [shown, sub]);
  useEffect(() => {
    if (firstSub.current) {
      firstSub.current = false;
      return;
    }
    if (reducedMotion) return;
    setBlip(true);
    const t = window.setTimeout(() => setBlip(false), 220);
    return () => window.clearTimeout(t);
  }, [sub, reducedMotion]);

  const next = () => onTune((shown + 1) % channels.length);
  const nextLabel = channels[(shown + 1) % channels.length].label;
  const live = power === 'on' || power === 'warming';

  const content = () => {
    switch (channel.kind) {
      case 'home':
        return <HomeChannel />;
      case 'projects':
        return <SpecProjectsChannel />;
      case 'mockups':
        return <MockupsChannel number={channel.number} />;
      case 'contact':
        return <ContactChannel number={channel.number} />;
      case 'play':
        return <PlayChannel number={channel.number} onContact={() => onTune(indexOf('contact'))} />;
      case 'about':
        return <AboutChannel number={channel.number} onNext={next} nextLabel={nextLabel} />;
      case 'services':
        return <WhatWeDoChannel number={channel.number} onNext={() => onTune(0)} />;
    }
  };

  return (
    <div className={s.screen} data-power={power} data-switching={switching || undefined}>
      <div className={s.picture}>
        <div
          ref={scroller}
          className={channel.kind === 'about' || channel.kind === 'projects' ? `${s.scroll} ${s.singlePage}` : s.scroll}
          tabIndex={live ? 0 : -1}
          role="region"
          aria-live="polite"
          aria-label={live ? `Now showing: channel ${pad(channel.number)}, ${channel.label}` : 'The television is off'}
        >
          {live || power === 'cooling' ? content() : null}
        </div>
      </div>

      <StaticCanvas active={(switching || blip) && !reducedMotion} />
      <ChannelReadout readout={live ? readout : null} />
      <span className={s.beam} aria-hidden="true" />
      <Scanlines />
      <GlassOverlay />
    </div>
  );
}
