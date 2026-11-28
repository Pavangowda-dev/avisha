import { about, pad } from '../content';
import { Photo } from './Placeholder';
import s from './screens.module.css';

/** About Us: the two of you, who you are, and how to reach you. */
export function AboutChannel({ number, nextLabel, onNext }: { number: number; nextLabel: string; onNext: () => void }) {
  // *word* in the headline is set in italic amber
  const parts = about.headline.split(/\*(.+?)\*/);

  return (
    <article className={s.article}>
      <header className={s.head}>
        <div className={s.kicker}>
          <span className={s.channelLabel}>Channel {pad(number)}</span>
          <span className={s.tag}>About us</span>
        </div>
        <h2 className={s.aboutTitle}>
          {parts.map((p, i) => (i % 2 ? <em key={i}>{p}</em> : p))}
        </h2>
        <p className={s.lede}>{about.intro}</p>
      </header>

      <Photo pic={about.aboutPhoto} ratio="4 / 3" className={s.aboutPhoto} />

      <div className={s.people}>
        {about.people.map((p) => (
          <section key={p.name} className={s.person} aria-label={p.name}>
            <Photo pic={p.portrait} ratio="1 / 1" className={s.portrait} />
            <div className={s.personText}>
              <h3 className={s.personName}>{p.name}</h3>
              <p className={s.personCampus}>
                {p.campus} · {p.batch}
              </p>
              <p className={s.personFocus}>{p.focus}</p>
            </div>
          </section>
        ))}
      </div>

      <section className={s.segment}>
        <h3 className={s.slate}>Get in touch</h3>
        <div className={s.contact}>
          <a className={`${s.btn} ${s.btnSolid}`} href={`mailto:${about.contact.email.replace(/[[\]]/g, '')}`}>
            Email · {about.contact.email}
          </a>
          {about.contact.linkedin.map((l) => (
            <a key={l.url} className={s.btn} href={l.url} target="_blank" rel="noopener noreferrer">
              {l.label}
            </a>
          ))}
        </div>
      </section>

      <footer className={s.foot}>
        <button type="button" className={s.next} onClick={onNext}>
          <span className={s.nextLabel}>Next channel</span>
          <span className={s.nextName}>
            {nextLabel} <span aria-hidden="true">→</span>
          </span>
        </button>
      </footer>
    </article>
  );
}
