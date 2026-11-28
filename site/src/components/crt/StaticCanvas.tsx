import { useEffect, useRef } from 'react';
import s from './crt.module.css';

const W = 160;
const H = 120;

/**
 * Analog snow: a 160×120 canvas of random greys repainted every frame, scaled up
 * with pixelated rendering. A few rows per frame get a brighter, sheared streak
 * (the tearing of a set that has lost sync). The loop runs only while `active`.
 */
export function StaticCanvas({ active }: { active: boolean }) {
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!active) return;
    const c = canvas.current;
    const g = c?.getContext('2d', { alpha: false });
    if (!c || !g) return;
    const img = g.createImageData(W, H);
    const px = new Uint32Array(img.data.buffer);
    let raf = 0;
    let band = Math.random() * H;

    const draw = () => {
      band = (band + 7 + Math.random() * 3) % H;
      for (let y = 0; y < H; y++) {
        const d = Math.abs(y - band);
        const lift = d < 10 ? (10 - d) * 9 : 0; // the bright rolling bar
        const tear = Math.random() < 0.035 ? 70 : 0; // a hot streak
        const base = 30 + lift + tear;
        const row = y * W;
        for (let x = 0; x < W; x++) {
          let v = base + Math.random() * 190;
          if (v > 255) v = 255;
          const n = v | 0;
          px[row + x] = 0xff000000 | (n << 16) | (n << 8) | n;
        }
      }
      g.putImageData(img, 0, 0);
      c.style.transform = `translate3d(${(Math.random() - 0.5) * 2.4}%, ${(Math.random() - 0.5) * 1.2}%, 0) scale(1.04)`;
      raf = requestAnimationFrame(draw);
    };
    draw();
    return () => cancelAnimationFrame(raf);
  }, [active]);

  return (
    <div className={s.static} data-active={active || undefined} aria-hidden="true">
      <canvas ref={canvas} width={W} height={H} className={s.snow} />
      <span className={s.roll} />
    </div>
  );
}
