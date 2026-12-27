// What stands round the folded pieces: the pop-up journey from Mysuru to Noida, and the small props beside each project.
// Colours: 0 white, 1 red, 2 ink, 3 the blue of the shadows.
import { mix, clip, ease } from './fold-paper.js';
const PI = Math.PI, rect = (a, b, c, d) => [[a, b], [a, d], [c, d], [c, b]];
const dome = (x, y, rx, ry, n = 9) => Array.from({ length: n + 1 }, (_, i) => [x - rx * Math.cos(PI * i / n), y + ry * Math.sin(PI * i / n)]);
const arch = (x, y, w, h) => [[x + w / 2, y], [x - w / 2, y], ...dome(x, y + h - w / 2, w / 2, w / 2, 6)];
// a cut-out hinged on its foot. a: how far it has risen. depth: how far in front of the fold it stands. off: just above another piece
const standing = (o, x, z, turn, k, a) => { const c = Math.cos(turn), s = Math.sin(turn), ca = Math.cos(a), sa = Math.sin(a); return (pts, col = 0, depth = 0, off = 0, tone = 1, uv = null) => { if (uv) { pts = [...pts].reverse(); uv = [...uv].reverse(); } o.poly(pts.map(([u, h]) => { const y = h * k * sa + off * ca + .01 + depth * .01, d = depth * k - h * k * ca + off * sa; return [x + u * k * c + d * s, y, z - u * k * s + d * c]; }), uv, col, col, uv ? 1 : 0, tone); }; };
export const lying = (o, x, z, w, h, turn, y, col = 0, uv = null, tone = 1) => { const c = Math.cos(turn), s = Math.sin(turn); o.poly([[-w / 2, -h / 2], [-w / 2, h / 2], [w / 2, h / 2], [w / 2, -h / 2]].map(([u, v]) => [x + u * c + v * s, y, z - u * s + v * c]), uv, col, uv ? 0 : col, uv ? 1 : 0, tone); };
const at = (u0, v0, u1, v1) => [[u0, v0], [u0, v1], [u1, v1], [u1, v0]];

