import type { ReactNode } from 'react';
import { pad, type Project } from '../content';
import { Mark, Photo } from './Placeholder';
import s from './screens.module.css';

function Segment({ label, children }: { label: string; children: ReactNode }) {
  return (
    <section className={s.segment}>
      <h3 className={s.slate}>{label}</h3>
      <div className={s.segBody}>{children}</div>
    </section>
  );
}

interface Props {
  project: Project;
  /** position in the list, for the "Project 02 of 04" kicker */
  index: number;
  total: number;
  next: Project;
  onBack: () => void;
  onOpen: (slug: string) => void;
}

/** One spec project in full, laid out like a broadcast segment. */
export function ProjectDetail({ project, index, total, next, onBack, onOpen }: Props) {
  const researched = project.type === 'researched';
  return (
    <article className={s.article}>
      <button type="button" className={s.back} onClick={onBack}>
        <span aria-hidden="true">←</span> All spec projects
      </button>

      <header className={s.head}>
        <div className={s.kicker}>
          <span className={s.channelLabel}>
            Spec project {pad(index + 1)} / {pad(total)}
          </span>
          <span className={s.tag} data-type={project.type}>
            {researched ? 'Researched' : 'Worked on'}
          </span>
        </div>
        <div className={s.titleRow}>
          <Mark src={project.logo} className={s.brandMark} />
          <h2 className={s.title}>{project.name}</h2>
        </div>
        <p className={s.lede}>{project.title}</p>
        <dl className={s.meta}>
          <div>
            <dt>Category</dt>
            <dd>{project.category}</dd>
          </div>
          <div>
            <dt>Year</dt>
            <dd>{project.year}</dd>
          </div>
          <div>
            <dt>Our role</dt>
            <dd>{project.role}</dd>
          </div>
        </dl>
      </header>

      <Photo pic={project.cover} ratio="16 / 9" />

      <Segment label="The brief">
        <p className={s.lede}>{project.brief}</p>
      </Segment>

      <Segment label="What we looked at">
        <p>{project.lookedAt}</p>
      </Segment>

      <Segment label="What we found">
        <ol className={s.findings}>
          {project.findings.map((f, i) => (
            <li key={i}>
              <span className={s.findNum} aria-hidden="true">
                {pad(i + 1)}
              </span>
              <p>{f}</p>
            </li>
          ))}
        </ol>
      </Segment>

      {project.images.length > 0 && (
        <div className={s.gallery}>
          {project.images.map((img, i) => (
            <figure key={i} className={s.figure}>
              <Photo pic={img} ratio="4 / 3" />
              {img.src && img.alt && <figcaption>{img.alt}</figcaption>}
            </figure>
          ))}
        </div>
      )}

      <Segment label={researched ? "What we'd do" : 'What we did'}>
        <p>{project.recommendation}</p>
      </Segment>

      <Segment label="Outcome">
        <blockquote className={s.quote}>
          <p>{project.outcome}</p>
        </blockquote>
      </Segment>

      <footer className={`${s.foot} ${s.footSplit}`}>
        <button type="button" className={s.back} onClick={onBack}>
          <span aria-hidden="true">←</span> All spec projects
        </button>
        {total > 1 && (
          <button type="button" className={s.next} onClick={() => onOpen(next.slug)}>
            <span className={s.nextLabel}>Next project</span>
            <span className={s.nextName}>
              {next.name} <span aria-hidden="true">→</span>
            </span>
          </button>
        )}
      </footer>
    </article>
  );
}
