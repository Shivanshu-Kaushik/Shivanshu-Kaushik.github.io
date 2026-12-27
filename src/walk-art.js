// The nine letters of World 2, drawn straight onto a canvas. Each lives in its own 1440 x 4500 band.
export const INK = '#16213E', TOM = '#FF5A36', BUT = '#FFD24A', SKY = '#8CCBFF', ICE = '#CFE3FF', GRN = '#0F5C46', MINT = '#C9F0D3', LIL = '#CDB8FF', PNK = '#FFB3C4', WHT = '#FFFFFF', VIO = '#5B4BD6';
export const BANDS = [TOM, INK, SKY, BUT, MINT, GRN, LIL, PNK, WHT];
export const S_PATH = 'M1180 1150C1180 480 1000 190 720 190C440 190 260 480 260 1060C260 1800 1180 2650 1180 3420C1180 4020 1000 4310 720 4310C440 4310 260 4020 260 3350';
const P2 = new Map(), path = d => { let p = P2.get(d); if (!p) P2.set(d, p = new Path2D(d)); return p; };
const rnd = seed => () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };

// walk along a curve by distance
function sample(d) {
  const v = d.match(/-?\d+\.?\d*/g).map(Number), pts = []; let p = [v[0], v[1]], L = 0, last = p;
  for (let i = 2; i < v.length; i += 6) {
    const q = [p, [v[i], v[i + 1]], [v[i + 2], v[i + 3]], [v[i + 4], v[i + 5]]];
    for (let k = i === 2 ? 0 : 1; k <= 120; k++) {
      const t = k / 120, u = 1 - t, n = [0, 1].map(j => u ** 3 * q[0][j] + 3 * u * u * t * q[1][j] + 3 * u * t * t * q[2][j] + t ** 3 * q[3][j]);
      L += Math.hypot(n[0] - last[0], n[1] - last[1]); pts.push([L, n[0], n[1]]); last = n;
    }
    p = q[3];
  }
  return { L, at(s) { let a = 0, b = pts.length - 1; while (b - a > 1) { const m = (a + b) >> 1; pts[m][0] < s ? a = m : b = m; } const A = pts[a], B = pts[b], f = (s - A[0]) / (B[0] - A[0] || 1); return [A[1] + f * (B[1] - A[1]), A[2] + f * (B[2] - A[2]), Math.atan2(B[2] - A[2], B[1] - A[1])]; } };
}
export const LINE = sample(S_PATH);

export function pen(c) {
  const g = {
    r(x, y, w, h, f) { c.fillStyle = f; c.fillRect(x, y, w, h); },
    rr(x, y, w, h, q, f) { c.fillStyle = f; c.beginPath(); c.roundRect(x, y, w, h, q); c.fill(); },
    f(d, f) { c.fillStyle = f; c.fill(path(d)); },
    s(d, col, w, dash, cap = 'butt', join = 'miter') { c.strokeStyle = col; c.lineWidth = w; c.lineCap = cap; c.lineJoin = join; c.setLineDash(dash || []); c.stroke(path(d)); if (dash) c.setLineDash([]); },
    o(x, y, q, f) { c.fillStyle = f; c.beginPath(); c.arc(x, y, q, 0, 7); c.fill(); },
    t(x, y, s, z, f = INK, w = 700, a = 'left', ls = -.02) { c.font = `${w} ${z}px 'Familjen Grotesk',sans-serif`; c.textAlign = a; c.fillStyle = f; if ('letterSpacing' in c) c.letterSpacing = ls * z + 'px'; c.fillText(s, x, y); },
    at(x, y, a, k, fn) { c.save(); c.translate(x, y); if (a) c.rotate(a); if (k !== 1) c.scale(k, k); fn(); c.restore(); },
  };
  return g;
}

function boxTop(g, bad, k = BUT, dk = '#D9A514') {
  if (!bad) g.r(-125, -105, 250, 210, k);
  else {
    g.f('M-125 -105H33L55 -71L81 -83L95 -43L125 -21V105H-125Z', k);
    g.f('M33 -105L55 -71L81 -83L95 -43L125 -21L111 -75L79 -99Z', dk);
    g.s('M55 -71L21 -29M95 -43L63 -5', INK, 6, null, 'round');
  }
  g.r(-125, -17, 250, 34, 'rgba(255,255,255,.85)'); g.r(-125, -1.5, 250, 3, dk);
  g.r(-103, 34, 86, 52, WHT); g.r(-93, 46, 52, 6, INK); g.r(-93, 58, 64, 6, INK); g.r(-93, 70, 36, 6, INK);
}

