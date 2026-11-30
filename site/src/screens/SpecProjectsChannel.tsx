import { about, pad, projects } from '../content';
import { navigate, useSubPage } from '../lib/route';
import { Carousel } from './Carousel';
import { Mark, Photo } from './Placeholder';
import { ProjectDetail } from './ProjectDetail';
import s from './screens.module.css';

/**
 * Spec Projects: a sliding panel of project cards. Opening a card shows the full
 * project, at its own link (#spec-projects/<slug>) so it can be shared and Back works.
 */
export function SpecProjectsChannel({ number }: { number: number }) {
  const sub = useSubPage();
  const open = (slug: string) => navigate(`#spec-projects/${slug}`);
  const i = projects.findIndex((p) => p.slug === sub);

  if (i >= 0) {
    return (
      <ProjectDetail
        project={projects[i]}
        index={i}
        total={projects.length}
        next={projects[(i + 1) % projects.length]}
        onBack={() => navigate('#spec-projects')}
        onOpen={open}
      />
    );
  }

  return (
    <article className={s.article}>
      <header className={s.head}>
        <div className={s.kicker}>
          <span className={s.channelLabel}>Channel {pad(number)}</span>
          <span className={s.tag}>Spec projects</span>
        </div>
        <h2 className={s.intro}>{about.projectsHeadline}</h2>
      </header>

      <Carousel label="Spec projects" perView={3}>
        {projects.map((p) => (
          <button key={p.slug} type="button" className={s.card} onClick={() => open(p.slug)} aria-label={`Open spec project: ${p.name}`}>
            <span className={s.cardMedia}>
              <Photo pic={p.cover} ratio="16 / 10" />
              <Mark src={p.logo} className={s.cardLogo} />
            </span>
            <span className={s.cardBody}>
              <span className={s.cardMeta}>
                {p.type === 'researched' ? 'Researched' : 'Worked on'} · {p.year}
              </span>
              <span className={s.cardName}>{p.name}</span>
              <span className={s.cardTitle}>{p.title}</span>
              <span className={s.cardCta}>
                Watch the case <span aria-hidden="true">→</span>
              </span>
            </span>
          </button>
        ))}
      </Carousel>
    </article>
  );
}
