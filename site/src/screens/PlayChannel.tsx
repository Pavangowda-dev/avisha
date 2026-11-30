import { useCallback, useEffect, useRef, useState, type CSSProperties } from 'react';
import { pad, play } from '../content';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { Wordmark } from '../components/Brand/Wordmark';
import s from './play.module.css';

/*
 * Signal Hunt — an original mini-game for the Play channel.
 * A picture is buried in static. Turn the fine-tuning knob (drag the scale, use the
 * arrow keys, or scroll) until the signal locks: the closer you get, the more the
 * picture clears and the more bars light up. Hold it in the sweet spot to lock.
 * Three signals, one clock.
 */
type Phase = 'intro' | 'playing' | 'locked' | 'done';

const MIN = 0;
const MAX = 100;
const LOCK_WINDOW = 1.6; // how close counts as "on frequency"
const LOCK_HOLD = 650; // ms to hold it there
const NOISE_W = 128;
const NOISE_H = 72;

const newTarget = (from: number) => {
  let t = from;
  while (Math.abs(t - from) < 25) t = 6 + Math.random() * 88;
  return t;
};

const fmt = (ms: number) => {
  const t = Math.max(0, ms) / 1000;
  return `${Math.floor(t / 60)}:${pad(Math.floor(t % 60))}.${Math.floor((t * 10) % 10)}`;
};

