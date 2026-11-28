// Bakes the procedural textures (SVG feTurbulence) into small WebP files in
// public/textures/, so the browser shows plain images instead of running
// noise filters on every load.  Re-run after tweaking:  node scripts/bake-textures.mjs
import { chromium } from 'playwright-core';
import { mkdirSync, writeFileSync } from 'node:fs';

const W = 1280;
const H = 1000;
const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
<filter id="walnut" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB">
  <feTurbulence type="fractalNoise" baseFrequency="0.0025 0.018" numOctaves="2" seed="11" result="figure"/>
  <feTurbulence type="fractalNoise" baseFrequency="0.0022 0.19" numOctaves="3" seed="4" result="grain"/>
  <feDisplacementMap in="grain" in2="figure" scale="34" xChannelSelector="R" yChannelSelector="G" result="warped"/>
  <feColorMatrix in="warped" type="matrix" values="2 0 0 0 -0.5  2 0 0 0 -0.5  2 0 0 0 -0.5  0 0 0 0 1"/>
  <feComponentTransfer>
    <feFuncR type="table" tableValues="0.36 0.43 0.50 0.56 0.52 0.58 0.62 0.57 0.60 0.53 0.47 0.40"/>
    <feFuncG type="table" tableValues="0.17 0.20 0.24 0.28 0.26 0.30 0.32 0.29 0.31 0.27 0.23 0.19"/>
    <feFuncB type="table" tableValues="0.07 0.08 0.10 0.12 0.11 0.13 0.15 0.13 0.14 0.12 0.10 0.08"/>
  </feComponentTransfer>
</filter>
<filter id="pores" x="0" y="0" width="100%" height="100%">
  <feTurbulence type="fractalNoise" baseFrequency="0.35 0.012" numOctaves="2" seed="2"/>
  <feColorMatrix values="0 0 0 0 0.12  0 0 0 0 0.06  0 0 0 0 0.02  0 0 0 -9 5.2"/>
</filter>
<rect x="-60" y="-60" width="${W + 120}" height="${H + 120}" filter="url(#walnut)"/>
<rect width="100%" height="100%" filter="url(#pores)" opacity="0.16"/>
</svg>`;

const noise = (w, h, freq, octaves, matrix) => `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}">
<filter id="n" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="${freq}" numOctaves="${octaves}" stitchTiles="stitch"/><feColorMatrix values="${matrix}"/></filter>
<rect width="100%" height="100%" filter="url(#n)"/></svg>`;

// late-afternoon window light: six mullioned panes, skewed across the wall, blurred
const panes = [];
for (let r = 0; r < 2; r++) for (let c = 0; c < 3; c++) panes.push(`<rect x="${c * 250}" y="${r * 330}" width="215" height="295" fill="url(#pane)"/>`);
const windowLight = `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="500" viewBox="0 0 1600 1000">
<defs>
  <linearGradient id="pane" x1="0" y1="0" x2="0.2" y2="1"><stop offset="0.1" stop-color="#fff9e8"/><stop offset="0.7" stop-color="#fff0ce" stop-opacity="0.8"/><stop offset="1" stop-color="#ffecc4" stop-opacity="0"/></linearGradient>
  <radialGradient id="bounce"><stop offset="0" stop-color="#ffeec8" stop-opacity="0.5"/><stop offset="1" stop-color="#ffeec8" stop-opacity="0"/></radialGradient>
  <filter id="soft" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="22"/></filter>
</defs>
<ellipse cx="420" cy="260" rx="760" ry="560" fill="url(#bounce)"/>
<g filter="url(#soft)" opacity="0.62"><g transform="translate(-260 -380) rotate(-14) skewX(-38)">${panes.join('')}</g></g>
</svg>`;

const jobs = [
  // CRT grain (greyscale, overlaid on the picture)
  { out: 'grain.webp', svg: noise(200, 200, '1.1', 2, '0.33 0.33 0.33 0 0  0.33 0.33 0.33 0 0  0.33 0.33 0.33 0 0  0 0 0 0 1'), w: 200, h: 200, q: 0.75 },
];

const browser = await chromium.launch({ executablePath: process.env.CHROME ?? 'C:/Program Files/Google/Chrome/Application/chrome.exe' });
const page = await browser.newPage();
mkdirSync('public/textures', { recursive: true });
for (const job of jobs) {
  const dataUrl = await page.evaluate(
    async ({ svg, w, h, q }) => {
      const img = new Image();
      img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
      await img.decode();
      const c = document.createElement('canvas');
      c.width = w;
      c.height = h;
      c.getContext('2d').drawImage(img, 0, 0);
      return c.toDataURL('image/webp', q);
    },
    job,
  );
  const buf = Buffer.from(dataUrl.split(',')[1], 'base64');
  writeFileSync('public/textures/' + job.out, buf);
  console.log('public/textures/' + job.out, (buf.length / 1024).toFixed(0) + ' KB');
}
await browser.close();
