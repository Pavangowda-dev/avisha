import { about } from '../../content';
import s from './Wordmark.module.css';

/**
 * The agency name. One component, used everywhere the name appears (chrome
 * nameplate, on-screen station bug), so the brand typeface is set in one place:
 *   - give `about.json → wordmark` an SVG path to use a drawn logo, or
 *   - change --font-brand (and friends) in styles/tokens.css to use a typeface.
 */
export function Wordmark({ className }: { className?: string }) {
  if (about.wordmark) {
    return (
      <span
        className={`${s.svg} ${className ?? ''}`}
        role="img"
        aria-label={about.brandName}
        style={{ maskImage: `url(${about.wordmark})`, WebkitMaskImage: `url(${about.wordmark})` }}
      />
    );
  }
  return <span className={`${s.text} ${className ?? ''}`}>{about.brandName}</span>;
}
