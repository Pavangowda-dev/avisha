import { mockups, pad } from '../content';
import { navigate, useSubPage } from '../lib/route';
import { Carousel } from './Carousel';
import { Photo } from './Placeholder';
import s from './screens.module.css';

/** Mock-ups: a sliding gallery; opening one shows it large, with its caption (#mock-ups/<n>). */
export function MockupsChannel({ number }: { number: number }) {
  const sub = useSubPage();
  const items = mockups.items;
  const i = sub ? Number(sub) - 1 : -1;
  const show = (n: number) => navigate(`#mock-ups/${((n + items.length) % items.length) + 1}`);

  if (i >= 0 && i < items.length) {
    const m = items[i];
    return (
      <article className={s.article}>
        <button type="button" className={s.back} onClick={() => navigate('#mock-ups')}>
          <span aria-hidden="true">←</span> All mock-ups
        </button>
        <header className={s.head}>
          <div className={s.kicker}>
            <span className={s.channelLabel}>
              Mock-up {pad(i + 1)} / {pad(items.length)}
            </span>
            <span className={s.tag}>{m.brand}</span>
          </div>
          <h2 className={s.title}>{m.title}</h2>
        </header>
        <Photo pic={m} ratio="4 / 3" eager />
        <p className={s.lede}>{m.caption}</p>
        <footer className={`${s.foot} ${s.footSplit}`}>
          <button type="button" className={s.back} onClick={() => show(i - 1)}>
            <span aria-hidden="true">←</span> Previous
          </button>
          <button type="button" className={s.next} onClick={() => show(i + 1)}>
            <span className={s.nextLabel}>Next mock-up</span>
            <span className={s.nextName}>
              {items[(i + 1) % items.length].title} <span aria-hidden="true">→</span>
            </span>
          </button>
        </footer>
      </article>
    );
  }

  return (
    <article className={s.article}>
      <header className={s.head}>
        <div className={s.kicker}>
          <span className={s.channelLabel}>Channel {pad(number)}</span>
          <span className={s.tag}>Mock-ups</span>
        </div>
        <h2 className={s.intro}>{mockups.headline}</h2>
      </header>

      <Carousel label="Mock-ups" perView={2} intervalMs={3200}>
        {items.map((m, n) => (
          <button key={n} type="button" className={s.card} onClick={() => show(n)} aria-label={`View mock-up: ${m.title}`}>
            <span className={s.cardMedia}>
              <Photo pic={m} ratio="4 / 3" />
            </span>
            <span className={s.cardBody}>
              <span className={s.cardMeta}>{m.brand}</span>
              <span className={s.cardName}>{m.title}</span>
            </span>
          </button>
        ))}
      </Carousel>
    </article>
  );
}