function mysuru(o, x, z, k, a) {
  const p = standing(o, x, z, .16, k, a), b = .012;
  // behind: the long wings, their towers and the big gold dome, here in red
  p(rect(-1.75, 0, 1.75, 1.02), 0, -.55, 0, .93); for (const t of [-1.75, 1.75, -.86, .86]) { p(rect(t - .16, 0, t + .16, 1.34), 0, -.55, b, .97); p(dome(t, 1.34, .2, .27), 1, -.55, b); p(rect(t - .012, 1.6, t + .012, 1.78), 2, -.55, b); }
  p(rect(-.5, 0, .5, 1.62), 0, -.55, b * 2); p(rect(-.27, 1.62, .27, 1.98), 0, -.55, b * 2); p(dome(0, 1.98, .37, .5, 12), 1, -.55, b * 3); p(rect(-.015, 2.46, .015, 2.74), 2, -.55, b * 3); p([[.015, 2.74], [.015, 2.58], [.24, 2.66]], 1, -.55, b * 3);
  for (const t of [-.16, 0, .16]) p(arch(t, 1.68, .09, .22), 2, -.55, b * 3); p(arch(0, .5, .42, .82), 2, -.55, b * 3); for (const t of [-1.5, -1.24, -.98 + .42, 1.24, 1.5]) Math.abs(t) > .6 && p(arch(t, .46, .15, .4), 2, -.55, b); for (const t of [-1.14, 1.14]) p(arch(t, .46, .13, .4), 2, -.55, b * 2);
  // in front: the arcade, and palms at both ends
  p(rect(-1.55, 0, 1.55, .44), 0, .1); p(rect(-1.6, .44, 1.6, .5), 1, .1, b); for (let i = -5; i < 6; i++) if (i) p(arch(i * .26, 0, .15, .33), 2, .1, b); p(arch(0, 0, .22, .4), 1, .1, b);
  for (const [t, h, d] of [[-2.02, 1.12, .12], [2.06, .92, .3], [-2.32, .74, .4]]) { p([[t - .035, 0], [t - .02, h], [t + .02, h], [t + .035, 0]], 2, d); for (let i = 0; i < 6; i++) { const g = -.35 + i * .77, r = .36, u = [Math.cos(g), Math.sin(g)]; p([[t, h], [t + u[0] * r * .5 - u[1] * .075, h + u[1] * r * .5 + u[0] * .075 + .05], [t + u[0] * r, h + u[1] * r - .07], [t + u[0] * r * .5 + u[1] * .05, h + u[1] * r * .5 - u[0] * .05]], 3, d, b * (i % 2 + 1)); } }
}
function noida(o, x, z, k, a, train) {
  const p = standing(o, x, z, -.14, k, a), b = .012, win = (x0, y0, x1, y1, nx, ny, d, off, lit) => { const w = (x1 - x0) / nx, h = (y1 - y0) / ny; for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) p(rect(x0 + (i + .22) * w, y0 + (j + .25) * h, x0 + (i + .78) * w, y0 + (j + .75) * h), lit && lit(i, j) ? 1 : 2, d, off); };
  p([[-1.62, 0], [-1.62, 1.95], [-.98, 2.2], [-.98, 0]], 0, -.6, 0, .92); win(-1.56, .55, -1.04, 1.9, 3, 6, -.6, b, (i, j) => (i * 5 + j * 3) % 7 === 0);
  p([[-.1, 0], [-.1, 2.95], [.34, 3.2], [.68, 2.95], [.68, 0]], 0, -.6, 0, .96); win(-.02, .6, .6, 2.85, 3, 9, -.6, b, (i, j) => (i * 3 + j * 5) % 11 === 0); p(rect(.33, 3.15, .355, 3.55), 2, -.6);
  p(rect(1.12, 0, 1.74, 1.86), 0, -.6, 0, .92); win(1.18, .5, 1.68, 1.78, 3, 5, -.6, b, (i, j) => (i + j * 3) % 8 === 1);
  p(rect(-1.05, 0, -.28, 1.62), 1, -.2); win(-.98, .55, -.35, 1.54, 3, 4, -.2, b); p([[.62, 0], [.62, 1.42], [1.3, 1.2], [1.3, 0]], 0, -.2); win(.69, .5, 1.23, 1.14, 3, 3, -.2, b, (i, j) => i === 1 && j === 1);
  // the metro runs in front, on its own track
  for (let i = -2; i < 3; i++) p([[i * .82 - .05, 0], [i * .82 - .05, .4], [i * .82 + .05, .4], [i * .82 + .05, 0]], 0, .2, 0, .9); p(rect(-2.1, .38, 2.1, .46), 0, .2, b); p(rect(-2.1, .36, 2.1, .385), 2, .2, b * 2);
  const t = mix(-3.1, -.1, train); for (let i = 0; i < 3; i++) { const u = t + i * .62, l = Math.max(-2.1, u), r = Math.min(2.1, u + .58); if (r - l < .06) continue; p(rect(l, .47, r, .76), 0, .2, b * 2); p(rect(l, .47, r, .52), 1, .2, b * 3); for (let j = 0; j < 3; j++) { const w = u + .07 + j * .16; w > -2.1 && w + .11 < 2.1 && p(rect(w, .58, w + .11, .7), 2, .2, b * 3); } }
}
const pin = (o, x, z, k, a, col) => { const p = standing(o, x, z, 0, k, a), R = .3, y = .95, n = 14; p([[0, 0], ...Array.from({ length: n + 1 }, (_, i) => { const g = PI * 1.17 - PI * 1.34 * i / n; return [Math.cos(g) * R, y + Math.sin(g) * R]; })], col); p(Array.from({ length: 12 }, (_, i) => [Math.cos(i * PI / 6) * .115, y + Math.sin(i * PI / 6) * .115]), col ? 0 : 2, 0, .012); };

