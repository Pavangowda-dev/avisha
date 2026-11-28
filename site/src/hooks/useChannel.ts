import { useCallback, useEffect, useRef, useState } from 'react';
import { channels, hashFor, indexFromHash } from '../content';
import { ms } from '../lib/timing';
import { sound } from '../lib/sound';

export type Power = 'off' | 'warming' | 'on' | 'cooling';

export interface Readout {
  /** channel index being shown in the readout */
  index: number;
  /** 'tuning' = CH number over static; 'info' = corner badge with the channel name */
  phase: 'tuning' | 'info';
  id: number;
}

interface Options {
  reducedMotion: boolean;
  soundOn: boolean;
}

/**
 * The set's state machine: power, the latched preset, the picture actually on
 * screen (which lags the preset while static plays) and the on-screen readout.
 * The current channel is mirrored in the URL hash so links and Back work.
 */
export function useChannel({ reducedMotion, soundOn }: Options) {
  // The first render is always "set off, CH 01" so it matches the prerendered
  // HTML; the URL hash is read once mounted, before the tube warms up.
  const [power, setPower] = useState<Power>('off');
  const [selected, setSelected] = useState(0);
  const [shown, setShown] = useState(0);
  const [switching, setSwitching] = useState(false);
  const [readout, setReadout] = useState<Readout | null>(null);

  const timers = useRef<number[]>([]);
  const readoutTimer = useRef<number | undefined>(undefined);
  const live = useRef({ power, shown, switching, reducedMotion, soundOn });
  live.current = { power, shown, switching, reducedMotion, soundOn };

  const later = (fn: () => void, delay: number) => {
    timers.current.push(window.setTimeout(fn, delay));
  };
  const clearAll = () => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
  };

  const showInfo = useCallback((index: number) => {
    window.clearTimeout(readoutTimer.current);
    setReadout({ index, phase: 'info', id: Date.now() });
    readoutTimer.current = window.setTimeout(() => setReadout(null), ms('--t-readout'));
  }, []);

  const powerOn = useCallback(
    (index?: number) => {
      clearAll();
      const target = index ?? live.current.shown;
      setSelected(target);
      setShown(target);
      setSwitching(false);
      if (live.current.soundOn) sound.powerOn();
      if (live.current.reducedMotion) {
        setPower('on');
        showInfo(target);
        return;
      }
      setPower('warming');
      later(() => {
        setPower('on');
        showInfo(target);
      }, ms('--t-power-on'));
    },
    [showInfo],
  );

  const powerOff = useCallback(() => {
    clearAll();
    window.clearTimeout(readoutTimer.current);
    setReadout(null);
    setSwitching(false);
    if (live.current.reducedMotion) {
      setPower('off');
      return;
    }
    setPower('cooling');
    later(() => setPower('off'), ms('--t-power-off') + ms('--t-afterglow'));
  }, []);

  const togglePower = useCallback(() => {
    if (live.current.soundOn) sound.click();
    const p = live.current.power;
    if (p === 'off' || p === 'cooling') powerOn();
    else powerOff();
  }, [powerOn, powerOff]);

  const tune = useCallback(
    (index: number, { push = true }: { push?: boolean } = {}) => {
      const target = Math.max(0, Math.min(channels.length - 1, index));
      if (push) {
        const hash = hashFor(channels[target]);
        if (hash !== window.location.hash) {
          history.pushState(null, '', hash || window.location.pathname + window.location.search);
        }
        if (live.current.soundOn) sound.click();
      }

      const { power: p, shown: cur, switching: busy } = live.current;
      if (p === 'off' || p === 'cooling') {
        powerOn(target);
        return;
      }
      setSelected(target);
      if (target === cur && !busy) {
        showInfo(target);
        return;
      }
      if (live.current.reducedMotion || p === 'warming') {
        // no static: swap the picture directly (while warming, the tube is still opening)
        setShown(target);
        if (p !== 'warming') showInfo(target);
        return;
      }

      clearAll();
      window.clearTimeout(readoutTimer.current);
      setSwitching(true);
      setReadout({ index: target, phase: 'tuning', id: Date.now() });
      if (live.current.soundOn) sound.static(ms('--t-static'));
      later(() => setShown(target), ms('--t-swap'));
      later(() => {
        setSwitching(false);
        showInfo(target);
      }, ms('--t-static'));
    },
    [powerOn, showInfo],
  );

  // first power-on after load: a beat of dark glass, then the tube warms up
  useEffect(() => {
    const start = indexFromHash(window.location.hash);
    setSelected(start);
    setShown(start);
    live.current.shown = start;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      live.current.reducedMotion = true;
      powerOn(start);
      return;
    }
    const t = window.setTimeout(() => powerOn(start), 500);
    return () => window.clearTimeout(t);
  }, [powerOn]);

  // Back / Forward / a hand-edited hash
  useEffect(() => {
    const onNav = () => {
      const i = indexFromHash(window.location.hash);
      if (i !== live.current.shown || live.current.switching) tune(i, { push: false });
    };
    window.addEventListener('popstate', onNav);
    window.addEventListener('hashchange', onNav);
    return () => {
      window.removeEventListener('popstate', onNav);
      window.removeEventListener('hashchange', onNav);
    };
  }, [tune]);

  useEffect(
    () => () => {
      clearAll();
      window.clearTimeout(readoutTimer.current);
    },
    [],
  );

  return { power, selected, shown, switching, readout, tune, togglePower };
}
