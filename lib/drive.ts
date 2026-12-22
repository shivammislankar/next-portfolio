// One small loop per pinned stage. `render` gets smoothed progress (0 to 1) and the stage size,
// and only runs when one of them has changed.
export const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const range = (v: number, a: number, b: number) => clamp((v - a) / (b - a));
export const smooth = (t: number) => t * t * (3 - 2 * t);

export function drive(stage: HTMLElement, render: (p: number, w: number, h: number) => void) {
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const pin = stage.firstElementChild as HTMLElement;
  let p = -1;
  let last = "";
  let raf = 0;
  const frame = () => {
    raf = requestAnimationFrame(frame);
    const rect = stage.getBoundingClientRect();
    if (rect.bottom < 0 && p >= 0) return;
    const w = pin.clientWidth;
    const h = pin.clientHeight;
    const target = clamp(-rect.top / Math.max(1, rect.height - h));
    p = p < 0 || reduced.matches || Math.abs(target - p) < 0.0002 ? target : lerp(p, target, 0.14);
    const key = `${p}/${w}/${h}`;
    if (key === last) return;
    last = key;
    render(p, w, h);
  };
  frame();
  return () => cancelAnimationFrame(raf);
}
