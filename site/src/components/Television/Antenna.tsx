import s from './Antenna.module.css';

/** Rabbit ears: a bakelite dome with two telescoping chrome rods that sway a little. */
export function Antenna() {
  return (
    <div className={s.antenna} aria-hidden="true">
      <div className={`${s.rod} ${s.left}`}>
        <span className={s.seg1} />
        <span className={s.seg2} />
        <span className={s.seg3} />
        <span className={s.tip} />
      </div>
      <div className={`${s.rod} ${s.right}`}>
        <span className={s.seg1} />
        <span className={s.seg2} />
        <span className={s.seg3} />
        <span className={s.tip} />
      </div>
      <div className={s.dome}>
        <span className={s.collar} />
      </div>
    </div>
  );
}
