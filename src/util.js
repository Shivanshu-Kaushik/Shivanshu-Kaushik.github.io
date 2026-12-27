// Small pure helpers. No state, no styles, nothing shared between worlds at run time.
export const clamp = (v, a = 0, b = 1) => v < a ? a : v > b ? b : v;
export const lerp = (a, b, t) => a + (b - a) * t;
export const smooth = t => { t = clamp(t); return t * t * t * (t * (6 * t - 15) + 10); };
export const inOut = t => t < .5 ? 4 * t * t * t : 1 - ((-2 * t + 2) ** 3) / 2;
export const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
export const damp = (a, b, rate, dt) => lerp(a, b, 1 - Math.exp(-rate * dt));

// Eased scrolling that gives way the moment the visitor scrolls themselves.
export function makeGlide(el) {
  let raf = 0;
  const stop = () => { cancelAnimationFrame(raf); raf = 0; };
  for (const e of ['wheel', 'touchstart', 'pointerdown', 'keydown']) el.addEventListener(e, stop, { passive: true });
  const to = (y, ms) => {
    stop();
    const from = el.scrollTop, end = clamp(y, 0, el.scrollHeight - el.clientHeight), d = end - from;
    if (calm() || Math.abs(d) < 2) { el.scrollTop = end; return; }
    const span = ms ?? clamp(500 + Math.abs(d) / el.clientHeight * 170, 600, 2600), t0 = performance.now();
    const step = now => {
      const t = clamp((now - t0) / span);
      el.scrollTop = from + d * inOut(t);
      raf = t < 1 ? requestAnimationFrame(step) : 0;
    };
    raf = requestAnimationFrame(step);
  };
  return { to, stop };
}

// Turns "hold, travel, hold, travel" into scroll positions, and scroll back into where you are.
// stops: number of holds. hold and travel(i) are in screen heights.
export function makeTrack(stops, hold, travel) {
  const at = []; let y = 0;
  for (let i = 0; i < stops; i++) { at.push({ in: y, out: y + (typeof hold === 'function' ? hold(i) : hold) }); y = at[i].out + (i < stops - 1 ? travel(i) : 0); }
  return {
    total: y, at,
    // returns whole number i while holding at stop i, and i + eased fraction while travelling on
    read(v) {
      for (let i = 0; i < stops; i++) {
        if (v <= at[i].out || i === stops - 1) return { i, t: 0, hold: clamp((v - at[i].in) / (at[i].out - at[i].in)) };
        if (v < at[i + 1].in) return { i, t: (v - at[i].out) / (at[i + 1].in - at[i].out), hold: 1 };
      }
    },
    mid: i => (at[i].in * .65 + at[i].out * .35),
  };
}
export async function copyText(btn, text) {
  const was = btn.textContent;
  try { await navigator.clipboard.writeText(text); btn.textContent = 'Copied'; } catch { btn.textContent = 'Select the address above'; }
  setTimeout(() => { btn.textContent = was; }, 1800);
}
// Run something small when the browser has a free moment.
export const quiet = f => (self.requestIdleCallback ? requestIdleCallback(f, { timeout: 1500 }) : setTimeout(f, 60));
export const coarse = matchMedia('(pointer:coarse)').matches;
// A button that opens a panel. Escape, a press outside, or picking something closes it.
export function disclose(root, btn, panel) {
  const set = on => { if (on === !panel.hidden) return; panel.hidden = !on; btn.setAttribute('aria-expanded', on); if (on) (panel.querySelector('[aria-current]') || panel.querySelector('button')).focus({ preventScroll: true }); else if (panel.contains(root.activeElement) || !root.activeElement) btn.focus({ preventScroll: true }); };
  btn.setAttribute('aria-expanded', 'false'); btn.addEventListener('click', () => set(panel.hidden));
  root.addEventListener('keydown', e => { if (e.key === 'Escape' && !panel.hidden) { e.stopPropagation(); set(false); } });
  root.addEventListener('pointerdown', e => { if (!panel.hidden && !panel.contains(e.target) && !btn.contains(e.target)) set(false); });
  panel.addEventListener('click', e => { if (e.target.closest('button,a')) set(false); }); return set;
}
