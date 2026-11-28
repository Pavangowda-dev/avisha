import type { KeyboardEvent } from 'react';
import { about, channels } from '../../content';
import type { Power, Readout } from '../../hooks/useChannel';
import { Antenna } from './Antenna';
import { Screen } from './Screen';
import { Dial } from './controls/Dial';
import { PushKey } from './controls/PushKey';
import { Nameplate, PowerKnob, SpeakerToggle } from './controls/Power';
import s from './Television.module.css';

interface Props {
  power: Power;
  selected: number;
  shown: number;
  switching: boolean;
  readout: Readout | null;
  reducedMotion: boolean;
  soundOn: boolean;
  onTune: (index: number) => void;
  onPower: () => void;
  onSound: () => void;
}

/*
 * A chrome 1960s portable. Screen on the left in a thick chrome bezel; a black
 * control column on the right with one regulator (dial) per brand and the rotary
 * power switch; a chrome strip along the bottom with the maker's nameplate
 * (→ CH 01), the two horizontal push-keys (About Us, What We Do) and the speaker toggle.
 */
export function Television(p: Props) {
  const powered = p.power === 'on' || p.power === 'warming';
  const idx = (kind: string) => channels.findIndex((c) => c.kind === kind);
  const home = idx('home');
  const aboutI = idx('about');
  const servicesI = idx('services');
  // four dials is the designed layout; with more brands each dial shrinks to fit
  const brandCount = channels.filter((c) => c.kind === 'brand').length;
  const dialScale = Math.min(1, 4 / Math.max(brandCount, 1));

  // arrow keys / Home / End move between every channel control on the set
  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const target = e.target as HTMLElement;
    if (!target.matches('[data-channel-control]')) return;
    const all = [...e.currentTarget.querySelectorAll<HTMLElement>('[data-channel-control]')];
    const i = all.indexOf(target);
    let to: number | null = null;
    if (e.key === 'ArrowDown' || e.key === 'ArrowRight') to = (i + 1) % all.length;
    if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') to = (i - 1 + all.length) % all.length;
    if (e.key === 'Home') to = 0;
    if (e.key === 'End') to = all.length - 1;
    if (to === null) return;
    e.preventDefault();
    all[to].focus();
  };

  return (
    <section className={s.tv} aria-label="avisha.work television" data-power={p.power}>
      <Antenna />

      <div className={s.cabinet} onKeyDown={onKeyDown}>
        <span className={s.sheen} aria-hidden="true" />

        <div className={s.panel}>
          <span className={s.panelTitle} aria-hidden="true">
            Channel
          </span>
          <div className={s.dials} role="group" aria-label="Brand channels" style={{ ['--dial-scale' as string]: dialScale }}>
            {channels.map((c, i) =>
              c.kind === 'brand' ? (
                <Dial
                  key={c.slug}
                  channel={c}
                  active={i === p.selected}
                  powered={powered}
                  reducedMotion={p.reducedMotion}
                  onTune={() => p.onTune(i)}
                />
              ) : null,
            )}
          </div>
          <div className={s.lower}>
            <PowerKnob state={p.power} onPress={p.onPower} reducedMotion={p.reducedMotion} />
          </div>
        </div>

        <div className={s.strip}>
          <div className={s.plateSlot}>
            <Nameplate active={p.selected === home} onPress={() => p.onTune(home)} />
          </div>
          <span className={s.slots} aria-hidden="true" />
          <div className={s.keys} role="group" aria-label="About">
            <PushKey
              channel={channels[aboutI]}
              active={p.selected === aboutI}
              powered={powered}
              reducedMotion={p.reducedMotion}
              photo={about.aboutPhoto}
              onTune={() => p.onTune(aboutI)}
            />
            <PushKey
              channel={channels[servicesI]}
              active={p.selected === servicesI}
              powered={powered}
              reducedMotion={p.reducedMotion}
              onTune={() => p.onTune(servicesI)}
            />
          </div>
          <SpeakerToggle on={p.soundOn} onToggle={p.onSound} />
        </div>

        <div className={s.bezel}>
          <Screen
            power={p.power}
            shown={p.shown}
            switching={p.switching}
            readout={p.readout}
            reducedMotion={p.reducedMotion}
            onTune={p.onTune}
          />
        </div>
      </div>

      <div className={s.base} aria-hidden="true">
        <span className={s.plinth} />
        <span className={`${s.foot} ${s.footL}`} />
        <span className={`${s.foot} ${s.footR}`} />
      </div>
    </section>
  );
}
