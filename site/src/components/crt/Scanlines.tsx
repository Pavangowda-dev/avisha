import s from './crt.module.css';

/** Raster lines with a slow, uneven flicker, plus a drifting film of grain. */
export function Scanlines() {
  return (
    <>
      <span className={s.grain} aria-hidden="true" />
      <span className={s.scanlines} aria-hidden="true" />
    </>
  );
}
