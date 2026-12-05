import { useEffect, useRef, type ReactNode } from 'react';
import { pad, type Project } from '../content';
import { Mark, Photo } from './Placeholder';
import s from './screens.module.css';
import styles from './spec-projects.module.css';

function Segment({ label, children }: { label: string; children: ReactNode }) {
  return (
    <section className={s.segment}>
      <h2 className={s.slate}>{label}</h2>
      <div className={s.segBody}>{children}</div>
    </section>
  );
}

export function ProjectDetail({ project, next }: { project: Project; next: Project }) {
  const heading = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    heading.current?.focus({ preventScroll: true });
  }, []);

  const researched = project.type === 'researched';
  const images = project.images.filter((image) => image.src);

  return (
    <main className={styles.detail} aria-labelledby="project-title">
      <article className={`${s.article} ${styles.caseStudy}`}>
        <a className={s.back} href="#spec-projects">
          <span aria-hidden="true">&larr;</span> All spec projects
        </a>

        <header className={s.head}>
          <div className={s.kicker}>
            <span className={s.tag} data-type={project.type}>
              {researched ? 'Researched' : 'Worked on'}
            </span>
          </div>
          <div className={s.titleRow}>
            <Mark src={project.logo} className={s.brandMark} />
            <h1 id="project-title" ref={heading} tabIndex={-1} className={s.title}>
              {project.name}
            </h1>
          </div>
          <p className={s.lede}>{project.title}</p>
          <dl className={s.meta}>
            <div><dt>Category</dt><dd>{project.category}</dd></div>
            <div><dt>Year</dt><dd>{project.year}</dd></div>
            <div><dt>Our role</dt><dd>{project.role}</dd></div>
          </dl>
        </header>

        {project.cover.src && <Photo pic={project.cover} ratio="16 / 9" eager />}

        <Segment label="The brief">
          <p className={s.lede}>{project.brief}</p>
        </Segment>

        <Segment label="What we looked at">
          <p>{project.lookedAt}</p>
        </Segment>

        <Segment label="What we found">
          <ol className={s.findings}>
            {project.findings.map((finding, index) => (
              <li key={index}>
                <span className={s.findNum} aria-hidden="true">{pad(index + 1)}</span>
                <p>{finding}</p>
              </li>
            ))}
          </ol>
        </Segment>

        {images.length > 0 && (
          <div className={s.gallery}>
            {images.map((image, index) => (
              <figure key={index} className={s.figure}>
                <Photo pic={image} ratio="4 / 3" />
                {image.alt && <figcaption>{image.alt}</figcaption>}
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

        <footer className={s.foot}>
          <a className={s.next} href={`#spec-projects/${next.slug}`}>
            <span className={s.nextLabel}>Next project</span>
            <span className={s.nextName}>
              {next.name} <span aria-hidden="true">&rarr;</span>
            </span>
          </a>
        </footer>
      </article>
    </main>
  );
}
