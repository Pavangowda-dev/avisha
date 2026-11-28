import { LazyMotion, domAnimation } from 'framer-motion';
import App from './App';

export function Root() {
  return (
    <LazyMotion features={domAnimation} strict>
      <App />
    </LazyMotion>
  );
}
