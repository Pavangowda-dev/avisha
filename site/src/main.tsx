import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';

import '@fontsource/instrument-serif/latin-400.css';
import '@fontsource/instrument-serif/latin-400-italic.css';
import '@fontsource/dm-sans/latin-400.css';
import '@fontsource/dm-sans/latin-500.css';
import '@fontsource/space-mono/latin-400.css';
import '@fontsource/space-mono/latin-700.css';
import '@fontsource/vt323/latin-400.css';
import './styles/global.css';

import { Root } from './Root';

const el = document.getElementById('root')!;
const app = (
  <StrictMode>
    <Root />
  </StrictMode>
);

// The production build ships the set prerendered (switched off), so it paints
// before any JavaScript runs; hydrate it. In dev the root is empty.
if (el.hasChildNodes()) hydrateRoot(el, app);
else createRoot(el).render(app);
