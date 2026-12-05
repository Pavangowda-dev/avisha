import type { ReactNode } from 'react';
import s from './Scene.module.css';

export function Scene({ children }: { children: ReactNode }) {
  return (
    <div className={s.room}>
      <div className={s.light} aria-hidden="true" />
      <div className={s.sky} aria-hidden="true">
        <span className={s.nebula} />
        <span className={s.galaxy} />
        <span className={s.twinkles} />
        <span className={`${s.twinkles} ${s.twinklesFar}`} />
        <span className={s.meteor} />
        <span className={`${s.meteor} ${s.meteorRight}`} />
        <span className={`${s.meteor} ${s.meteorLow}`} />
        <span className={`${s.meteor} ${s.meteorHigh}`} />
        <span className={`${s.meteor} ${s.meteorLeft}`} />
        <span className={`${s.meteor} ${s.meteorUpperLeft}`} />
        <span className={`${s.meteor} ${s.meteorLowerRight}`} />
        <span className={`${s.meteor} ${s.meteorLowerLeft}`} />
        <span className={`${s.meteor} ${s.meteorTopEdge}`} />
        <span className={`${s.meteor} ${s.meteorWestEdge}`} />
        <span className={`${s.meteor} ${s.meteorEastEdge}`} />
        <span className={`${s.meteor} ${s.meteorBottomEdge}`} />
        <span className={`${s.meteor} ${s.meteorNorth}`} />
        <span className={`${s.meteor} ${s.meteorWest}`} />
        <span className={`${s.meteor} ${s.meteorEast}`} />
        <span className={`${s.meteor} ${s.meteorSouth}`} />
        <span className={s.comet} />
      </div>
      <main className={s.stage}>
        <div className={s.fit}>{children}</div>
      </main>
    </div>
  );
}
