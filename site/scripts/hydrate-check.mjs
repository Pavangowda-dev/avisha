// Dev helper: loads the production preview and reports console errors (e.g. hydration mismatches).
import { chromium } from 'playwright-core';
const browser = await chromium.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe' });
for (const hash of ['', '#spec-projects', '#spec-projects/brand-two', '#mock-ups/3', '#contact', '#play', '#about']) {
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  const msgs = [];
  page.on('console', (m) => (m.type() === 'error' || m.type() === 'warning') && msgs.push(m.text().slice(0, 200)));
  page.on('pageerror', (e) => msgs.push('PAGEERROR ' + e.message));
  await page.goto('http://localhost:4173/' + hash);
  await page.waitForTimeout(2400);
  const state = await page.evaluate(() => ({
    power: document.querySelector('[data-power]')?.getAttribute('data-power'),
    pressed: [...document.querySelectorAll('[aria-pressed="true"]')].map((b) => b.getAttribute('aria-label')),
  }));
  console.log(hash || '(home)', JSON.stringify(state), msgs.length ? msgs : 'no errors');
  await page.close();
}
await browser.close();