// ---- S, the sorting belt ----
export const BOXES = 14, GAP = LINE.L / BOXES;
export const boxAt = (i, roll) => { const s = ((i * GAP + 150 + roll) % LINE.L + LINE.L) % LINE.L, [x, y, a] = LINE.at(s); return { x, y, a: a + [0, 5, -6, 3, 0, -4, 6][i % 7] * .0175, k: Math.min(1, s / 130, (LINE.L - s) / 130) }; };
function sorting(g, st) {
  g.s(S_PATH, WHT, 344); g.s(S_PATH, INK, 316);
  g.c.lineDashOffset = -st.roll; g.s(S_PATH, '#33406A', 316, [7, 47]); g.c.lineDashOffset = 0;
  for (let i = 0; i < BOXES; i++) {
    const b = boxAt(i, st.roll); if (b.k <= .02) continue;
    g.at(b.x + 16, b.y + 20, b.a, b.k, () => g.r(-125, -105, 250, 210, '#0B1228'));
    g.at(b.x, b.y, b.a, b.k, () => boxTop(g, i === 4));
  }
  const m = st.mark;
  if (m) {
    const b = boxAt(m.i, st.roll), bad = m.i === 4, w = bad ? 320 : 190;
    if (b.k > .9) { g.c.strokeStyle = bad ? WHT : ICE; g.c.lineWidth = 14; g.c.beginPath(); g.c.arc(b.x, b.y, 190, 0, 7); g.c.stroke(); g.rr(b.x - w / 2, b.y - 262, w, 74, 37, bad ? WHT : ICE); g.t(b.x, b.y - 211, bad ? 'Damaged corner' : 'This one’s fine', bad ? 40 : 28, INK, 700, 'center'); }
  }
}
// ---- H, the hospital ----
const lung = x => `M${x} 330C${x} 110 ${x + 90} 0 ${x + 180} 0C${x + 290} 0 ${x + 350} 130 ${x + 350} 340V4180C${x + 350} 4380 ${x + 260} 4500 ${x + 170} 4500C${x + 70} 4500 ${x} 4400 ${x} 4180Z`;
const PATCH = 'M1010 1240C1080 1140 1250 1130 1370 1260C1420 1380 1380 1500 1390 1620C1390 1760 1250 1850 1130 1800C1010 1790 980 1650 1010 1540C930 1440 930 1330 1010 1240Z';
function hospital(g, st) {
  const c = g.c, br = Math.sin(st.t * 1.5) * 9;
  g.r(430, 2090, 600, 320, ICE); for (let i = 0; i < 6; i++) g.r(486 + i * 82, 2090, 30, 320, INK);
  g.f(lung(95), ICE); g.f(lung(995), ICE);
  c.save(); c.clip(path(lung(995))); c.globalAlpha = st.scan; g.f(PATCH, TOM); c.restore();
  c.strokeStyle = INK; c.lineWidth = 30; c.lineCap = 'butt';
  for (const [x, l] of [[95, 1], [995, 0]]) { c.beginPath(); for (let i = 0; i < 26; i++) { const y = 190 + i * 168; c.moveTo(x - 14, y + (l ? 50 : -10)); c.quadraticCurveTo(x + 175, y - 70 - br, x + 364, y + (l ? -10 : 50)); } c.stroke(); }
  if (st.beam > 0 && st.beam < 1) for (const x of [70, 970]) g.r(x, 1080 + st.beam * 830, 400, 12, BUT);
}
// ---- I, the invoice ----
const zig = (() => { let d = 'M380 0'; for (let i = 0; i < 20; i++) d += `L${380 + i * 34 + 17} 26L${380 + (i + 1) * 34} 0`; d += 'V4500'; for (let i = 0; i < 20; i++) d += `L${1060 - i * 34 - 17} 4474L${1060 - (i + 1) * 34} 4500`; return d + 'Z'; })();
const bars = (y0, n) => { const q = rnd(y0 + 7), w = [150, 210, 260, 120, 180]; return Array.from({ length: n }, (_, i) => [y0 + i * 74, w[Math.floor(q() * 5)]]); };
const LINES = [...bars(360, 16), ...bars(2790, 16)], CODE = (() => { const q = rnd(99); return Array.from({ length: 34 }, (_, i) => [440 + i * 16.6, [5, 8, 12][Math.floor(q() * 3)]]); })();
function receipt(g, st) {
  g.r(412, 30, 680, 4500, '#5FA6E0'); g.f(zig, WHT);
  g.r(440, 150, 330, 70, INK); g.r(440, 250, 200, 20, INK);
  for (const [y, w] of LINES) { g.r(440, y, w, 22, INK); g.r(890, y, 110, 22, INK); }
  g.r(440, 1580, 560, 6, INK); g.r(440, 4010, 560, 6, INK); for (const [x, w] of CODE) g.r(x, 4080, w, 240, INK);
  if (!st.dom) {
    g.t(440, 1770, 'AI Invoice', 88); g.t(440, 1856, 'Auditor', 88);
    st.steps.forEach((s, i) => { const y = 1930 + i * 118, hot = i === 3, on = st.tick > i; if (hot) g.r(416, y - 10, 608, 108, on ? TOM : WHT); g.t(440, y + 62, s, 58, hot && on ? INK : INK); if (on) hot ? g.t(1000, y + 62, '₹500 over', 50, INK, 700, 'right') : g.s(`M930 ${y + 44}l22 24l46 -52`, GRN, 13); });
  }
}
// ---- V, vision ----
const eye = (g, st, x, y, a) => {
  const o = st.blink; g.c.save(); g.c.scale(1, o); g.f('M-86 0Q0 -92 86 0Q0 92 -86 0Z', WHT); g.s('M-86 0Q0 -92 86 0Q0 92 -86 0Z', INK, 12);
  const dx = st.mx - x, dy = st.my - y, m = Math.hypot(dx, dy) || 1, k = Math.min(30, m / 14), th = Math.atan2(dy, dx) - a; g.o(Math.cos(th) * k, Math.sin(th) * k * .7, 34, INK); g.c.restore();
};
const lungIcon = g => { g.s('M0 -84V10M0 -20L-26 6M0 -20L26 6', INK, 12); g.f('M-20 -46C-66 -52 -96 20 -92 74C-88 96 -40 88 -18 62ZM20 -46C66 -52 96 20 92 74C88 96 40 88 18 62Z', INK); };
function strip(g, st, x1, y1, x2, y2, pic) {
  const L = Math.hypot(x2 - x1, y2 - y1), a = Math.atan2(y2 - y1, x2 - x1), cs = [SKY, TOM, MINT, WHT, PNK], n = Math.floor(L / 330);
  g.at(x1, y1, a, 1, () => {
    g.r(0, -165, L, 330, INK); g.s(`M14 -137H${L - 20}M14 137H${L - 20}`, BUT, 24, [26, 26]);
    for (let i = 0; i < n; i++) {
      g.r(24 + i * 330, -109, 290, 218, cs[(i + pic) % 5]);
      const px = 169 + i * 330, wx = x1 + Math.cos(a) * px, wy = y1 + Math.sin(a) * px, k = (i * 2 + pic) % 4;
      g.at(px, 0, Math.PI / 2, 1, () => k === 0 ? eye(g, st, wx, wy, a + Math.PI / 2) : k === 2 ? lungIcon(g) : (g.c.scale(.66, .66), boxTop(g, k === 3)));
    }
  });
}
function vision(g, st) {
  strip(g, st, 262, 0, 735, 4330, 0); strip(g, st, 1178, 0, 705, 4330, 2);
  g.o(720, 4260, 235, INK); g.o(720, 4260, 180, SKY); g.o(720, 4260, 112, INK); g.o(672, 4208, 36, WHT);
}
// ---- A, agents ----
function agent(g, x, y, col, flip, bob) {
  g.c.save(); g.c.translate(x, y); g.c.scale(flip, 1);
  g.s('M-30 0V70M30 0V70', INK, 26); g.s('M-46 74H-12M16 74H50', INK, 22, null, 'round');
  g.c.translate(0, bob); g.f('M-62 4V-120C-62 -178 62 -178 62 -120V4Z', col);
  g.o(0, -214, 58, WHT); g.o(16, -222, 7, INK); g.o(40, -222, 7, INK); g.s('M12 -196q14 12 28 0', INK, 6, null, 'round'); g.s('M40 -112L116 -132', col, 28, null, 'round');
  g.c.restore();
}
function agents(g, st) {
  for (const x2 of [250, 1190]) {
    const L = Math.hypot(x2 - 720, 4380), a = Math.atan2(4380, x2 - 720);
    g.at(720, 120, a, 1, () => { g.r(0, -165, L, 330, '#9FDDB0'); g.s(`M120 0H${L}`, TOM, 330, [44, 126]); g.r(0, -165, L, 62, TOM); g.r(0, 103, L, 62, TOM); });
  }
  g.f('M560 60H880L930 250H510Z', INK); g.r(380, 3020, 680, 330, INK); g.r(380, 3020, 680, 36, TOM);
  const lit = Math.floor((st.t * 1.7 + 1.57) / Math.PI) % 8; if (!st.dom) st.steps.forEach((n, i) => { const x = 410 + (i % 3) * 211, y = 3092 + (i / 3 | 0) * 116, on = i < lit, now = i === lit - 1; g.rr(x, y, 198, 92, 14, now ? BUT : on ? '#33456F' : '#202D52'); g.t(x + 99, y + 59, n, 37, now ? INK : on ? WHT : '#9FB2DA', 700, 'center'); });
  const u = (Math.sin(st.t * 1.7) + 1) / 2, e = u * u * (3 - 2 * u), hop = Math.sin(e * Math.PI);
  agent(g, 580, 2946, GRN, 1, -6 * Math.max(0, .5 - e) * 2); agent(g, 890, 2946, VIO, -1, -6 * Math.max(0, e - .5) * 2);
  g.at(702 + e * 66, 2784 - hop * 70, (e - .5) * .5, 1, () => { g.r(-42, -54, 84, 108, WHT); g.r(-28, -36, 40, 8, INK); g.r(-28, -18, 56, 8, INK); g.r(-28, 0, 56, 8, INK); g.r(-28, 20, 34, 8, TOM); });
}
// ---- N, Noida ----
const TREES = [[900, 1560, 1], [850, 1800, .8], [930, 2060, 1.1], [930, 2500, .7], [480, 2560, .8], [520, 2900, 1.1], [500, 3200, .8], [60, 900, .5], [1390, 2900, .5]];
function stone(g, x, y, w, h, city) {
  const d = (o, b) => `M${x + o} ${y + h + b}V${y + w / 2 + b}A${w / 2} ${w / 2} 0 0 1 ${x + w + o} ${y + w / 2 + b}V${y + h + b}Z`;
  g.f(d(18, 14), '#0A4433'); g.f(d(0, 0), WHT); g.f(`M${x} ${y + w / 2 + 14}V${y + w / 2}A${w / 2} ${w / 2} 0 0 1 ${x + w} ${y + w / 2}V${y + w / 2 + 14}Z`, BUT);
  g.t(x + w / 2, y + w / 2 - 22, city, 72, INK, 700, 'center');
}
const SIGNS = [[-190, 3560, .1, 'Day 1', 'Joined as a trainee', 620], [-190, 1500, .28, 'Agentic AI', 'My training stream', 580], [1590, 1900, .52, 'Capstone', 'AI Invoice Auditor', 600, BUT], [1590, 3700, .72, 'Day 136', 'Training complete', 580]];
const LEGS = [[262, 4400, 262, 330], [262, 330, 1178, 4170], [1178, 4170, 1178, 560]], LEG = LEGS.map(([a, b, c, d]) => Math.hypot(c - a, d - b)), ALL = LEG[0] + LEG[1] + LEG[2];
export const busAt = u => { let d = Math.max(0, Math.min(1, u)) * ALL, k = 0; while (k < 2 && d > LEG[k]) d -= LEG[k++]; const [ax, ay, bx, by] = LEGS[k], f = Math.min(1, d / LEG[k]), dir = j => Math.atan2(LEGS[j][3] - LEGS[j][1], LEGS[j][2] - LEGS[j][0]) + Math.PI / 2; let a = dir(k); const R = 260; if (k < 2 && LEG[k] - d < R) { let q = dir(k + 1); if (q - a > Math.PI) q -= 2 * Math.PI; if (a - q > Math.PI) q += 2 * Math.PI; a += (q - a) * .5 * (1 - (LEG[k] - d) / R); } else if (k && d < R) { let q = dir(k - 1); if (q - a > Math.PI) q -= 2 * Math.PI; if (a - q > Math.PI) q += 2 * Math.PI; a += (q - a) * .5 * (1 - d / R); } return [ax + (bx - ax) * f, ay + (by - ay) * f, a]; };
const ROAD = 'M262 4500V170L1178 4330V0';
function noida(g, st) {
  const R = st.far ? 'M262 5700V170L1178 4330V-1200' : ROAD; g.s(R, WHT, 344, null, 'butt', 'round'); g.s(R, INK, 312, null, 'butt', 'round'); g.s(R, BUT, 14, [90, 70]);
  for (const [x, y, k] of TREES) g.at(x, y, 0, k, () => { g.o(24, 22, 84, '#0A4433'); g.o(0, 0, 82, '#1D8A66'); g.o(-20, -22, 46, '#2BAA80'); });
  stone(g, 652, 330, 330, 600, 'Noida'); stone(g, 470, 3640, 330, 600, 'Mysuru');
  if (!st.dom) { g.t(817, 640, 'Since', 50, INK, 700, 'center'); g.t(817, 704, 'Dec 2026', 60, INK, 700, 'center'); g.t(635, 3950, 'Aug to', 50, INK, 700, 'center'); g.t(635, 4014, 'Dec 2026', 60, INK, 700, 'center'); }
  // signs come up as you pass them
  if (!st.dom && st.far) for (const [x, y, u, a, b, w, c] of SIGNS) { const q = Math.max(0, Math.min(1, (st.bus - u) / .035 + 1)), e = q * q * (3 - 2 * q), o = 1 + .16 * Math.sin(q * Math.PI); if (q < .02) continue; g.at(x, y, 0, e * o, () => { g.r(-w / 2 + 46, 20, 22, 190, '#0A4433'); g.r(w / 2 - 68, 20, 22, 190, '#0A4433'); g.rr(-w / 2 + 14, -166, w, 250, 20, '#0A4433'); g.rr(-w / 2, -180, w, 250, 20, c || WHT); g.t(0, -84, a, 74, INK, 700, 'center'); g.t(0, 10, b, 58, INK, 500, 'center'); }); }
  // the bus drives the road as you do
  const [bx, by, a] = busAt(st.bus);
  g.at(bx, by, a, 1, () => { g.rr(-74, -150, 164, 330, 26, '#0B1228'); g.rr(-88, -168, 176, 330, 26, TOM); g.rr(-66, -140, 132, 54, 8, ICE); for (const y of [-60, -30, 0]) g.r(-66, y, 132, 10, WHT); g.rr(-66, 110, 132, 30, 8, ICE); });
}
// ---- S, study ----
const NAMES = { 3: 'C++', 7: 'DSA', 11: 'SQL', 16: 'Machine learning', 21: 'Deep learning', 27: 'Python', 33: 'C++', 40: 'Algorithms', 47: 'Pandas' };
const SHELF = (() => { const q = rnd(4711), cs = [INK, TOM, WHT, GRN, BUT, VIO, PNK], out = []; let prev = ''; for (let s = 30, i = 0; s < LINE.L; s += 66, i++) { let c; do c = cs[Math.floor(q() * 7)]; while (c === prev); prev = c; const [x, y, a] = LINE.at(s); out.push({ x, y, a, c, h: [300, 320, 340, 280][Math.floor(q() * 4)], tc: [WHT, BUT, PNK].includes(c) ? INK : WHT, n: NAMES[i] }); } return out; })();
export const shelf = SHELF;
function study(g, st) {
  for (let i = 0; i < SHELF.length; i++) {
    const b = SHELF[i], out = st.book === i ? st.pull : 0;
    g.at(b.x, b.y, b.a, 1, () => { if (out) g.c.translate(0, -out * 70); g.r(-34, -b.h / 2, 70, b.h, b.c); g.r(-34, -b.h / 2 + 26, 70, 8, b.tc); g.r(-34, b.h / 2 - 34, 70, 8, b.tc); if (b.n) g.at(0, 0, Math.PI / 2, 1, () => g.t(0, 12, b.n, 34, b.tc, 700, 'center')); });
  }
}
// ---- H, honours ----
const STAR = (() => { let d = ''; for (let i = 0; i < 56; i++) { const q = i % 2 ? 362 : 400, a = i * Math.PI / 28; d += `${i ? 'L' : 'M'}${(q * Math.cos(a)).toFixed(1)} ${(q * Math.sin(a)).toFixed(1)}`; } return d + 'Z'; })();
function ribbon(g, x) { const w = 330, h = 4500, m = x + w / 2; g.f(`M${x} 0H${x + w}V${h}L${m} ${h - 120}L${x} ${h}Z`, TOM); g.f(`M${x + w * .3} 0H${x + w * .7}V${h - 72}L${m} ${h - 120}L${x + w * .3} ${h - 72}Z`, WHT); g.f(`M${x + w * .42} 0H${x + w * .58}V${h - 101}L${m} ${h - 120}L${x + w * .42} ${h - 101}Z`, INK); }
function honours(g, st) {
  ribbon(g, 100); ribbon(g, 1010); g.r(100, 2090, 1240, 330, TOM); g.r(100, 2189, 1240, 132, WHT); g.r(100, 2229, 1240, 52, INK);
  g.at(720, 2255, st.t * .12 + st.spin, 1, () => g.f(STAR, BUT)); g.o(720, 2255, 322, INK); g.o(720, 2255, 314, WHT);
  if (!st.dom) { g.t(720, 2190, 'Golden', 92, INK, 700, 'center'); g.t(720, 2286, 'Appreciation', 92, INK, 700, 'center'); g.t(720, 2382, 'Certificate', 92, INK, 700, 'center'); }
}
// ---- U, you ----
function you(g, st) {
  g.s('M270 0V3560C270 4060 460 4330 720 4330C980 4330 1170 4060 1170 3560V0', TOM, 340);
  for (const x of [100, 1000]) { g.r(x, 0, 340, 620, '#C9D3E3'); g.r(x, 0, 340, 60, '#9FADC4'); }
  g.s('M190 700V3560C190 4110 420 4412 720 4412C1020 4412 1250 4110 1250 3560V700', '#FF8466', 26, null, 'round');
  if (!st.far) return; const w = (st.t * 90) % 72; g.c.lineDashOffset = -w; g.s('M270 -40C270 -330 480 -430 720 -430C960 -430 1170 -330 1170 -40', '#D6DEEB', 14, [40, 32]); g.s('M400 -30C420 -170 560 -230 720 -230C880 -230 1020 -170 1040 -30', '#D6DEEB', 14, [40, 32]); g.c.lineDashOffset = 0;
  // whatever you send is drawn in, one after another, and clicks onto a pole
  PULL.forEach(([kind, x, x0, y0], i) => { const p = (st.t * .17 + i / PULL.length) % 1, near = Math.min(1, p / .42), e = near ** 3, out = Math.max(0, Math.min(1, (p - .54) / .05)), tx = Math.max(-50, Math.min(50, (st.mx - 720) * .06)) * (1 - e), wob = Math.sin(st.t * 2 + i * 2) * 22 * (1 - e); g.c.globalAlpha = Math.min(1, p / .06) * (1 - out); g.at(x0 + (x - x0) * e + tx, y0 + (-86 - y0) * e + wob, (1 - e) * (.5 - (i % 3) * .4) + (near === 1 ? Math.sin(st.t * 30) * Math.max(0, .06 - (p - .42)) : 0), 1, () => kind(g)); g.c.globalAlpha = 1; });
}
const mail = g => { g.rr(-126, -84, 252, 168, 10, INK); g.r(-114, -72, 228, 144, WHT); g.s('M-112 -70L0 22L112 -70', INK, 14, null, 'butt', 'round'); }, sheet = g => { g.f('M-78 -100H38L80 -58V100H-78Z', INK); g.f('M-66 -88H32L68 -52V88H-66Z', BUT); g.r(-44, -40, 74, 14, INK); g.r(-44, -10, 90, 14, INK); g.r(-44, 20, 90, 14, INK); g.r(-44, 50, 50, 14, INK); }, at_ = g => { g.o(0, 0, 92, VIO); g.t(0, 38, '@', 124, WHT, 700, 'center'); }, chat = g => { g.f('M-110 -84H110V54H-10L-64 104V54H-110Z', GRN); for (const x of [-52, 0, 52]) g.o(x, -14, 16, WHT); };
const PULL = [[mail, 270, 60, -640], [at_, 1170, 1330, -560], [sheet, 1110, 860, -760], [chat, 330, 470, -720], [mail, 1210, 1420, -720]];
export const LETTERS = [sorting, hospital, receipt, vision, agents, noida, study, honours, you];
// one stroke at a time, for the little map of where you've walked
export const STROKES = [[S_PATH], ['M270 0V4500', 'M270 2250H1170', 'M1170 4500V0'], ['M720 4500V0'], ['M262 0L720 4400L1178 0'], ['M250 4500L720 120L1190 4500', 'M430 3140H1010'], ['M262 4500V100L1178 4400V0'], [S_PATH], ['M270 0V4500', 'M270 2250H1170', 'M1170 4500V0'], ['M270 0V3560C270 4060 460 4330 720 4330C980 4330 1170 4060 1170 3560V0']];
