import type { ReactNode } from 'react';
import { pad, type Brand } from '../content';
import { Mark, Photo } from './Placeholder';
import s from './screens.module.css';

function Segment({ label, children, wide }: { label: string; children: ReactNode; wide?: boolean }) {
  return (
    <section className={`${s.segment} ${wide ? s.segmentWide : ''}`}>
      <h3 className={s.slate}>{label}</h3>
      <div className={s.segBody}>{children}</div>
    </section>
  );
}

interface Props {
  brand: Brand;
  number: number;
  nextLabel: string;
  onNext: () => void;
}

/** A brand case study, laid out like a broadcast segment. */
export function BrandChannel({ brand, number, nextLabel, onNext }: Props) {
  const researched = brand.type === 'researched';
  return (
    <article className={s.article}>
      <header className={s.head}>
        <div className={s.kicker}>
          <span className={s.channelLabel}>Channel {pad(number)}</span>
          <span className={s.tag} data-type={brand.type}>
            {researched ? 'Researched' : 'Worked on'}
          </span>
        </div>
        <div className={s.titleRow}>
          <Mark src={brand.logo} className={s.brandMark} />
          <h2 className={s.title}>{brand.name}</h2>
        </div>
        <dl className={s.meta}>
          <div>
            <dt>Category</dt>
            <dd>{brand.category}</dd>
          </div>
          <div>
            <dt>Year</dt>
            <dd>{brand.year}</dd>
          </div>
          <div>
            <dt>Our role</dt>
            <dd>{brand.role}</dd>
          </div>
        </dl>
      </header>

      <Segment label="The brief">
        <p className={s.lede}>{brand.brief}</p>
      </Segment>

      <Segment label="What we looked at">
        <p>{brand.lookedAt}</p>
      </Segment>

      <Segment label="What we found" wide>
        <ol className={s.findings}>
          {brand.findings.map((f, i) => (
            <li key={i}>
              <span className={s.findNum} aria-hidden="true">
                {pad(i + 1)}
              </span>
              <p>{f}</p>
            </li>
          ))}
        </ol>
      </Segment>

      {brand.images.length > 0 && (
        <div className={s.gallery}>
          {brand.images.map((img, i) => (
            <figure key={i} className={s.figure}>
              <Photo pic={img} ratio="4 / 3" />
              {img.src && img.alt && <figcaption>{img.alt}</figcaption>}
            </figure>
          ))}
        </div>
      )}

      <Segment label={researched ? "What we'd do" : 'What we did'}>
        <p>{brand.recommendation}</p>
      </Segment>

      <Segment label="Outcome" wide>
        <blockquote className={s.quote}>
          <p>{brand.outcome}</p>
        </blockquote>
      </Segment>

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
