import { about, pad } from '../content';
import s from './screens.module.css';


export function ContactChannel({ number }: { number: number }) {
  return (
    <article className={s.article}>
      <header className={s.head}>
        <div className={s.kicker}>
          <span className={s.channelLabel}>Channel {pad(number)}</span>
          <span className={s.tag}>Contact us</span>
        </div>
        <h2 className={s.intro}>{about.contactHeadline}</h2>
      </header>

      <section className={s.segment}>
        <h3 className={s.slate}>Work with us</h3>
        <div className={s.contact}>
          <div className={s.contactBox}>
            <h4>Email</h4>
            {about.workWithUs.emails.map((email) => (
              <a key={email} href={`mailto:${email}`}>{email}</a>
            ))}
          </div>
          <div className={s.contactBox}>
            <h4>WhatsApp us on</h4>
            {about.workWithUs.whatsapp.map((number) => (
              <a key={number} href={`https://wa.me/91${number}`}>{number}</a>
            ))}
          </div>
          <div className={s.contactBox}>
            <h4>LinkedIn</h4>
            {about.contact.linkedin.map(({ url, label }) => (
              <a key={url} href={url} target="_blank" rel="noopener noreferrer">{label}</a>
            ))}
          </div>
        </div>
      </section>
    </article>
  );
}
