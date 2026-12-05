import { LazyMotion, domAnimation } from 'framer-motion';
import App from './App';
import { projects } from './content';
import { useRouteHash } from './lib/route';
import { ProjectDetail } from './screens/ProjectDetail';

export function Root() {
  const hash = useRouteHash();
  const projectIndex = projects.findIndex(({ slug }) => hash === `#spec-projects/${slug}`);

  return (
    <LazyMotion features={domAnimation} strict>
      {projectIndex >= 0 ? (
        <ProjectDetail
          key={hash}
          project={projects[projectIndex]}
          next={projects[(projectIndex + 1) % projects.length]}
        />
      ) : (
        <App />
      )}
    </LazyMotion>
  );
}
