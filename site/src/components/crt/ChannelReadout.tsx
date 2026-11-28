import { AnimatePresence, m } from 'framer-motion';
import { channels, pad } from '../../content';
import type { Readout } from '../../hooks/useChannel';
import s from './crt.module.css';

/** The green on-screen display: "CH 03" while tuning, then "CH 03 · NAME" for a couple of seconds. */
export function ChannelReadout({ readout }: { readout: Readout | null }) {
  const c = readout ? channels[readout.index] : null;
  return (
    <div className={s.readoutLayer} aria-hidden="true">
      <AnimatePresence>
        {readout && c && (
          <m.div
            key="osd"
            className={s.readout}
            data-phase={readout.phase}
            initial={{ opacity: 1 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.5, ease: [0.4, 0, 1, 1] } }}
          >
            <span className={s.ch}>CH {pad(c.number)}</span>
            {readout.phase === 'info' && <span className={s.name}>{c.label.toUpperCase()}</span>}
          </m.div>
        )}
      </AnimatePresence>
    </div>
  );
}
