// Paper that folds. A sheet is cut into pieces along its creases; each crease turns whatever is on one side of it.
// One unit is one square of the packet that every object folds down to.
const E = .0045, D2 = Math.PI / 180;
export const mix = (a, b, t) => a + (b - a) * t, clip = (v, a = 0, b = 1) => v < a ? a : v > b ? b : v, ease = t => { t = clip(t); return t * t * (3 - 2 * t); };
const part = (f, a, b) => ease((f - a) / (b - a));

function cut(piece, px, pz, dx, dz) {   // split one polygon by a line, keeping where it came from on the sheet
  const n = piece.c.length, L = { s: [], c: [] }, R = { s: [], c: [] }, side = p => dx * (p[1] - pz) - dz * (p[0] - px);
  for (let i = 0; i < n; i++) {
    const a = piece.c[i], b = piece.c[(i + 1) % n], sa = piece.s[i], sb = piece.s[(i + 1) % n], u = side(a), v = side(b);
    if (u >= -1e-7) { L.c.push(a); L.s.push(sa); } if (u <= 1e-7) { R.c.push(a); R.s.push(sa); }
    if ((u > 1e-7 && v < -1e-7) || (u < -1e-7 && v > 1e-7)) { const t = u / (u - v), c = [mix(a[0], b[0], t), mix(a[1], b[1], t)], s = [mix(sa[0], sb[0], t), mix(sa[1], sb[1], t)]; L.c.push(c); L.s.push(s); R.c.push(c); R.s.push(s); }
  }
  const area = q => Math.abs(q.reduce((t, p, i) => { const o = q[(i + 1) % q.length]; return t + p[0] * o[1] - o[0] * p[1]; }, 0)); return [L, R].map(q => q.c.length > 2 && area(q.c) > 1e-6 ? { ...q, l: piece.l, on: [...piece.on] } : null);
}
export class Sheet {
  constructor(w, h) { this.w = w; this.h = h; const q = [[0, 0], [0, h], [w, h], [w, 0]]; this.p = [{ s: q, c: q, l: 0, on: [] }]; this.ops = []; }
  score(px, pz, dx, dz) { this.p = this.p.flatMap(p => cut(p, px, pz, dx, dz).filter(Boolean)); return this; }   // a crease with no fold
  fold(px, pz, qx, qz, over = true, half = 0, all = false) {   // half: only the left (-1) or right (1) of the sheet; all: that whole half, uncut
    const mine = p => !half || (p.s.reduce((t, q) => t + q[0], 0) / p.s.length - this.w / 2) * half > 0;   // crease from p to q; the side that moves is the one where d x r points down
    const L = Math.hypot(qx - px, qz - pz), dx = (qx - px) / L, dz = (qz - pz) / L, mx = -dz, mz = dx, ls = this.p.filter(mine).map(p => p.l), h = all ? .5 : over ? Math.max(...ls) + .5 : Math.min(...ls) - .5, k = this.ops.length;
    this.p = this.p.flatMap(p => { if (!mine(p)) return [p]; const [m, r] = all ? [{ ...p, on: [...p.on] }, null] : cut(p, px, pz, dx, dz); if (m) { m.on.push(k); m.l = 2 * h - m.l; m.c = m.c.map(([x, z]) => { const d = (x - px) * mx + (z - pz) * mz; return [x - 2 * d * mx, z - 2 * d * mz]; }).reverse(); m.s = [...m.s].reverse(); } return [m, r].filter(Boolean); });
    this.ops.push({ px, pz, dx, dz, mx, mz, h: h * E, sg: over ? 1 : -1 }); return this;
  }
  // angles: one per crease, 0 flat to 180 folded
  pose(ang) {
    const tr = this.ops.map((o, i) => [Math.cos(ang[i] * D2), Math.sin(ang[i] * D2)]);
    return this.p.map(p => {
      const odd = p.on.length & 1, src = odd ? [...p.s].reverse() : p.s;
      return { s: src, v: src.map(([x, z]) => { let y = 0; for (const i of p.on) { const o = this.ops[i], [c, s] = tr[i], rx = x - o.px, rz = z - o.pz, a = rx * o.dx + rz * o.dz, r = rx * o.mx + rz * o.mz, q = y - o.h, r2 = r * c - o.sg * q * s; y = o.h + o.sg * r * s + q * c; x = o.px + a * o.dx + r2 * o.mx; z = o.pz + a * o.dz + r2 * o.mz; } return [x, y, z]; }) };
    });
  }
}
// output: a flat list of triangles, 9 numbers a corner: x y z  u v  front back print tone
export class Out {
  constructor() { this.a = new Float32Array(9 * 6000); this.n = 0; }
  poly(v, uv, front = 0, back = 1, print = 0, tone = 1) { for (let i = 1; i < v.length - 1; i++) for (const k of [0, i, i + 1]) { const o = this.n * 9; this.a.set(v[k], o); this.a[o + 3] = uv ? uv[k][0] : 0; this.a[o + 4] = uv ? uv[k][1] : 0; this.a[o + 5] = front; this.a[o + 6] = back; this.a[o + 7] = print; this.a[o + 8] = tone; this.n++; } }
  each(fn) { for (let i = 0; i < this.n; i++) { const o = i * 9, [x, y, z] = fn(this.a[o], this.a[o + 1], this.a[o + 2]); this.a[o] = x; this.a[o + 1] = y; this.a[o + 2] = z; } return this; }
  lift(gap = .012) { let m = 1e9; for (let i = 0; i < this.n; i++) m = Math.min(m, this.a[i * 9 + 1]); return this.each((x, y, z) => [x, y - m + gap, z]); }
  box() { const b = [1e9, 1e9, 1e9, -1e9, -1e9, -1e9]; for (let i = 0; i < this.n; i++) for (let k = 0; k < 3; k++) { const v = this.a[i * 9 + k]; if (v < b[k]) b[k] = v; if (v > b[k + 3]) b[k + 3] = v; } return b; }
}
const put = (o, sh, faces, front, back, print) => faces.forEach(p => o.poly(p.v, p.s.map(([x, z]) => [x / sh.w, z / sh.h]), front, back, print));
const turnY = (a, cx, cz) => { const c = Math.cos(a), s = Math.sin(a); return (x, y, z) => [cx + (x - cx) * c + (z - cz) * s, y, cz - (x - cx) * s + (z - cz) * c]; };
const slide = (o, dx, dz) => o.each((x, y, z) => [x + dx, y, z + dz]);

