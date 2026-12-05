import s from './screens.module.css';

import { Wordmark } from '../components/Brand/Wordmark';

export function HomeChannel() {
  return (
    <div className={s.home}>
      <div className={s.homePortrait} aria-hidden="true" />
      <div className={s.bug} aria-hidden="true">
        <Wordmark />
      </div>
      <div className={s.lowerThird}>
        <div className={s.ltBar}>
          <h1 className={s.ltNames}>Hi, we are <em>Avika and Veeksha</em></h1>
        </div>
      </div>
    </div>
  );
}
