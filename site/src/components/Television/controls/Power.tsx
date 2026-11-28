import { m } from 'framer-motion';
import { Wordmark } from '../../Brand/Wordmark';
import s from './Power.module.css';

const spring = { type: 'spring', stiffness: 260, damping: 13, mass: 0.8 } as const;

/** Rotary power switch: a chrome knob that clicks a quarter-turn between OFF and ON, with a pilot lamp. */
export function PowerKnob({ state, onPress, reducedMotion }: { state: string; onPress: () => void; reducedMotion: boolean }) {
  const on = state === 'on' || state === 'warming';
  return (
    <div className={s.power}>
      <span className={s.pilot} data-on={on || undefined} aria-hidden="true" />
      <button
        type="button"
        className={s.switch}
        aria-pressed={on}
        aria-label={on ? 'Power: on. Turn the set off' : 'Power: off. Turn the set on'}
        onClick={onPress}
      >
        <span className={s.scale} aria-hidden="true">
          <span className={s.off}>off</span>
          <span className={s.on}>on</span>
        </span>
        <m.span
          className={s.knob}
          aria-hidden="true"
          initial={false}
          animate={{ rotate: on ? 45 : -45 }}
          transition={reducedMotion ? { duration: 0 } : spring}
        >
          <span className={s.bar} />
        </m.span>
      </button>
      <span className={s.caption} aria-hidden="true">
        Power
      </span>
    </div>
  );
}

/** A small chrome bat-handle toggle for the speaker. */
export function SpeakerToggle({ on, onToggle }: { on: boolean; onToggle: () => void }) {
  return (
    <div className={s.toggleGroup}>
      <button
        type="button"
        className={s.toggle}
        data-on={on || undefined}
        aria-pressed={on}
        aria-label={on ? 'Sound on. Press to mute' : 'Sound off. Press to unmute'}
        onClick={onToggle}
      >
        <span className={s.lever} aria-hidden="true" />
      </button>
      <span className={s.toggleCaption} aria-hidden="true">
        {on ? 'Sound' : 'Mute'}
      </span>
    </div>
  );
}

/** The maker's nameplate: a raised chrome badge with the agency name. Pressing it returns to CH 01. */
export function Nameplate({ active, onPress }: { active: boolean; onPress: () => void }) {
  return (
    <button
      type="button"
      className={s.nameplate}
      data-channel-control=""
      aria-pressed={active}
      aria-label="Channel 01: On Air"
      onClick={onPress}
    >
      <Wordmark className={s.wordmark} />
    </button>
  );
}
