import { Children, useCallback, useEffect, useRef, useState, type ReactNode } from 'react';
import { useReducedMotion } from '../hooks/useReducedMotion';
import s from './Carousel.module.css';

interface Props {
  label: string;
  children: ReactNode;
  /** cards visible at once on a wide screen (fewer on narrow screens) */
  perView?: 2 | 3;
  /** auto-advance interval; paused while the visitor is hovering or using it */
  intervalMs?: number;
}

/**
 * A sliding panel of cards: 2–3 in view, gliding one card along every few seconds,
 * looping back at the end. Prev/next buttons, swipe/scroll and keyboard all work;
 * it holds still for reduced-motion visitors.
 */
export function Carousel({ label, children, perView = 3, intervalMs = 3600 }: Props) {
  const track = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const [paused, setPaused] = useState(false);
  const [page, setPage] = useState(0);
  const count = Children.count(children);

  const step = useCallback((dir: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    const card = el.firstElementChild as HTMLElement | null;
    const w = card ? card.offsetWidth + parseFloat(getComputedStyle(el).columnGap || '0') : el.clientWidth;
    const atEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 4;
    const atStart = el.scrollLeft <= 4;
    if (dir === 1 && atEnd) el.scrollTo({ left: 0, behavior: 'smooth' });
    else if (dir === -1 && atStart) el.scrollTo({ left: el.scrollWidth, behavior: 'smooth' });
    else el.scrollBy({ left: dir * w, behavior: 'smooth' });
  }, []);

  // auto-advance
  useEffect(() => {
    if (reduced || paused || count < 2) return;
    const t = window.setInterval(() => step(1), intervalMs);
    return () => window.clearInterval(t);
  }, [reduced, paused, count, intervalMs, step]);

  // which card is first in view (for the counter)
  const onScroll = () => {
    const el = track.current;
    const card = el?.firstElementChild as HTMLElement | null;
    if (!el || !card) return;
    setPage(Math.round(el.scrollLeft / (card.offsetWidth + parseFloat(getComputedStyle(el).columnGap || '0'))));
  };

  return (
    <section
      className={s.carousel}
      data-per-view={perView}
      aria-roledescription="carousel"
      aria-label={label}
      onPointerEnter={() => setPaused(true)}
      onPointerLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node)) setPaused(false);
      }}
    >
      <div ref={track} className={s.track} onScroll={onScroll}>
        {Children.map(children, (child, i) => (
          <div className={s.slide} role="group" aria-roledescription="slide" aria-label={`${i + 1} of ${count}`}>
            {child}
          </div>
        ))}
      </div>
      <div className={s.controls}>
        <button type="button" className={s.arrow} onClick={() => step(-1)} aria-label="Previous">
          <span aria-hidden="true">←</span>
        </button>
        <span className={s.counter} aria-hidden="true">
          {String(Math.min(page + 1, count)).padStart(2, '0')} / {String(count).padStart(2, '0')}
        </span>
        <button type="button" className={s.arrow} onClick={() => step(1)} aria-label="Next">
          <span aria-hidden="true">→</span>
        </button>
        <span className={s.status} aria-hidden="true">
          {reduced || paused ? 'Hold' : 'Auto'}
        </span>
      </div>
    </section>
  );
}
