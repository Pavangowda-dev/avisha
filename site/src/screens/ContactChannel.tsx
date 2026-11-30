import { useState, type FormEvent } from 'react';
import { about, pad } from '../content';
import s from './screens.module.css';

/**
 * Contact Us. The little form doesn't need a server: it writes the message into
 * the visitor's own email app, addressed to you, ready to send.
 */
export function ContactChannel({ number }: { number: number }) {
  const email = about.contact.email.replace(/[[\]]/g, '');
  const [name, setName] = useState('');
  const [brand, setBrand] = useState('');
  const [message, setMessage] = useState('');

  const send = (e: FormEvent) => {
    e.preventDefault();
    const subject = `Hello from ${name || 'a visitor'}${brand ? ` (${brand})` : ''}`;
    const body = `${message}\n\n— ${name}${brand ? `, ${brand}` : ''}`;
    window.location.href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <article className={s.article}>
      <header className={s.head}>
        <div className={s.kicker}>
          <span className={s.channelLabel}>Channel {pad(number)}</span>
          <span className={s.tag}>Contact us</span>
        </div>
        <h2 className={s.intro}>{about.contactHeadline}</h2>
      </header>

      <div className={s.contact}>
        <a className={`${s.btn} ${s.btnSolid}`} href={`mailto:${email}`}>
          Email · {about.contact.email}
        </a>
        {about.contact.linkedin.map((l) => (
          <a key={l.url} className={s.btn} href={l.url} target="_blank" rel="noopener noreferrer">
            {l.label}
          </a>
        ))}
      </div>

      <section className={s.segment}>
        <h3 className={s.slate}>Or leave a message</h3>
        <form className={s.form} onSubmit={send}>
          <label className={s.field}>
            <span>Your name</span>
            <input value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" required />
          </label>
          <label className={s.field}>
            <span>Brand / company</span>
            <input value={brand} onChange={(e) => setBrand(e.target.value)} autoComplete="organization" />
          </label>
          <label className={`${s.field} ${s.fieldWide}`}>
            <span>What should we talk about?</span>
            <textarea value={message} onChange={(e) => setMessage(e.target.value)} rows={4} required />
          </label>
          <button type="submit" className={`${s.btn} ${s.btnSolid} ${s.formSend}`}>
            Send it <span aria-hidden="true">→</span>
          </button>
          <p className={s.formNote}>Opens your email app with the message ready to send.</p>
        </form>
      </section>
    </article>
  );
}
