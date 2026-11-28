/* Timings are defined once, in styles/tokens.css, and read here so JS timers and
   CSS animations always agree. */
const fallback: Record<string, number> = {
  '--t-static': 450,
  '--t-swap': 140,
  '--t-readout': 2000,
  '--t-power-on': 1150,
  '--t-power-off': 700,
  '--t-afterglow': 1400,
};

export function ms(token: string): number {
  if (typeof window === 'undefined') return fallback[token] ?? 0;
  const raw = getComputedStyle(document.documentElement).getPropertyValue(token).trim();
  const n = parseFloat(raw);
  if (Number.isNaN(n)) return fallback[token] ?? 0;
  return raw.endsWith('ms') ? n : raw.endsWith('s') ? n * 1000 : n;
}
