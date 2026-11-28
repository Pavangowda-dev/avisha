import { m } from 'framer-motion';
import { useState } from 'react';
import { pad, type Channel } from '../../../content';
import s from './Dial.module.css';

interface Props {
  channel: Channel;
  active: boolean;
  powered: boolean;
  reducedMotion: boolean;
  onTune: () => void;
}

/* A regulator: knurled chrome skirt, perforated centre and a pointer, sitting in a
   printed OFF…ON scale. Tuning to its brand turns it to ON with a springy overshoot;
   the dial that was on turns back to OFF. Hovering nudges it, like a hand on it. */
const OFF = -132;
const ON = 42;
const spring = { type: 'spring', stiffness: 190, damping: 11, mass: 0.9 } as const;

export function Dial({ channel, active, powered, reducedMotion, onTune }: Props) {
  const [hover, setHover] = useState(false);
  const [held, setHeld] = useState(false);
  const angle = active ? ON : OFF + (hover ? 16 : 0) + (held ? 10 : 0);

  return (
    <button
      type="button"
      className={s.unit}
      data-channel-control=""
      data-active={active || undefined}
      data-powered={powered || undefined}
      aria-pressed={active}
      aria-label={`Channel ${pad(channel.number)}: ${channel.label}`}
      onClick={onTune}
      onPointerEnter={() => setHover(true)}
      onPointerLeave={() => {
        setHover(false);
        setHeld(false);
      }}
      onPointerDown={() => setHeld(true)}
      onPointerUp={() => setHeld(false)}
      onBlur={() => setHeld(false)}
    >
      <span className={s.dial} aria-hidden="true">
        <span className={s.scale} />
        <span className={`${s.mark} ${s.markOff}`}>off</span>
        <span className={`${s.mark} ${s.markOn}`}>on</span>
        <span className={s.lamp} />
        <m.span
          className={s.knob}
          initial={false}
          animate={{ rotate: angle }}
          transition={reducedMotion ? { duration: 0 } : spring}
        >
          <span className={s.skirt} />
          <span className={s.cap}>
            <span className={s.pointer} />
          </span>
        </m.span>
      </span>
      <span className={s.label} aria-hidden="true">
        <span className={s.logo} style={{ maskImage: `url(${channel.logo})`, WebkitMaskImage: `url(${channel.logo})` }} />
        <span className={s.name}>{channel.label.replace(/^\[|\]$/g, '')}</span>
      </span>
    </button>
  );
}
