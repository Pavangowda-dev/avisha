import { about, pad } from '../content';
import { Wordmark } from '../components/Brand/Wordmark';
import { Mark, Photo } from './Placeholder';
import s from './screens.module.css';

/** CH 01: the two of them, live, with a broadcast lower-third. */
export function HomeChannel({ number }: { number: number }) {
  const [one, two] = about.names;
  return (
    <div className={s.home}>
      <Photo pic={about.homePhoto} ratio="auto" className={s.homePhoto} eager />

      <div className={s.bug} aria-hidden="true">
        <Mark src={about.logo} className={s.bugMark} />
        <Wordmark />
      </div>

      <div className={s.lowerThird}>
        <div className={s.ltTab}>
          <span className={s.liveDot} aria-hidden="true" />
          <span>Live</span>
          <span className={s.ltSep} aria-hidden="true">·</span>
          <span>CH {pad(number)}</span>
        </div>
        <div className={s.ltBar}>
          <h1 className={s.ltNames}>
            {one} <em>&amp;</em> {two}
          </h1>
          <p className={s.ltLine}>{about.tagline}</p>
        </div>
        <p className={s.ltHint}>
          <span className={s.hintWide}>Turn a dial on the set to tune in →</span>
          <span className={s.hintTall}>↓ Turn a dial below to tune in</span>
        </p>
      </div>
    </div>
  );
}
