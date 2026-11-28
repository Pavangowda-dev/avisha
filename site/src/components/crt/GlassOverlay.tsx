import s from './crt.module.css';

/**
 * The curved glass in front of the phosphor: the window's reflection across
 * the bulge, a specular hot spot, the inner shading that reads as curvature,
 * and the corner vignette (top-most layer).
 */
export function GlassOverlay() {
  return (
    <>
      <span className={s.glass} aria-hidden="true">
        <span className={s.reflection} />
      </span>
      <span className={s.vignette} aria-hidden="true" />
    </>
  );
}
