import { about, pad } from '../content';
import s from './screens.module.css';

export function WhatWeDoChannel({ number, onNext }: { number: number; onNext: () => void }) {
  return (
    <article className={`${s.article} ${s.servicesArticle}`}>
      <header className={s.head}>
        <div className={s.kicker}>
          <span className={s.channelLabel}>Channel {pad(number)}</span>
        </div>
        <h2 className={s.aboutTitle}>What we do</h2>
      </header>

      <ul className={s.practice}>
        {about.whatWeDo.map((w) => (
          <li key={w.title}>
            <h3 className={s.serviceTitle}>{w.title}</h3>
            <p className={s.serviceText}>{w.text}</p>
          </li>
        ))}
      </ul>

      <footer className={s.foot}>
        <button type="button" className={s.next} onClick={onNext}>
          <span className={s.nextLabel}>Back to</span>
          <span className={s.nextName}>
            CH 01 · On Air <span aria-hidden="true">→</span>
          </span>
        </button>
      </footer>
    </article>
  );
}
