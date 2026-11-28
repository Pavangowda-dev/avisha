import { about, pad } from '../content';
import s from './screens.module.css';

/** What We Do: the practice, in three parts. */
export function WhatWeDoChannel({ number, onNext }: { number: number; onNext: () => void }) {
  return (
    <article className={s.article}>
      <header className={s.head}>
        <div className={s.kicker}>
          <span className={s.channelLabel}>Channel {pad(number)}</span>
          <span className={s.tag}>What we do</span>
        </div>
        <h2 className={s.aboutTitle}>{about.whatWeDoHeadline}</h2>
      </header>

      <ol className={s.practice}>
        {about.whatWeDo.map((w, i) => (
          <li key={w.title}>
            <span className={s.findNum} aria-hidden="true">
              {pad(i + 1)}
            </span>
            <div>
              <h3 className={s.serviceTitle}>{w.title}</h3>
              <p className={s.serviceText}>{w.text}</p>
            </div>
          </li>
        ))}
      </ol>

      <section className={s.segment}>
        <h3 className={s.slate}>Work with us</h3>
        <div className={s.contact}>
          <a className={`${s.btn} ${s.btnSolid}`} href={`mailto:${about.contact.email.replace(/[[\]]/g, '')}`}>
            Email · {about.contact.email}
          </a>
        </div>
      </section>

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
