import { clamp, drive, lerp, range, smooth } from "./drive";

// Cards wait in "Up next". One by one they are picked up, worked on and put in "Done".
// Cards marked data-stays remain in progress, and an empty slot opens for the next project.
export function startBoard(stage: HTMLElement) {
  const all = <T extends HTMLElement>(s: string) => Array.from(stage.querySelectorAll<T>(s));
  const board = stage.querySelector<HTMLElement>("[data-board]")!;
  const lanes = all("[data-lane]");
  const cards = all("[data-card]");
  const next = stage.querySelector<HTMLElement>("[data-next]")!;
  const when = stage.querySelector<HTMLElement>("[data-when]")!;
  const counts = all("[data-count]");
  const n = cards.length;
  const TILT = [-2.4, 1.8, -1.6, 2.2, -1.8, 2, 1.6];
  const stays = cards.map((c) => "stays" in c.dataset);
  // Place in the "In progress" and "Done" stacks, counted from the cards before this one.
  const workSlot = cards.map((_, i) => stays.slice(0, i).filter(Boolean).length);
  const doneSlot = cards.map((_, i) => i - workSlot[i]);
  const inWork = Math.max(...workSlot) + 1;
  const inDoneMax = stays.filter((s) => !s).length;

  return drive(stage, (p, w) => {
    const phone = w < 700;
    const u = range(p, 0.04, 0.9) * (n - 1 + 0.9);
    const b = board.getBoundingClientRect();
    const box = lanes.map((l) => {
      const r = l.getBoundingClientRect();
      return { x: r.left - b.left, y: r.top - b.top, w: r.width, h: r.height };
    });
    const pad = phone ? 10 : 16;
    const top = phone ? 34 : 54;
    const ch = cards[0].offsetHeight;
    const step = (lane: number, count: number) =>
      Math.min(ch + 12, (box[lane].h - top - ch - pad) / Math.max(1, count - 1));

    const enter = cards.map((_, i) => smooth(range(u, i + 0.05, i + 0.5)));
    const leave = cards.map((_, i) => (stays[i] ? 0 : smooth(range(u, i + 1, i + 1.45))));
    const gone = enter.reduce((a, b2) => a + b2, 0);

    cards.forEach((card, i) => {
      const wait = { x: box[0].x + pad, y: box[0].y + top + Math.max(0, i - gone + enter[i]) * step(0, n) };
      const work = { x: box[1].x + pad, y: box[1].y + top + (phone ? 0 : 6) + workSlot[i] * (step(1, inWork) + (phone ? 0 : 12)) };
      const done = { x: box[2].x + pad, y: box[2].y + top + doneSlot[i] * step(2, inDoneMax) };
      const e = enter[i];
      const l = leave[i];
      const lift = Math.sin(e * Math.PI) + Math.sin(l * Math.PI);
      const x = lerp(lerp(wait.x, work.x, e), done.x, l);
      const y = lerp(lerp(wait.y, work.y, e), done.y, l) - lift * (phone ? 0 : 26);
      const held = clamp(e - l);
      const turn = (TILT[i] ?? 0) * held * (phone ? 0.5 : 1) + lift * 3;
      const grow = 1 + held * (phone ? 0 : 0.07);
      card.style.transform = `translate3d(${x}px,${y}px,0) rotate(${turn}deg) scale(${grow})`;
      // In a tight stack only the front card shows its details.
      const behind = e < 0.5 ? i < n - 1 : l > 0.5 && leave.some((v, k) => k > i && v > 0.5);
      card.toggleAttribute("data-behind", behind && step(e < 0.5 ? 0 : 2, e < 0.5 ? n : inDoneMax) < ch * 0.72);
      card.style.zIndex = String(lift > 0.02 ? 20 : i + 1);
    });

    const active = clamp(Math.floor(u + 0.6), 0, n) - 1;
    const text = active < 0 ? "" : cards[Math.min(active, n - 1)].dataset.date ?? "";
    if (when.textContent !== text) when.textContent = text;
    const last = smooth(range(u, n - 0.75, n - 0.3));
    next.style.opacity = String(last);
    next.style.visibility = last === 0 ? "hidden" : "visible";
    next.style.transform = `translate3d(${box[0].x + pad}px,${box[0].y + top + (1 - last) * 40}px,0)`;

    const inDone = leave.filter((v) => v > 0.5).length;
    const started = enter.filter((v) => v > 0.5).length;
    [n - started, started - inDone, inDone].forEach((c, i) => {
      if (counts[i].textContent !== String(c)) counts[i].textContent = String(c);
    });
  });
}