// 0. the map, a grid of c by r squares, printed with a name
function Map_(c, r) {
  const sh = new Sheet(c, r); for (let k = c - 1; k > 0; k--) sh.fold(k, r, k, 0, k % 2 === 0); const nc = c - 1; sh.fold(0, 1, -1, 1, true); for (let k = r - 1; k > 1; k--) sh.fold(0, k, 1, k, true); const nr = r - 1;
  for (let k = 1; k < r; k++) sh.score(0, k, 1, 0);
  const rz = [0, .1, .012, .09, .02];
  return (o, f) => {
    const rest = 17, a = []; for (let k = 0; k < nc; k++) a.push(mix(180, rest, part(f, .42 + .04 * (nc - 1 - k), .94)));
    a.push(mix(180, 0, part(f, .2, .5))); for (let k = 0; k < nr - 1; k++) a.push(mix(180, 0, part(f, .04 + .12 * (nr - 2 - k), .32 + .12 * (nr - 2 - k))));
    const w = part(f, .8, 1), t = a[nc - 1] / 2 * D2 * (a[nc - 1] < 90 ? 1 : (180 - a[nc - 1]) / 90), F = sh.pose(a); F.forEach(p => p.v.forEach((v, i) => { const z = p.s[i][1], k = Math.floor(z), q = z - k; v[1] += w * mix(rz[k] || 0, rz[k + 1] || 0, q); }));
    if (w > 0) { const same = {}; F.forEach(p => p.v.forEach((v, i) => (same[p.s[i].map(q => q.toFixed(3))] ||= []).push(v))); for (const l of Object.values(same)) { const m = [0, 1, 2].map(k => l.reduce((q, v) => q + v[k], 0) / l.length); l.forEach(v => m.forEach((q, k) => { v[k] = mix(v[k], q, w); })); } }   // once it lies open, neighbours meet exactly
    put(o, sh, F, 0, 1, 1); o.each((x, y, z) => [x * Math.cos(t) - y * Math.sin(t), x * Math.sin(t) + y * Math.cos(t), z]).lift(); const m = part(f, .1, .9); slide(o, -mix(.5, c * .985 / 2, m), -mix(1.5, r / 2, m));
  };
}
// 1. the receipt, a strip of four
const strip = new Sheet(1, 4).fold(0, 3, 1, 3, false).fold(0, 2, 1, 2, true).fold(0, 1, 1, 1, false);
function receipt(o, f) {
  const a = [part(f, .3, 1), part(f, .15, .85), part(f, 0, .7)].map(k => mix(180, 24, k)), t = a[2] / 2 * D2 * (a[2] < 90 ? 1 : (180 - a[2]) / 90);
  put(o, strip, strip.pose(a), 0, 1, 1); o.each((x, y, z) => [x, y * Math.cos(t) + z * Math.sin(t), z * Math.cos(t) - y * Math.sin(t)]).lift(); slide(o, -.5, -mix(.5, 1.93, part(f, 0, .9)));
}
// 2. the lungs: a sheet that opens flat, then pleats while its edges tuck in
const chest = (() => { const s = new Sheet(2, 3); for (let i = 1; i < 24; i++) s.score(0, i / 8, 1, 0); return s.fold(1, 3, 1, 0, true).fold(0, 1, -1, 1, true).fold(0, 2, 1, 2, true); })();
const line = (t, x, y) => { let i = 0; while (i < x.length - 2 && t > x[i + 1]) i++; return mix(y[i], y[i + 1], clip((t - x[i]) / (x[i + 1] - x[i]))); };
const rim = i => i < 7 ? [0, .1] : i === 7 ? [.02, .22] : [line((i - 8) / 16, [0, .2, .5, .75, .9, 1], [.17, .12, .12, .17, .29, .44]), line((i - 8) / 16, [0, .08, .2, .4, .6, .8, .92, 1], [.36, .56, .73, .88, .97, 1, .96, .83])];
function lungs(o, f, x) {
  const F = chest.pose([mix(180, 0, part(f, .22, .5)), mix(180, 0, part(f, .1, .36)), mix(180, 0, part(f, 0, .26))]), m = clip((f - .5) / .5), hi = .082 * (1 + .16 * Math.sin((x.breath || 0) * 1.5));
  if (m > 0) {
    const g = i => ease(m * 1.7 - i / 24 * .7), zs = [0]; for (let i = 0; i < 24; i++) { const h = hi * g(i); zs.push(zs[i] + Math.sqrt(1 / 64 - h * h)); }
    F.forEach(p => { const sd = p.s.some(q => q[0] < .999) ? -1 : 1; p.v.forEach((v, k) => { const i = Math.round(p.s[k][1] * 8), e = Math.abs(p.s[k][0] - 1), [a, b] = rim(i), w = g(i); v[0] = 1 + sd * mix(e, mix(a, b, e), w); v[1] = (i & 1 ? hi : 0) * w; v[2] = zs[i]; }); });
    const c = zs[24] / 2; put(o, chest, F, 1, 0, 1); o.lift(); return slide(o, -1, -mix(1.5, c, 1));
  }
  put(o, chest, F, 1, 0, 1); o.lift(); const k = part(f, 0, .5); slide(o, -mix(.5, 1, k), -1.5);
}
// 3. the box: a red cross that closes into a white cube, then loses a corner
function box(o, f, x) {
  const open = (a, b) => 180 * (1 - part(f, a, b)), shut = (a, b) => 90 * part(f, a, b);
  const R = open(.2, .44) + shut(.46, .72), L = open(.14, .38) + shut(.48, .74), F = open(.08, .32) + shut(.52, .8), B = open(0, .24) + shut(.54, .82), T = 180 * (1 - part(f, .16, .4)) + 90 * part(f, .72, .96), cr = (x.crush ?? 1) * part(f, .93, 1);
  const w = f < .02 ? 1 : 0, ly = k => k * E * 1.4, arm = (a, k) => { const c = Math.cos(a * D2), s = Math.sin(a * D2), up = a > 90 ? ly(k) * -c : 0; return v => [v * c, v * s + up]; };
  const d = .35, K = [.5, 1, .5], at = (a, b, t) => a.map((v, i) => mix(v, b[i], t)), m1 = at(K, [.283, .9, .464], cr), m2 = at(K, [.46, .8925, .325], cr), m3 = at(K, [.3075, .96, .325], cr), C = at(K, [.31, .791, .31], cr), P1 = [.5 - d, 1, .5], P2 = [.5, 1 - d * 1.05, .5], P3 = [.5, 1, .5 - d * .9];
  o.poly([[-.5, 0, -.5], [.5, 0, -.5], [.5, 0, .5], [-.5, 0, .5]], null, 0, 1);
  const r = arm(R, 1), l = arm(L, 2), fr = arm(F, 3), b = arm(B, 5), solid = f > .985;
  const FR = (u, v) => { const [p, y] = fr(v); return [u, y, .5 + p]; }, RT = (u, v) => { const [p, y] = r(v); return [.5 + p, y, u]; };
  const fp = [[-.5, 1], [-.5, 0], [.5, 0], [P2[0], P2[1]], [m1[0], m1[1]], [P1[0], 1]], rp = [[-.5, 0], [-.5, 1], [P3[2], 1], [m2[2], m2[1]], [.5, P2[1]], [.5, 0]];
  const uv = ([u, v]) => [(u + .5) / 2, 1 - v];
  const FF = fp.map(([u, v]) => FR(u, v)), RR = rp.map(([u, v]) => RT(u, v)); if (solid) { FF[4] = m1; RR[3] = m2; }
  o.poly(FF, fp.map(uv), 0, 1, 1); o.poly(RR, null, 0, 1);
  o.poly([[0, 0], [0, 1], [1, 1], [1, 0]].map(([u, v]) => { const [p, y] = l(v); return [-.5 - p, y, u - .5]; }).reverse(), null, 0, 1);
  const bk = v => { const [p, y] = b(v); return [y, -.5 - p]; }; o.poly([[-.5, 0], [-.5, 1], [.5, 1], [.5, 0]].map(([u, v]) => { const [y, z] = bk(v); return [u, y, z]; }), null, 0, 1);
  const [y1, z1] = bk(1), t = (B + T) * D2, lid = v => [y1 + v * Math.sin(t) - (T > 90 ? E * 1.2 : 0), z1 - v * Math.cos(t)];
  const tp = [[-.5, 0], [-.5, 1], [P1[0], 1], [m3[0], m3[2] + .5], [.5, P3[2] + .5], [.5, 0]]; const TT = tp.map(([u, v]) => { const [y, z] = lid(v); return [u, y, z]; }); if (solid) TT[3] = m3;
  o.poly(TT, tp.map(([u, v]) => [.5 + (u + .5) / 2, v]), 0, 1, 1);
  if (cr > .01) { const ring = [P1, m1, P2, m2, P3, m3]; for (let i = 0; i < 6; i++) o.poly([C, ring[i], ring[(i + 1) % 6]], null, 1, 1, 0, .86); }
  o.lift();
}
// 4. the plane, a real dart
const flat23 = new Sheet(2, 3).fold(1, 3, 1, 0, false).fold(0, 1, -1, 1, true).fold(0, 2, 1, 2, true);
const T8 = Math.tan(22.5 * D2);
const dart = new Sheet(2, 3).fold(1, 0, 0, 1).fold(2, 1, 1, 0).fold(1, 0, 1 - 3 * T8, 3).fold(1 + 3 * T8, 3, 1, 0).fold(.985, 0, .8, 3, false, -1).fold(1.2, 3, 1.015, 0, false, 1).fold(1, 3, 1, 0, true, 1, true).fold(1, 0, 1, 3, true, -1, true);
function plane(o, f, x) {
  if (f < .36) { put(o, flat23, flat23.pose([mix(180, 0, part(f, .16, .36)), mix(180, 0, part(f, .08, .28)), mix(180, 0, part(f, 0, .2))]), 0, 1, 0); o.lift(); return slide(o, -mix(.5, 1, part(f, 0, .36)), -1.5); }
  const c = 176 * part(f, .38, .54), e = 176 * part(f, .54, .7), w = part(f, .72, .98), wing = 66 * w, mid = 74 * w;
  put(o, dart, dart.pose([c, c, e, e, wing, wing, mid, mid]), 0, 1, 0); o.lift(); slide(o, -1, -1.5);
  const a = x.fly || {}, h = (a.head || 0) * w, p = (a.pitch || 0) * w, r = (a.roll || 0) * w; const cp = Math.cos(p), sp = Math.sin(p), cr = Math.cos(r), sr = Math.sin(r), T = turnY(h, 0, 0);
  o.each((x0, y, z) => { y -= .3 * w; const y1 = y * cp - z * sp, z1 = y * sp + z * cp, x2 = x0 * cr - y1 * sr, y2 = x0 * sr + y1 * cr, q = T(x2, y2, z1); const k = mix(1, a.k || 1, w); return [q[0] * k + (a.x || 0) * w, q[1] * k + (.3 * k + .75) * w + (a.y || 0) * w, q[2] * k + (a.z || 0) * w]; });
}
// 5. the folding screen: four panels standing up
const wide = new Sheet(4, 1).fold(3, 1, 3, 0, false).fold(2, 1, 2, 0, true).fold(1, 1, 1, 0, false);
function screen(o, f, x) {
  const R = x.bend || 62, a = [part(f, .35, 1), part(f, .2, .9), part(f, .05, .8)].map(k => mix(180, R, k)), t = a[2] / 2 * D2 * (a[2] < 90 ? 1 : (180 - a[2]) / 90), p = 90 * part(f, .3, .85) * D2;
  put(o, wide, wide.pose(a), 0, 1, 1); o.each((x0, y, z) => [x0 * Math.cos(t) - y * Math.sin(t), x0 * Math.sin(t) + y * Math.cos(t), z]);
  const b = o.box(); o.each((x0, y, z) => { const z1 = z - 1; return [x0, y * Math.cos(p) - z1 * Math.sin(p), y * Math.sin(p) + z1 * Math.cos(p)]; }).lift(); const c = o.box(), k = part(f, 0, .8); slide(o, -mix(.5, (c[0] + c[3]) / 2, k), -mix(-.5, (c[2] + c[5]) / 2, k));
}
// 6. the fortune teller: corners to the middle, twice, then it opens
const flat22 = new Sheet(2, 2).fold(1, 2, 1, 0, true).fold(0, 1, 1, 1, true);
const blintz = new Sheet(2, 2).fold(1, 0, 0, 1).fold(2, 1, 1, 0).fold(1, 2, 2, 1).fold(0, 1, 1, 2).fold(.5, 0, .5, 2).fold(0, .5, -1, .5).fold(1.5, 2, 1.5, 0).fold(0, 1.5, 1, 1.5);
function teller(o, f, x) {
  if (f < .24) { put(o, flat22, flat22.pose([mix(180, 0, part(f, .08, .24)), mix(180, 0, part(f, 0, .15))]), 1, 0, 0); o.lift(); const k = part(f, 0, .24); return slide(o, -mix(.5, 1, k), -mix(.5, 1, k)); }
  if (f < .74) { const a = [.25, .28, .31, .34].map(s => 180 * part(f, s, s + .16)), b = [.5, .53, .56, .58].map(s => 180 * part(f, s, s + .15)); put(o, blintz, blintz.pose([...a, ...b]), 1, 0, 0); o.lift(); return slide(o, -1, -1); }
  const k = part(f, .74, 1), q = .2083, M = (a, b) => a.map((v, i) => mix(v, b[i], k)); let i = 0;
  for (const [sx, sz] of [[-1, 1], [1, 1], [1, -1], [-1, -1]]) {
    const C = M([0, .03, 0], [0, .45 * q, 0]), Mx = M([sx * .5, .03, 0], [sx * 2.4 * q, 1.05 * q, 0]), Mz = M([0, .03, sz * .5], [0, 1.05 * q, sz * 2.4 * q]), T = M([sx * .5, .03, sz * .5], [sx * 1.95 * q, 2.35 * q, sz * 1.95 * q]), U = [0, .008, 0], Q = M([sx * .5, .008, sz * .5], [sx * 2 * q, .75 * q, sz * 2 * q]), s = sx * sz > 0;
    const t2 = (a, b, c, ...r) => o.poly(s ? [a, b, c] : [a, c, b], null, ...r);
    for (const [p, r] of [[T, Mx], [Mz, T]]) {
      const [a, b] = s ? [p, r] : [r, p], cell = u => [((i % 4) + u[0]) / 4, (Math.floor(i / 4) + u[1]) / 2], w = (x.flap === i ? x.up : 0) || 0; let tip = C;
      if (w > .001) { // lift the point in the middle, turning about the outer edge
        o.poly([[C[0], C[1] - .002, C[2]], a, b], null, 1, 1, 0, .92); const ax = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], L = Math.hypot(...ax), n = ax.map(v => v / L), v = [C[0] - a[0], C[1] - a[1], C[2] - a[2]], th = -w * 105 * D2, d = v[0] * n[0] + v[1] * n[1] + v[2] * n[2], cx = [n[1] * v[2] - n[2] * v[1], n[2] * v[0] - n[0] * v[2], n[0] * v[1] - n[1] * v[0]]; tip = [0, 1, 2].map(j => a[j] + v[j] * Math.cos(th) + cx[j] * Math.sin(th) + n[j] * d * (1 - Math.cos(th))); }
      o.poly([tip, a, b], [cell([.5, 0]), cell([0, 1]), cell([1, 1])], 0, 0, 1); (o.mid ||= [])[i] = [0, 1, 2].map(j => C[j] * .2 + (a[j] + b[j]) * .4); i++;
    }
    t2(T, Q, Mx, 1, 0); t2(T, Mz, Q, 1, 0); t2(U, Mx, Q, 1, 0); t2(U, Q, Mz, 1, 0);
  }
  return o;
}
// 7. the letter
const wrap = new Sheet(2, 2).fold(2, 1, 1, 0).fold(0, 1, 1, 2).fold(1, 2, 2, 1).fold(1, 0, 0, 1);
function letter(o, f, x) {
  const turn = -45 * D2;
  if (f < .3) { put(o, flat22, flat22.pose([mix(180, 0, part(f, .1, .3)), mix(180, 0, part(f, 0, .2))]), 1, 0, 0); o.lift(); const k = part(f, 0, .3); slide(o, -mix(.5, 1, k), -mix(.5, 1, k)); return o.each(turnY(turn * part(f, .1, .5), 0, 0)); }
  put(o, wrap, wrap.pose([179 * part(f, .32, .52), 179 * part(f, .37, .57), 178.4 * part(f, .46, .66), 2 * part(f, .4, .7)]), 1, 0, 0); slide(o, -1, -1); o.each(turnY(turn * part(f, .1, .5), 0, 0));
  const u = part(f, .7, 1); if (u > 0) { const w = .63, z0 = -.62 - u * .66, z1 = z0 + 1.36, y = .0016, up = .06 * u; o.poly([[-w, y + up, z0], [-w, y, z1], [w, y, z1], [w, y + up, z0]], [[0, 0], [0, 1], [1, 1], [1, 0]], 0, 0, 1); }
  o.lift(); return slide(o, 0, .3 * part(f, .6, 1));
}
// Crumpling. The sheet is folded over a dozen planes at odd angles, one after another, until it fits in a fist.
// k: 0 flat, 1 a ball. `from` holds the sheet as it lies, six corners to a square, and the creases spread out from there.
export function crumple(o, from, c, r, k, seed) {
  let s = seed * 7919 + 17; const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647, n = 15, F = []; for (let i = 0; i < 4; i++) rnd();
  for (let i = 0; i < n; i++) { const a = rnd() * 6.2832 + i * 2.4, y = (rnd() - .5) * (.5 + i * .09), h = Math.sqrt(1 - Math.min(.9, y * y)), b = [Math.cos(a) * h, y, Math.sin(a) * h], w = ease(k * (n + 5) / 5 - i / 5); F.push({ b, d: mix(1.25, .4, Math.min(1, i / 9)) * (.85 + .3 * rnd()), w, up: Math.sin(Math.PI * w) }); }
  const bit = (a, b, q) => { const v = Math.sin(a * 127.1 + b * 311.7 + q * 74.7 + seed) * 43758.5453; return v - Math.floor(v) - .5; }, rough = Math.min(1, k * 4) * .1;
  const at = (u, v, p) => { const x0 = (u - .5) * c, z0 = (v - .5) * r, i = Math.round(u * 997), j = Math.round(v * 991); let q = [x0 + bit(i, j, 1) * rough, bit(i, j, 2) * rough * 1.4, z0 + bit(i, j, 3) * rough]; for (const f of F) { if (!f.w) continue; const d = q[0] * f.b[0] + q[1] * f.b[1] + q[2] * f.b[2] + f.d; if (d < 0) { q = q.map((e, m) => e - 2 * d * f.b[m] * f.w); q[1] -= d * f.up * .8; } } const l = Math.hypot(...q) || 1, t = ease((k - .4) / .6), g = mix(1, Math.min(1, (.5 + .16 * Math.min(1, l / 1.1)) / l), t), e = 1 - ease(k * 1.6); return [q[0] * g + (p[0] - x0) * e, q[1] * g + p[1] * e, q[2] * g + (p[2] - z0) * e]; };
  const N = 6, cells = [], S = (j, m) => from.a[j * 9 + m];
  for (let q = 0; q < from.n; q += 6) {
    const C = [q, q + 1, q + 2, q + 5], put = (a, b) => { const w = [(1 - a) * (1 - b), a * (1 - b), a * b, (1 - a) * b], g = m => C.reduce((t, j, i) => t + S(j, m) * w[i], 0), u = g(3), v = g(4); return [at(u, v, [g(0), g(1), g(2)]), [u, v]]; }, G = []; for (let i = 0; i <= N; i++) for (let j = 0; j <= N; j++) G.push(put(i / N, j / N));
    for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) { const e = [G[i * (N + 1) + j], G[(i + 1) * (N + 1) + j], G[(i + 1) * (N + 1) + j + 1], G[i * (N + 1) + j + 1]], z = (i * 7 + j * 5 + q) % 3 ? e : [e[1], e[2], e[3], e[0]]; cells.push(z); }
  }
  for (let i = 0; i < cells.length; i++) { const z = cells[i * 173 % cells.length]; o.poly(z.map(x => x[0]), z.map(x => x[1]), 0, 1, 1); }   // shuffled, so a new print can arrive one facet at a time
  o.lift(.01);
}
// the folds of the plane, as lines on a sheet two wide and three tall
export const planeLines = () => { const seen = new Set(), L = []; for (const p of dart.p) p.s.forEach((a, i) => { const b = p.s[(i + 1) % p.s.length], k = [a, b].map(q => q.map(v => v.toFixed(2)).join()).sort().join(' '); if (!seen.has(k) && Math.hypot(a[0] - b[0], a[1] - b[1]) > .06) { seen.add(k); L.push([a, b]); } }); return L; };
export const makeAll = tall => [tall ? Map_(3, 4) : Map_(4, 3), receipt, lungs, box, plane, screen, teller, letter];