export function PlayChannel({ number, onContact }: { number: number; onContact: () => void }) {
  const reduced = useReducedMotion();
  const [phase, setPhase] = useState<Phase>('intro');
  const [round, setRound] = useState(0);
  const [value, setValue] = useState(50);
  const [target, setTarget] = useState(() => newTarget(50));
  const [elapsed, setElapsed] = useState(0);
  const [splits, setSplits] = useState<number[]>([]);

  const start = useRef(0);
  const inWindowSince = useRef<number | null>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const scale = useRef<HTMLDivElement>(null);

  const dist = Math.abs(value - target);
  const clarity = phase === 'locked' || phase === 'done' ? 1 : Math.max(0, 1 - dist / 24);
  const bars = Math.round(clarity * 5);

  const begin = () => {
    setRound(0);
    setSplits([]);
    setValue(50);
    setTarget(newTarget(50));
    start.current = performance.now();
    setElapsed(0);
    setPhase('playing');
  };

  const nextRound = () => {
    if (round + 1 >= play.rounds.length) {
      setPhase('done');
      return;
    }
    setRound((r) => r + 1);
    setTarget(newTarget(value));
    setPhase('playing');
  };

  // clock + lock detection
  useEffect(() => {
    if (phase !== 'playing') return;
    let raf = 0;
    const tick = () => {
      const now = performance.now();
      setElapsed(now - start.current);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [phase]);

  useEffect(() => {
    if (phase !== 'playing') return;
    if (dist > LOCK_WINDOW) {
      inWindowSince.current = null;
      return;
    }
    if (inWindowSince.current === null) inWindowSince.current = performance.now();
    const t = window.setTimeout(() => {
      setSplits((sp) => [...sp, performance.now() - start.current]);
      setPhase('locked');
    }, Math.max(0, LOCK_HOLD - (performance.now() - inWindowSince.current)));
    return () => window.clearTimeout(t);
  }, [dist, phase]);

  // the snow over the picture: thick when far, gone when locked
  useEffect(() => {
    const c = canvas.current;
    const g = c?.getContext('2d', { alpha: false });
    if (!c || !g) return;
    const img = g.createImageData(NOISE_W, NOISE_H);
    const px = new Uint32Array(img.data.buffer);
    let raf = 0;
    const draw = () => {
      for (let i = 0; i < px.length; i++) {
        const v = (40 + Math.random() * 200) | 0;
        px[i] = 0xff000000 | (v << 16) | (v << 8) | v;
      }
      g.putImageData(img, 0, 0);
      if (!reduced && phase === 'playing') raf = requestAnimationFrame(draw);
    };
    draw();
    return () => cancelAnimationFrame(raf);
  }, [phase, reduced]);

  // dragging / scrolling on the scale moves the needle
  const setFromPointer = useCallback((clientX: number) => {
    const el = scale.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    setValue(Math.min(MAX, Math.max(MIN, ((clientX - r.left) / r.width) * (MAX - MIN))));
  }, []);

  const playing = phase === 'playing';
  const noise = playing ? 1 - clarity ** 1.6 : 0;
  // off frequency the picture loses hold: a fresh random tear every frame the clock ticks
  const wobble = playing && !reduced ? (1 - clarity) * 3 * (Math.random() * 2 - 1) : 0;

  return (
    <article className={s.game} aria-live='off'>
      <p className='sr-only' aria-live='polite'>
        {phase === 'playing' ? `Tuning signal ${round + 1} of ${play.rounds.length}` : phase === 'locked' ? 'Signal locked' : phase === 'done' ? `All signals found in ${fmt(splits[splits.length - 1] ?? 0)}` : ''}
      </p>
      <header className={s.head}>
        <span className={s.kicker}>Channel {pad(number)} · Play</span>
        <h2 className={s.title}>{play.title}</h2>
        <div className={s.hud}>
          <span>
            Signal {Math.min(round + 1, play.rounds.length)}/{play.rounds.length}
          </span>
          <span className={s.clock}>{fmt(phase === 'done' ? splits[splits.length - 1] ?? 0 : elapsed)}</span>
        </div>
      </header>

      {/* the picture being tuned in */}
      <div className={s.stage}>
        <div
          className={s.picture}
          style={{ '--clarity': clarity, '--wobble': `${wobble}%`, '--skew': `${wobble * 0.8}deg` } as CSSProperties}
        >
          <span className={s.bars} aria-hidden="true" />
          <div className={s.card}>
            <Wordmark className={s.cardMark} />
            <p className={s.cardText}>
              {phase === 'intro'
                ? play.intro
                : phase === 'done'
                  ? play.cta
                  : play.rounds[round]}
            </p>
          </div>
        </div>
        <canvas ref={canvas} width={NOISE_W} height={NOISE_H} className={s.snow} style={{ opacity: phase === 'intro' ? 0.55 : noise }} aria-hidden="true" />
        {phase === 'locked' && <span className={s.lockStamp}>Locked</span>}
      </div>

      {/* the tuning scale and meter */}
      <div className={s.tuner}>
        <div className={s.meter} aria-label={`Signal strength ${bars} of 5`} role="img">
          {[1, 2, 3, 4, 5].map((b) => (
            <span key={b} className={s.bar} data-on={b <= bars || undefined} style={{ height: `${30 + b * 14}%` }} />
          ))}
        </div>
        <div
          ref={scale}
          className={s.scale}
          onPointerDown={(e) => {
            if (!playing) return;
            (e.target as HTMLElement).setPointerCapture?.(e.pointerId);
            setFromPointer(e.clientX);
          }}
          onPointerMove={(e) => {
            if (playing && e.buttons) setFromPointer(e.clientX);
          }}
          onWheel={(e) => {
            if (!playing) return;
            setValue((v) => Math.min(MAX, Math.max(MIN, v + (e.deltaY + e.deltaX) * 0.04)));
          }}
        >
          <span className={s.ticks} aria-hidden="true" />
          <span className={s.numbers} aria-hidden="true">
            {[2, 4, 6, 8, 10, 12, 14].map((n) => (
              <span key={n}>{n}</span>
            ))}
          </span>
          <span className={s.needle} style={{ left: `${value}%` }} aria-hidden="true" />
          <input
            className={s.range}
            type="range"
            min={MIN}
            max={MAX}
            step={0.25}
            value={value}
            disabled={!playing}
            onChange={(e) => setValue(Number(e.target.value))}
            aria-label="Fine tuning"
            aria-valuetext={`${bars} of 5 bars`}
          />
        </div>
      </div>

      <div className={s.actions}>
        {phase === 'intro' && (
          <button type="button" className={s.primary} onClick={begin}>
            Start tuning <span aria-hidden="true">→</span>
          </button>
        )}
        {phase === 'playing' && <p className={s.hint}>Drag the scale or use ← → until the picture clears.</p>}
        {phase === 'locked' && (
          <button type="button" className={s.primary} onClick={nextRound} autoFocus>
            {round + 1 >= play.rounds.length ? 'See your time' : 'Next signal'} <span aria-hidden="true">→</span>
          </button>
        )}
        {phase === 'done' && (
          <>
            <p className={s.result}>
              All {play.rounds.length} signals in <strong>{fmt(splits[splits.length - 1] ?? 0)}</strong>
            </p>
            <button type="button" className={s.primary} onClick={onContact}>
              Contact us <span aria-hidden="true">→</span>
            </button>
            <button type="button" className={s.secondary} onClick={begin}>
              Play again
            </button>
          </>
        )}
      </div>
    </article>
  );
}