// ---------- the journey ----------
export const DAYS = 136;   // 3 August to 16 December 2026, both included
export const STAGES = [[.24, 'Agentic AI stream'], [.52, 'Capstone: AI Invoice Auditor'], [.8, 'Training complete']];
const WAY = { wide: { a: [-4.75, .1], b: [4.85, -.8], k: 1.38, p: .74, r: [[-3.5, 2.75], [-1.4, 4.7], [-.6, -2.6], [3.1, 2.35]] }, tall: { a: [-1.05, 3.1], b: [1.2, -3], k: .93, p: .52, r: [[.6, 5], [4.4, 2.4], [-4.2, 1.3], [-.5, -1.35]] } };
const LEAVE = .05, LAND = .88;   // the plane waits, flies, and is down before you scroll on
export const travelled = h => clip((h - LEAVE) / (LAND - LEAVE));
export function way(tall) { const { r, p } = WAY[tall ? 'tall' : 'wide'], n = 120, B = t => [0, 1].map(j => (1 - t) ** 3 * r[0][j] + 3 * t * (1 - t) ** 2 * r[1][j] + 3 * t * t * (1 - t) * r[2][j] + t ** 3 * r[3][j]), raw = Array.from({ length: 401 }, (_, i) => B(i / 400)), L = [0]; raw.forEach((v, i) => i && L.push(L[i - 1] + Math.hypot(v[0] - raw[i - 1][0], v[1] - raw[i - 1][1]))); const P = []; for (let i = 0, j = 0; i <= n; i++) { const d = L.at(-1) * i / n; while (j < 399 && L[j + 1] < d) j++; const f = clip((d - L[j]) / (L[j + 1] - L[j])); P.push([mix(raw[j][0], raw[j + 1][0], f), mix(raw[j][1], raw[j + 1][1], f)]); } const len = L.at(-1); return { len, p, at: t => { const a = clip(t) * n, i = Math.min(n - 1, a | 0), f = a - i; return [mix(P[i][0], P[i + 1][0], f), mix(P[i][1], P[i + 1][1], f)]; } }; }
// where the plane is after h of the page
export function flying(road, h, k) { const t = ease(travelled(h)) * .35 + travelled(h) * .65, a = road.at(t), b = road.at(t + .02), c = road.at(t + .09), back = road.at(t - .02), g = (p, q) => Math.atan2(p[0] - q[0], p[1] - q[1]), h1 = t > .97 ? g(back, a) : g(a, b), h2 = t > .9 ? h1 : g(b, c), up = Math.sin(PI * clip(t)) ** .7, d = Math.atan2(Math.sin(h2 - h1), Math.cos(h2 - h1)); return { t, k: road.p, head: h1, roll: clip(d * 1.6, -.6, .6) * up, pitch: .16 * Math.cos(PI * t) * Math.min(1, up * 3), x: a[0], z: a[1], y: mix(-.74, .95 * k, up) }; }
export function journey(o, f, h, tall, road, prints) {
  const { a, b, k } = WAY[tall ? 'tall' : 'wide'], up = ease(clip((f - .5) / .42)) * PI / 2, t = ease(travelled(h)) * .35 + travelled(h) * .65, there = ease(clip((t - .66) / .26)); if (f < .5) return;
  lying(o, a[0], a[1] + .25 * k, 5 * k, 1.75 * k, .16, .006, 0, null, .97); lying(o, b[0], b[1] + .2 * k, 4.7 * k, 1.75 * k, -.14, .006, 0, null, .97); mysuru(o, a[0], a[1], k, up); noida(o, b[0], b[1], k, Math.max(.03, there * PI / 2) * (up / (PI / 2)), there * ease(clip((t - .8) / .2)));
  const n = Math.round(road.len / .34); for (let i = 1; i < n - 1; i++) { const s = (i + .5) / n, p = road.at(s), q = road.at(s + .01), done = s < t; lying(o, p[0], p[1], .085 * (tall ? .8 : 1), .19, Math.atan2(q[0] - p[0], q[1] - p[1]), .012, done ? 1 : 0, null, done ? 1 : .98); }
  const s0 = road.at(0), s1 = road.at(1); pin(o, s0[0], s0[1], k, up, 1); pin(o, s1[0], s1[1] - .1, k * (1 + .22 * Math.sin(PI * clip((t - .9) / .1))), up, t > .95 ? 1 : 0);
  STAGES.forEach(([s], i) => { const g = ease(clip((t - s + .07) / .09)), p = road.at(s); if (g < .02) return; const q = standing(o, p[0], p[1], 0, k * .9, g * PI / 2); q(rect(-.02, 0, .02, 1.02), 2); q([[.02, 1.02], [.02, .62], [.62, .82]], i === 1 ? 1 : 0, 0, .012); });
  const from = o.n; for (const [c, g, w, v] of [[a, up, .16, 0], [b, there * up, -.14, .5]]) { if (g < .05) continue; const q = standing(o, c[0], c[1], w, k, g); q(rect(-1.02, .1, 1.02, .5), 1, .78, 0, 1, [[0, v + .5], [0, v], [1, v], [1, v + .5]]); }
  prints.push({ key: 'signs', a: from, n: o.n - from });
  for (const [c, g, w] of [[a, up, .16], [b, there * up, -.14]]) { if (g < .05) continue; const q = standing(o, c[0], c[1], w, k, g); for (const u of [-.8, .8]) q(rect(u - .025, 0, u + .025, .12), 2, .78, -.01); }
}

