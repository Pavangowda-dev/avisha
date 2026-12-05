import { projects } from '../content';
import { Mark } from './Placeholder';
import s from './spec-projects.module.css';

export function SpecProjectsChannel() {
  return (
    <section className={s.index} aria-labelledby="spec-projects-title">
      <h2 id="spec-projects-title">Spec projects</h2>
      <div className={s.grid}>
        {projects.map((project) => (
          <a key={project.slug} className={s.project} href={`#spec-projects/${project.slug}`}>
            <Mark src={project.logo} className={s.logo} />
            <span className={s.name}>{project.name}</span>
            <span aria-hidden="true">&rarr;</span>
          </a>
        ))}
      </div>
    </section>
  );
}
