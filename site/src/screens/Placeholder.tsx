import type { Picture } from '../content';
import s from './screens.module.css';

/**
 * Shows the image if it has a `src`; otherwise a clearly labelled placeholder box
 * of the right shape, so the layout never shifts when real photos arrive.
 */
export function Photo({ pic, ratio, className, eager }: { pic: Picture; ratio: string; className?: string; eager?: boolean }) {
  return (
    <div className={`${s.photo} ${className ?? ''}`} style={{ aspectRatio: ratio }}>
      {pic.src ? (
        <img src={pic.src} alt={pic.alt} loading={eager ? 'eager' : 'lazy'} decoding="async" />
      ) : (
        <div className={s.placeholder} role="img" aria-label={`Placeholder: ${pic.label ?? pic.alt}`}>
          <span className={s.phCross} aria-hidden="true" />
          <span className={s.phLabel}>{pic.label ?? pic.alt}</span>
        </div>
      )}
    </div>
  );
}

export function Mark({ src, className }: { src: string; className?: string }) {
  return (
    <span
      className={`${s.mark} ${className ?? ''}`}
      aria-hidden="true"
      style={{ maskImage: `url(${src})`, WebkitMaskImage: `url(${src})` }}
    />
  );
}
