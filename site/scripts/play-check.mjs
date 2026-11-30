// Dev helper: plays Signal Hunt end to end (sweeps the tuner, homes in on the strongest
// signal, waits for the lock) and screenshots each stage.  node scripts/play-check.mjs
import { chromium } from 'playwright-core';

const browser = await chromium.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe' });
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
const errors = [];
page.on('pageerror', (e) => errors.push(e.message));
await page.goto('http://localhost:5173/#play');
await page.waitForTimeout(3500);
await page.screenshot({ path: 'shots/play-intro.png' });
await page.getByRole('button', { name: /start tuning/i }).click();
await page.waitForTimeout(300);

const setValue = (v) =>
  page.evaluate((v) => {
    const el = document.querySelector('input[type=range]');
    const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set;
    setter.call(el, String(v));
    el.dispatchEvent(new Event('input', { bubbles: true }));
  }, v);
const bars = () => page.evaluate(() => document.querySelectorAll('[role=img][aria-label^="Signal strength"] [data-on]').length);

await setValue(20);
await page.waitForTimeout(120);
await page.screenshot({ path: 'shots/play-tuning.png' });

for (let round = 0; round < 3; round++) {
  let best = 0;
  let bestV = 0;
  for (let v = 0; v <= 100; v += 2) {
    await setValue(v);
    const b = await bars();
    if (b > best) [best, bestV] = [b, v];
  }
  // home in: the lock window is ±1.6, so step finely around the best coarse spot
  let locked = false;
  for (let v = bestV - 3; v <= bestV + 3 && !locked; v += 0.5) {
    await setValue(v);
    await page.waitForTimeout(800);
    locked = await page.getByRole('button', { name: /next signal|see your time/i }).isVisible().catch(() => false);
  }
  console.log(`round ${round + 1}: best bars ${best} near ${bestV}, locked: ${locked}`);
  if (round === 0) await page.screenshot({ path: 'shots/play-locked.png' });
  if (!locked) break;
  await page.getByRole('button', { name: /next signal|see your time/i }).click();
  await page.waitForTimeout(200);
}
await page.screenshot({ path: 'shots/play-done.png' });
console.log('result:', await page.locator('p', { hasText: /signals in/i }).first().textContent().catch(() => 'n/a'));
console.log('errors:', errors);
await browser.close();
