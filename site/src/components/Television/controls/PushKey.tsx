import { m } from 'framer-motion';
import { useState } from 'react';
import { pad, type Channel, type Picture } from '../../../content';
import s from './PushKey.module.css';

interface Props {
  channel: Channel;
  active: boolean;
  powered: boolean;
  reducedMotion: boolean;
  /** a little photo on the key (About Us shows the two of you) */
  photo?: Picture;
  onTune: () => void;
}

/* A wide horizontal push-key, like the transport keys on an old VCR: a satin cap
   that latches down when its channel is on, with an amber lamp strip along its top. */
const spring = { type: 'spring', stiffness: 900, damping: 20, mass: 0.6 } as const;

export function PushKey({ channel, active, powered, reducedMotion, photo, onTune }: Props) {
  const [held, setHeld] = useState(false);
  const depth = held ? 1 : active ? 0.7 : 0;

  return (
    <button
      type="button"
      className={s.key}
      data-channel-control=""
      data-active={active || undefined}
      data-powered={powered || undefined}
      aria-pressed={active}
      aria-label={`Channel ${pad(channel.number)}: ${channel.label}`}
      onClick={onTune}
      onPointerDown={() => setHeld(true)}
      onPointerUp={() => setHeld(false)}
      onPointerLeave={() => setHeld(false)}
      onBlur={() => setHeld(false)}
    >
      <span className={s.slot} aria-hidden="true" />
      <m.span
        className={s.cap}
        aria-hidden="true"
        initial={false}
        animate={{ '--press': depth } as never}
        transition={reducedMotion ? { duration: 0 } : spring}
      >
        <span className={s.lamp} />
        {photo && (
          <span className={s.thumb}>
            {photo.src ? <img src={photo.src} alt="" loading="lazy" decoding="async" /> : <span className={s.thumbPh} />}
          </span>
        )}
        <span className={s.text}>{channel.label}</span>
      </m.span>
    </button>
  );
}
