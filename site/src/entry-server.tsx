import { renderToString } from 'react-dom/server';
import { Root } from './Root';

/** Used at build time only (scripts/prerender.mjs): the set, switched off, as static HTML. */
export function render(): string {
  return renderToString(<Root />);
}
