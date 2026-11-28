import type { ReactNode } from 'react';
import s from './Scene.module.css';

/** A dark studio: black backdrop, one soft key light on the set, a floor glow under it. */
export function Scene({ children }: { children: ReactNode }) {
  return (
    <div className={s.room}>
      <div className={s.light} aria-hidden="true" />
      <main className={s.stage}>
        <div className={s.fit}>{children}</div>
      </main>
    </div>
  );
}
