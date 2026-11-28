// Dev helper: screenshots the set at desktop and phone sizes using the locally
// installed Chrome (no browser download).  node scripts/shoot.mjs [hash] [wait-ms] [suffix]
import { chromium } from 'playwright-core';
import { mkdirSync } from 'node:fs';

const url = process.env.URL ?? 'http://localhost:5173/';
const hash = process.argv[2] ?? '';
const wait = Number(process.argv[3] ?? 2200);
const suffix = process.argv[4] ?? '';
const sizes = (process.env.SIZES ?? '1440x900,390x844').split(',');
const exe = process.env.CHROME ?? 'C:/Program Files/Google/Chrome/Application/chrome.exe';

mkdirSync('shots', { recursive: true });
const browser = await chromium.launch({ executablePath: exe });
for (const size of sizes) {
  const [w, h] = size.split('x').map(Number);
  const mobile = w < 700;
  const page = await browser.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: mobile ? 2 : 1, isMobile: mobile, hasTouch: mobile });
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
  await page.goto(url + hash);
  await page.waitForTimeout(wait);
  if (process.env.ACTION) await eval(`(async () => { ${process.env.ACTION} })()`);
  const name = `shots/${size}${hash.replace('#', '-')}${suffix}.png`;
  await page.screenshot({ path: name });
  const overflow = await page.evaluate(() => ({ sw: document.documentElement.scrollWidth, sh: document.documentElement.scrollHeight, w: innerWidth, h: innerHeight, tv: document.querySelector('section')?.getBoundingClientRect().toJSON() }));
  console.log(name, JSON.stringify(overflow), errors.length ? 'ERRORS: ' + errors.join(' | ') : '');
  await page.close();
}
await browser.close();