// ---------- beside the projects ----------
// invoices in three languages go in at one end; what doesn't match comes out as a note to a person
export const BILLS = [[-1.28, -1.22, .2], [-1.42, .02, -.12], [-1.24, 1.24, .13]];
export function audit(o, f, run, prints) {
  const g = ease(clip((f - .62) / .34)); if (g < .02) return; const from = o.n;
  BILLS.forEach(([x, z, r], i) => { const go = run < 0 ? 0 : ease(clip((run - i * .55) / .7)), back = run < 0 ? 0 : ease(clip((run - 3.9 - i * .12) / .7)), q = go - back; lying(o, mix(x, -.1, q) * g, mix(z, -1.5 + i * .3, q) * g, .84, 1.14, r * (1 - q), .008 + i * .002, 0, at(i / 3, 0, (i + 1) / 3, 1)); });
  prints.push({ key: 'bills', a: from, n: o.n - from });
  const w = run < 0 ? 1 : clip((run - 3.2) / .5) , hop = run < 0 ? 0 : Math.sin(PI * w) * .3; for (let i = 0; i < 7; i++) if (i / 7 < w) lying(o, mix(.62, 1.02, i / 6) * g, mix(1.62, 1.14, i / 6) * g, .035, .07, -.7, .01, 1);
  const p = o.n; if (w > .3) lying(o, 1.33 * g, .72 * g, .86 * g, .86 * g, -.1, .012 + hop, 0, at(0, 0, 1, 1)); prints.push({ key: 'person', a: p, n: o.n - p });
}
const frame = (o, c, X, Y, w, h, t, col) => { const P = (u, v) => c.map((q, i) => q + X[i] * u + Y[i] * v), bar = (a, b, d, e) => o.poly([P(a, b), P(a, e), P(d, e), P(d, b)], null, col, col); bar(-w, -h, w, -h + t); bar(-w, h - t, w, h); bar(-w, -h + t, -w + t, h - t); bar(w - t, -h + t, w, h - t); };
// the film under the lungs, and the frame that finds the pale patch
export function film(o, f, h, prints) { const g = ease(clip((f - .66) / .3)); if (g < .02) return; const from = o.n; lying(o, 0, 0, 2.5 * g, 2.74 * g, 0, .002, 2, at(0, 0, 1, 1)); prints.push({ key: 'film', a: from, n: o.n - from });
  const t = ease(clip((h - .06) / .34)), z = Math.sin(clip(h / .4) * PI * 2) * .16 * (1 - t); frame(o, [mix(-.62, .59, t), .3 - .08 * t, mix(-.45, .44, t) + z], [1, 0, 0], [0, 0, 1], mix(.3, .42, t) * g, mix(.3, .46, t) * g, .045, 0); }
// the belt the box rides on, and the same frame round its broken corner
export function belt(o, f, move, crush, eye) { const g = ease(clip((f - .8) / .2)); if (g < .02) return; const x0 = -.86, x1 = mix(x0, 5.2, g); lying(o, (x0 + x1) / 2, 0, x1 - x0, 1.36, 0, .003, 2); for (const z of [-.72, .72]) lying(o, (x0 + x1) / 2, z, x1 - x0, .1, 0, .005, 1); for (let i = 0; i < 17; i++) { const x = x0 + .06 + ((i * .36 + move) % 6.12); if (x < x1 - .05) lying(o, x, 0, .03, 1.3, 0, .005, 3); }
  const c = ease(crush) * g; if (c > .03) { const n = eye.map((v, i) => v - [.34, .84, .34][i]), l = Math.hypot(...n), e = n.map(v => v / l), X = [e[2], 0, -e[0]], m = Math.hypot(X[0], X[2]); X[0] /= m; X[2] /= m; const Y = [e[1] * X[2], e[2] * X[0] - e[0] * X[2], -e[1] * X[0]], s = mix(.62, .37, c); frame(o, [.34, .84, .34].map((v, i) => v + e[i] * .5), X, Y, s, s, .035, 1); } }
