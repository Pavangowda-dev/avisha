import { about, pad } from '../content';
import s from './screens.module.css';

export function AboutChannel({ number, nextLabel, onNext }: { number: number; nextLabel: string; onNext: () => void }) {
  return (
    <article className={s.aboutPage}>
      <header className={s.aboutHeader}>
        <span className={s.kicker}>Channel {pad(number)}</span>
        <h2>About us</h2>
      </header>
      <div className={s.aboutBio}>
        {about.bio.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
      </div>
      <footer className={s.aboutFooter}>
        <button type="button" className={s.aboutNext} onClick={onNext}>
          {nextLabel} <span aria-hidden="true">&rarr;</span>
        </button>
      </footer>
    </article>
  );
}
