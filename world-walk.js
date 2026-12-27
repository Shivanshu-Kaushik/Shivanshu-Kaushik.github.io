// World 2: The long way round. You follow a line through nine places. At the end it turns out to be a name.
import { clamp, lerp, smooth, calm, makeGlide, makeTrack, copyText } from './util.js';
import { BANDS, LETTERS, STROKES, BOXES, GAP, LINE, boxAt, shelf, pen, INK, TOM, BUT, ICE, WHT } from './walk-art.js';

const BAR = 68, B = 1440;
const REST = (() => { let s = LINE.L * .1; while (s < LINE.L * .5) { const [x, y] = LINE.at(s); if (x < 500 && y > 470) break; s += 10; } return s; })();   // where the damaged box waits to be looked at
// d: what must be in view on a wide screen. n: the same on a phone or a narrow window. Both in world units, x inside the letter's band.
const STOPS = [
  { b: 0, d: [-60, 150, 1560, 900], n: [40, 40, 1360, 1080], name: 'S, sorting belt' },
  { b: 1, d: [0, 1140, 1440, 830], n: [50, 1090, 1340, 830], name: 'H, hospital' },
  { b: 2, d: [-120, 1672, 1680, 960], n: [350, 1660, 740, 1030], name: 'I, invoice' },
  { b: 3, d: [0, 60, 1440, 830], n: [80, 120, 1280, 900], name: 'V, vision' },
  { b: 4, d: [-30, 2580, 1500, 860], n: [330, 2560, 780, 640], name: 'A, agents' },
  { b: 5, d: [-60, 3500, 1300, 800], n: [330, 3560, 620, 760], name: 'N, Mysuru' },
  { b: 5, d: [0, 170, 1440, 830], n: [540, 270, 840, 740], name: 'N, Noida' },
  { b: 6, d: [-40, 150, 1500, 865], n: [40, 40, 1360, 1080], name: 'S, study' },
  { b: 7, d: [0, 1847, 1440, 830], n: [250, 1790, 940, 930], name: 'H, honours' },
  { b: 8, d: [0, 3200, 1440, 900], n: [60, 3300, 1320, 1180], name: 'U, you' },
  { b: 0, d: [0, -200, 12960, 4900], n: [0, -200, 12960, 4900], name: 'the whole route' },
];
// where the line goes between one stop and the next
const VIA = [
  [[720, 2250], [1180, 3420], [720, 4240], [1710, 4050], [1710, 2700]],
  [[2610, 2700], [2620, 3950], [3580, 3950], [3600, 3100]],
  [[3600, 1000], [4000, 260]],
  [[4860, 2200], [5040, 4120], [6050, 4150]],
  [[6930, 4180]],
  [[7480, 2500], [7560, 800]],
  [],
  [[9360, 2250], [9820, 3420], [9360, 4230], [10350, 4000], [10380, 3000]],
  [[11250, 1500], [11260, 330], [11790, 420], [11800, 2100]],
  [],
];

export const css = `
.scroller{color:${INK};font:500 20px/1.4 'Familjen Grotesk',sans-serif;background:${TOM}}
.stage{position:sticky;top:0;height:100%;overflow:hidden}
canvas{position:absolute;inset:0;width:100%;height:100%;display:block;touch-action:pan-y}
:focus-visible{outline:4px solid ${BUT};outline-offset:3px}
.bar{position:absolute;z-index:5;left:0;right:0;top:0;height:${BAR}px;background:${INK};color:${WHT};display:flex;align-items:center;padding:0 218px 0 clamp(16px,3.3vw,48px)}
.bar b{display:block;font-size:21px;font-weight:700;line-height:1.1}.bar span{display:block;color:${ICE};font-size:17px;line-height:1.25}
.go{display:flex;margin-left:auto}
.go button{position:relative;width:25px;height:56px;padding:6px 4px;border:0;background:none;transition:transform .3s cubic-bezier(.3,1.8,.5,1)}
.go button:hover{transform:translateY(-4px) scale(1.15)}
.go svg{display:block;width:100%;height:100%;overflow:visible}
.go path{fill:none;stroke-linecap:round;stroke-linejoin:round}.go .t{stroke:#61709C;stroke-width:110}.go .w{stroke:${BUT};stroke-width:330}
.go button::after{content:attr(data-tip);position:absolute;top:62px;right:50%;transform:translateX(50%);background:${WHT};color:${INK};font-weight:700;font-size:16px;line-height:1.1;padding:9px 12px;border-radius:8px;white-space:nowrap;opacity:0;visibility:hidden;pointer-events:none}
.go button:hover::after,.go button:focus-visible::after{opacity:1;visibility:visible}
.skip{margin-left:16px;border:0;background:none;color:${WHT};font-weight:700;font-size:17px;padding:14px 6px;text-decoration:underline;text-underline-offset:4px;text-decoration-thickness:2px}
.skip:hover{color:${BUT}}
.cap{position:absolute;left:0;top:0;transform-origin:0 0;visibility:hidden}
.cap{opacity:0;transition:opacity .35s,visibility 0s .35s}
.cap.on{visibility:visible;opacity:1;transition-delay:0s}
.cap h1,.cap h2{font-weight:700;letter-spacing:-.038em;line-height:.95}
.cap p{line-height:1.38}
.cap .tools{font-weight:600}
.cap.pale{color:${WHT}}.cap.pale .tools{color:${ICE}}
.act{border:0;background:${INK};color:${WHT};font-weight:700;font-size:21px;line-height:1.1;padding:16px 22px;text-decoration:none;display:inline-block;transition:transform .3s cubic-bezier(.3,1.8,.5,1),background .2s,color .2s}
.act:hover{transform:translateY(-3px) rotate(-1deg);background:${BUT};color:${INK}}.act:active{transform:scale(.96)}
.pale .act,.act.lt{background:${WHT};color:${INK}}.pale .act:hover,.act.lt:hover{background:${BUT}}
.acts{display:flex;flex-wrap:wrap;gap:10px;margin-top:22px}
.mail{color:inherit;font-weight:700;text-underline-offset:5px;text-decoration-thickness:3px;overflow-wrap:anywhere}
.ticks li{position:relative;font-weight:700;font-size:35px;line-height:1;padding:11px 16px 13px;margin-inline:-16px;transition:background .25s}
.ticks li::after{content:'';position:absolute;right:22px;top:16px;width:14px;height:24px;border:solid #0F5C46;border-width:0 8px 8px 0;transform:rotate(42deg) scale(0);transition:transform .35s cubic-bezier(.3,2,.5,1)}
.ticks li.on::after{transform:rotate(42deg)}
.ticks li.hot::after{content:'₹500 over';width:auto;height:auto;border:0;transform:scale(0);top:12px;right:16px;transform-origin:100% 50%}.ticks li.hot.on::after{transform:none}.ticks li.hot.on{background:${TOM}}
.end{position:absolute;z-index:4;left:0;right:0;top:${BAR}px;background:${INK};color:${WHT};padding:14px clamp(16px,3.3vw,48px) 26px;display:flex;justify-content:space-between;align-items:flex-end;gap:16px 40px;flex-wrap:wrap;transform:translateY(-102%);visibility:hidden;transition:transform .7s cubic-bezier(.2,.8,.2,1),visibility 0s .7s}
.end.on{transform:none;visibility:visible;transition-delay:0s}
.end h2{font-size:clamp(32px,4.5vw,66px);font-weight:700;letter-spacing:-.035em;line-height:1}
.end .acts{margin:0}.end p{margin-top:8px;color:${ICE}}
.first{white-space:nowrap;position:absolute;z-index:3;left:50%;bottom:20px;transform:translateX(-50%);background:${WHT};font-weight:700;font-size:18px;line-height:1.1;padding:13px 18px;transition:opacity .3s;animation:nudge 1.6s ease-in-out infinite;pointer-events:none}
@keyframes nudge{50%{transform:translate(-50%,8px)}}
.panel{position:absolute;z-index:3;overflow:hidden;transition:background .5s}
.narrow .panel .cap{transform:none!important;width:auto!important;left:20px;right:20px;top:18px;opacity:0;transition:opacity .25s,visibility 0s .25s}
.narrow .panel .cap{color:${INK}}.narrow .panel .cap .tools,.narrow .panel .cap p{color:inherit!important}.narrow .panel.dark .cap{color:${WHT}}.narrow .panel.dark .act{background:${WHT};color:${INK}}.narrow .panel:not(.dark) .act:not(.lt){background:${INK};color:${WHT}}
.narrow .panel .cap.on{opacity:1;transition-delay:.12s,0s}
.narrow .cap h1,.narrow .cap h2{font-size:clamp(29px,8.2vw,40px)!important}
.narrow .cap p,.narrow .cap .mail{font-size:18px!important;margin-top:10px!important}.narrow .cap{text-align:left!important}
.narrow .cap .city{display:block!important}.narrow .ticks,.narrow .cap .gap{display:none}
.narrow .act{font-size:17px;padding:14px 15px}.narrow .acts{margin-top:14px;gap:8px}
.narrow .bar span,.narrow .bar .go,.narrow .bar .skip{display:none}.narrow .bar{padding-right:130px}.narrow .bar b{font-size:19px}
.mapnav{display:none}
.narrow .mapnav{display:flex;position:absolute;z-index:4;background:${INK};align-items:center;padding:0 8px;height:58px}
.narrow .mapnav .go{flex:1;margin:0;justify-content:space-between}.narrow .mapnav .go button{flex:1;width:auto;max-width:44px;height:54px;padding:7px 2px}
.narrow .mapnav .go button::after{display:none}
.short .panel .cap{top:12px}.short .cap h1,.short .cap h2{font-size:25px!important}.short .cap p,.short .cap .mail{font-size:16px!important;line-height:1.3;margin-top:7px!important}.short .cap .acts{margin-top:9px}.short .cap .act{padding:11px 13px;font-size:16px}.short .cap .tools{display:none}
.narrow .first{bottom:auto;top:84px}.side .first{left:28%;top:auto;bottom:20px}
.narrow .end{top:auto;bottom:0;transform:translateY(102%);padding-block:20px 24px;align-content:center}.narrow .end.on{transform:none}
`;

export function mount({ root, scroller, data, resume }) {
  const { me, invoice, xray, belt, jobs, school, awards } = data;
  const nav = where => `<nav class="go" aria-label="${where}">${STROKES.map((p, i) => `<button type="button" data-l="${i}"><svg viewBox="0 -100 1440 4700" aria-hidden="true">${p.map(d => `<path class="t" d="${d}"/>`).join('')}${p.map(d => `<path class="w" d="${d}" pathLength="1" stroke-dasharray="0 2"/>`).join('')}</svg></button>`).join('')}</nav>`;
  const C = (k, x, y, w, html, cls = '') => `<div class="cap ${cls}" data-k="${k}" data-x="${x}" data-y="${y}" style="width:${w}px">${html}</div>`;
  const f = (z, t = 0) => `font-size:${z}px;margin-top:${t}px`;
  const lines = j => `<span style="display:block">${j.org}</span><span style="display:block">${j.title}</span>`;
  const caps = [
    C(0, 494, 540, 480, `<h1 style="${f(98)}">Follow the line.</h1><p style="${f(24, 20)}">It goes past everything I’ve built. This belt is my ${belt.title.toLowerCase()} project from UPES. One of these boxes is damaged. Can you see it before my model does?</p><div class="acts"><button type="button" class="act" data-do="show">Show me the box</button><a class="act lt" href="${belt.code}" target="_blank" rel="noopener">Code</a></div>`),
    C(1, 486, 1230, 470, `<h2 style="${f(74)}">${xray.title}</h2><p style="${f(24, 20)}">${xray.where}. ${xray.what}</p><p class="tools" style="${f(20, 14)}">${xray.tools.slice(1).join(', ')}</p><div class="acts"><button type="button" class="act" data-do="scan">Scan again</button><a class="act" href="${xray.code}" target="_blank" rel="noopener">Code</a></div>`, 'pale'),
    C(2, 440, 1694, 560, `<h2 style="${f(86)}">${invoice.title}</h2><p style="${f(28, 22)}">${invoice.where}. ${invoice.what}</p><ol class="ticks" style="margin-top:20px">${invoice.steps.map((s, i) => `<li${i === 3 ? ' class="hot"' : ''}>${s}</li>`).join('')}</ol><p style="${f(26, 16)}"><b>My part.</b> The LangGraph workflow, and the dashboard where a person checks every flag.</p>`),
    C(3, 552, 210, 372, `<h2 style="${f(68)}">What my models can see</h2><p style="${f(23, 22)}">Computer vision with TensorFlow, Keras and OpenCV. DenseNet121, ResNet34 and EfficientNetV2M, and Pandas to get the data ready.</p>`),
    C(4, 420, 3078, 610, `<h2 style="${f(52)};line-height:1.05">Agents that hand over to each other</h2><p style="${f(27, 14)};color:${ICE}">LangGraph, LangChain, MCP, A2A, RAG with Qdrant, AWS Bedrock, FastAPI, PostgreSQL, Redis, Docker</p>`, 'pale'),
    C(5, 484, 3850, 302, `<h2 class="city" style="display:none">${jobs.trainee.city}</h2><p style="${f(29)};font-weight:600">${lines(jobs.trainee)}<span style="display:block">Trainee</span></p><p style="${f(27, 16)}">${jobs.trainee.when}</p>`, 'mid'),
    C(6, 664, 545, 306, `<h2 class="city" style="display:none">${jobs.now.city}</h2><p style="${f(30)};font-weight:600">${lines(jobs.now)}</p><p style="${f(28, 18)}">${jobs.now.kind}</p><p style="${f(28, 2)}">since Dec 2026</p>`, 'mid'),
    C(7, 528, 505, 390, `<h2 style="${f(50)}">${school.title}</h2><p style="${f(24, 16)}">${school.org}, 2022 to 2026. ${school.note}</p><p style="${f(24, 14)}">And the ${awards[1].title} programme on Forage, in 2025.</p>`),
    C(8, 430, 2090, 580, `<h2 style="${f(72)};line-height:1">${awards[0].title}</h2><p style="${f(28, 16)}">${awards[0].note.replace('Foundation, ', 'Foundation, <br class="gap">')}</p>`, 'mid'),
    C(9, 478, 3290, 500, `<h2 style="${f(80)}">You found the end.</h2><p style="${f(24, 22)}">Working on an AI agent or a computer vision problem? I’d like to hear about it.</p><p style="margin-top:20px"><a class="mail" style="font-size:28px" href="mailto:${me.email}">${me.email}</a></p><div class="acts"><button type="button" class="act" data-do="copy">Copy address</button><button type="button" class="act" data-do="last">Now look back</button></div>`),
  ].join('');
  scroller.innerHTML = `<div class="stage"><canvas aria-hidden="true"></canvas>
    <header class="bar"><div><b>${me.name}</b><span>${me.role}, ${me.at}</span></div>${nav('Places on the way')}<button type="button" class="skip" data-do="last">Skip to the end</button></header>
    <div class="panel">${caps}</div><div class="mapnav">${nav('Places on the way, small screen')}</div>
    <div class="first" aria-hidden="true">Scroll to start walking</div>
    <div class="end"><div><h2>You’ve been walking along my name.</h2><p>${me.name}, ${me.role} at ${me.at}</p></div><div class="acts"><button type="button" class="act lt" data-do="again">Walk it again</button><button type="button" class="act lt" data-do="cv">Résumé</button><a class="act lt" href="${me.linkedin}" target="_blank" rel="noopener">LinkedIn</a><a class="act lt" href="${me.github}" target="_blank" rel="noopener">GitHub</a></div></div>
    <p class="sr" role="status"></p></div><div class="road"></div>`;
  root.querySelectorAll('.mid').forEach(e => { e.style.textAlign = 'center'; });

  const $ = s => scroller.querySelector(s), $$ = s => [...scroller.querySelectorAll(s)];
  const stage = $('.stage'), cv = $('canvas'), ctx = cv.getContext('2d', { alpha: false }), g = pen(ctx); g.c = ctx;
  const panel = $('.panel'), mapnav = $('.mapnav'), end = $('.end'), first = $('.first'), capEl = $$('.cap').map(e => ({ e, k: +e.dataset.k, x: +e.dataset.x, y: +e.dataset.y }));
  const glide = makeGlide(scroller), LAST = STOPS.length - 1;
  let W = 0, HH = 0, dpr = 1, narrow = false, side = false, F = {}, E = {}, track, legs, goal = 0, pos = null, live = false, raf = 0, then = 0, idle = 0;
  const st = { t: 0, roll: 0, scan: 1, beam: 0, tick: 0, steps: invoice.steps, mx: 720, my: 700, blink: 1, bus: 0, book: -1, pull: 0, spin: 0, spinTo: 0, rush: 0, mark: null, dom: true };

  // ---------- where the camera stands for each stop ----------
  function plan() {
    if (track && W === scroller.clientWidth && HH === scroller.clientHeight) return; W = scroller.clientWidth; HH = scroller.clientHeight; if (!W || !HH) return;
    dpr = Math.min(devicePixelRatio || 1, 2, Math.sqrt(3.6e6 / (W * HH))); cv.width = Math.round(W * dpr); cv.height = Math.round(HH * dpr);
    const open = Math.min(W / 1440, (HH - BAR) / 830); narrow = open < .66 || W < 900; side = narrow && W / HH > 1.25;
    stage.classList.toggle('narrow', narrow); stage.classList.toggle('short', HH < 480); stage.classList.toggle('side', side); end.style.minHeight = '';
    if (narrow) {
      panel.style.cssText = side ? `right:0;top:${BAR}px;bottom:58px;width:44%` : 'left:0;right:0;bottom:58px;height:0';
      let need = 0; for (const c of capEl) need = Math.max(need, c.e.offsetHeight);
      const ph = side ? 0 : Math.min(need + 40, HH * .58);
      if (!side) panel.style.height = ph + 'px';
      panel.style.overflowY = need + 36 > (side ? HH - BAR - 58 : ph) ? 'auto' : 'hidden';
      mapnav.style.cssText = side ? 'right:0;width:44%;bottom:0' : 'left:0;right:0;bottom:0';
      F = side ? { x: 0, y: BAR, w: W * .56, h: HH - BAR } : { x: 0, y: BAR, w: W, h: HH - BAR - 58 - ph };
      end.style.minHeight = side ? '' : ph + 58 + 'px';
      E = side ? { x: 0, y: BAR, w: W, h: HH - BAR - end.offsetHeight } : F;
    } else { panel.style.cssText = 'inset:0;overflow:visible'; F = { x: 0, y: BAR, w: W, h: HH - BAR }; const eh = end.offsetHeight; E = { x: 0, y: BAR + eh, w: W, h: HH - BAR - eh }; }
    const cam = STOPS.map((s, i) => { const [x, y, w, h] = narrow ? s.n : s.d, q = i === LAST ? E : F, k = Math.min(q.w / w, q.h / h); return { x: s.b * B + x + w / 2, y: y + h / 2, k, ox: q.x + q.w / 2, oy: q.y + q.h / 2 }; });
    legs = VIA.map((v, i) => {
      const p = [[cam[i].x, cam[i].y], ...v, [cam[i + 1].x, cam[i + 1].y]], pts = [], n = p.length - 1; let L = 0, z = p[0];
      for (let s = 0; s < n; s++) for (let q = s ? 1 : 0; q <= 24; q++) {   // Catmull-Rom through the points, measured as we go
        const t = q / 24, a = p[Math.max(0, s - 1)], b = p[s], c = p[s + 1], d = p[Math.min(n, s + 2)], T = [0, 1].map(j => .5 * (2 * b[j] + (c[j] - a[j]) * t + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * t * t + (3 * b[j] - a[j] - 3 * c[j] + d[j]) * t ** 3));
        L += Math.hypot(T[0] - z[0], T[1] - z[1]); pts.push([L, ...T]); z = T;
      }
      return { L, pts, a: cam[i], b: cam[i + 1] };
    });
    was = -1;
    const keep = track && pos !== null ? track.read(pos) : null;
    track = makeTrack(STOPS.length, i => i === LAST ? .7 : 1.05, i => i === LAST - 1 ? 1.9 : clamp(legs[i].L / 2300, .9, 2.5)); track.cam = cam;
    $('.road').style.height = track.total * HH + 'px';
    if (keep) { const v = keep.t ? track.at[keep.i].out + keep.t * (track.at[keep.i + 1].in - track.at[keep.i].out) : track.at[keep.i].in + keep.hold * (track.at[keep.i].out - track.at[keep.i].in); scroller.scrollTop = v * HH; goal = pos = v; }
  }
  function camera(r) {
    if (!r.t) return track.cam[r.i];
    const l = legs[r.i], e = smooth(r.t), d = e * l.L, a = l.pts; let lo = 0, hi = a.length - 1; while (hi - lo > 1) { const m = (lo + hi) >> 1; a[m][0] < d ? lo = m : hi = m; }
    const f = clamp((d - a[lo][0]) / (a[hi][0] - a[lo][0] || 1)), dip = r.i === LAST - 1 ? 0 : Math.min(.5, l.L / 9000) * Math.sin(Math.PI * e);
    return { x: lerp(a[lo][1], a[hi][1], f), y: lerp(a[lo][2], a[hi][2], f), k: Math.exp(lerp(Math.log(l.a.k), Math.log(l.b.k), e) - dip), ox: lerp(l.a.ox, l.b.ox, e), oy: lerp(l.a.oy, l.b.oy, e) };
  }

  // ---------- one frame ----------
  let was = -1;
  function draw(dt) {
    const r = track.read(pos), c = camera(r), s = c.k, x0 = c.x - c.ox / s, y0 = c.y - c.oy / s, x1 = x0 + W / s, y1 = y0 + HH / s;
    st.cam = { x0, y0, s }; st.dom = !narrow && s > .3; const at = r.t > .5 ? r.i + 1 : r.i;
    st.t += dt; { const g = st.rush * (1 - Math.exp(-dt * 3.2)); st.rush = st.rush < 2 ? 0 : st.rush - g; st.roll += dt * 55 + g; } st.spin += (st.spinTo - st.spin) * Math.min(1, dt * 2.4); st.pull += ((st.book >= 0 ? 1 : 0) - st.pull) * Math.min(1, dt * 14);
    const bl = st.t % 4.2; st.blink = bl < .16 ? Math.max(.06, Math.abs(bl - .08) / .08) : 1;
    if (st.beam > 0) { st.beam = Math.min(1, st.beam + dt * .75); st.scan = clamp((st.beam - .15) * 1.4); if (st.beam >= 1) st.beam = 0; }
    st.tick = r.i < 2 ? 0 : r.i > 2 ? 9 : r.t ? 9 : r.hold * 9.5; if (calm()) st.tick = 9;
    const n0 = track.at[4].out, n1 = track.at[6].in + .1; st.bus = clamp((pos - n0) / (n1 - n0));
    ctx.setTransform(dpr * s, 0, 0, dpr * s, -x0 * s * dpr, -y0 * s * dpr);
    const i0 = clamp(Math.floor(x0 / B), 0, 8), i1 = clamp(Math.floor((x1 + 60) / B), 0, 8), px = 1 / s;
    if (x0 < 0) g.r(x0, y0, -x0 + px, y1 - y0, BANDS[0]); if (x1 > 9 * B) g.r(9 * B - px, y0, x1 - 9 * B + px, y1 - y0, BANDS[8]);
    for (let i = i0; i <= i1; i++) g.r(i * B - px * .5, y0, B + px, y1 - y0, BANDS[i]);
    const mx = st.mx, my = st.my;
    for (let i = Math.max(0, i0 - 0); i <= i1; i++) { ctx.save(); ctx.translate(i * B, 0); if (st.px !== undefined) { st.mx = st.px / s + x0 - i * B; st.my = st.py / s + y0; } LETTERS[i](g, st); ctx.restore(); }
    st.mx = mx; st.my = my;
    // words that belong to a place move with it
    for (const q of capEl) {
      if (narrow) { q.e.classList.toggle('on', at !== LAST && q.k === at); continue; }
      const X = (STOPS[q.k].b * B + q.x - x0) * s, Y = (q.y - y0) * s, on = s > .3 && (q.k === at || (r.t > 0 && (q.k === r.i || q.k === r.i + 1))) && X < W + 40 && X > -700 && Y < HH + 40 && Y > -1000;
      if (X < W * 2 && X > -W * 2) q.e.style.transform = `translate(${X.toFixed(2)}px,${Y.toFixed(2)}px) scale(${s.toFixed(4)})`; if (q.on !== on) { q.on = on; q.e.classList.toggle('on', on); }
    }
    if (narrow && was !== at) { const b = STOPS[at].b; panel.style.background = BANDS[b]; panel.classList.toggle('dark', b === 1 || b === 5); panel.scrollTop = 0; }
    was = at;
    ticks.forEach((l, i) => l.classList.toggle('on', st.tick > i + .5));
    end.classList.toggle('on', r.i === LAST || (r.i === LAST - 1 && r.t > .72)); first.style.opacity = pos > .25 ? 0 : 1;
    // the map fills in as you go
    const w = r.i === LAST ? 9 : STOPS[r.i].b + (r.i === 5 ? .3 : r.i === 6 ? .8 : 0) + (r.t ? smooth(r.t) * ((r.i === LAST - 1 ? 9 : STOPS[r.i + 1].b + (r.i === 4 ? .3 : r.i === 5 ? .8 : 0)) - STOPS[r.i].b - (r.i === 5 ? .3 : r.i === 6 ? .8 : 0)) : 0) + (r.i < LAST ? .12 : 0);
    if (Math.abs(w - map) > .004) { map = w; maps.forEach(b => b.forEach((ps, i) => { const q = clamp(w - i) * ps.length; ps.forEach((p, j) => { const z = clamp(q - j); p.style.visibility = z < .02 ? 'hidden' : 'visible'; p.setAttribute('stroke-dasharray', z.toFixed(3) + ' 2'); }); })); }
  }
  let map = -1; const maps = $$('.go').map(n => [...n.children].map(b => [...b.querySelectorAll('.w')])), ticks = $$('.ticks li');
  $$('.go button').forEach(b => { const n = STOPS.find(s => s.b === +b.dataset.l).name; b.setAttribute('aria-label', n); b.dataset.tip = n.slice(3).replace(/^./, x => x.toUpperCase()).replace('Mysuru', 'Mysuru to Noida'); });

  function frame(now) {
    if (!live) return; raf = requestAnimationFrame(frame);
    const dt = Math.min(.05, (now - then) / 1000 || .016);
    goal = scroller.scrollTop / HH; const d = goal - pos, still = Math.abs(d) < .0004;
    if (still && calm() && idle > 3) { then = now; return; }
    if (still && idle > 20 && now - then < 30) return;      // ease off to half rate when nobody is moving
    then = now; idle = still ? idle + 1 : 0;
    pos = still || calm() ? goal : pos + d * (1 - Math.exp(-dt * 8)); draw(calm() ? 0 : dt);
  }
  const goto = i => { idle = 0; glide.to(track.mid(i) * HH); };

  // ---------- things you can touch ----------
  const local = e => { const b = cv.getBoundingClientRect(); return [e.clientX - b.left, e.clientY - b.top]; };
  const boxHit = (x, y) => { if (x < 0 || x > B) return -1; for (let i = BOXES - 1; i >= 0; i--) { const b = boxAt(i, st.roll); if (Math.hypot(b.x - x, b.y - y) < 150) return i; } return -1; };
  const hit = (X, Y) => {
    const { x0, y0, s } = st.cam, x = X / s + x0, y = Y / s + y0, b = boxHit(x, y); if (b >= 0) return ['box', b];
    const sx = x - 6 * B; if (sx > 0 && sx < B) for (let i = shelf.length - 1; i >= 0; i--) { const k = shelf[i], c = Math.cos(k.a), q = Math.sin(k.a), dx = sx - k.x, dy = y - k.y; if (Math.abs(dx * c + dy * q) < 35 && Math.abs(dy * c - dx * q) < k.h / 2) return ['book', i]; }
    if (Math.hypot(x - 7 * B - 720, y - 2255) < 400) return ['medal']; return null;
  };
  cv.addEventListener('pointermove', e => { [st.px, st.py] = local(e); const h = st.cam && st.cam.s > .3 ? hit(st.px, st.py) : null; st.book = h?.[0] === 'book' ? h[1] : -1; cv.style.cursor = h ? 'pointer' : ''; });
  stage.addEventListener('pointermove', e => { [st.px, st.py] = local(e); }, { passive: true });
  cv.addEventListener('pointerleave', () => { st.book = -1; });
  cv.addEventListener('click', e => {
    if (st.cam.s < .3) { const x = local(e)[0] / st.cam.s + st.cam.x0, i = Math.floor(x / B); if (i >= 0 && i < 9) goto(STOPS.findIndex(s => s.b === i)); return; }
    const h = hit(...local(e)); if (!h) return;
    if (h[0] === 'box') { st.mark = { i: h[1] }; $('.sr').textContent = h[1] === 4 ? 'Damaged corner. You found it.' : 'This one’s fine.'; }
    if (h[0] === 'medal') st.spinTo += Math.PI;
  });
  scroller.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.l) return goto(STOPS.findIndex(s => s.b === +b.dataset.l));
    ({ show: () => { st.mark = { i: 4 }; const at = ((4 * GAP + 150 + st.roll + st.rush) % LINE.L + LINE.L) % LINE.L, d = ((REST - at) % LINE.L + LINE.L) % LINE.L; if (d > 600 && d < LINE.L - 120) { if (calm()) st.roll += d; else st.rush += d; } idle = 0; $('.sr').textContent = 'The damaged box is circled.'; if (calm()) draw(0); },
      scan: () => { st.scan = calm() ? 1 : 0; st.beam = calm() ? 0 : .01; }, copy: () => copyText(b, me.email), last: () => goto(LAST), again: () => goto(0), cv: resume })[b.dataset.do]?.();
  });
  panel.addEventListener('focusin', e => { const k = capEl.find(c => c.e.contains(e.target))?.k; if (k !== undefined && Math.abs(track.read(goal).i - k) > 0) goto(k); });
  scroller.addEventListener('keydown', e => {
    const d = { ArrowRight: 1, PageDown: 1, ArrowLeft: -1, PageUp: -1 }[e.key]; if (!d || e.target.closest?.('a')) return; e.preventDefault();
    const r = track.read(goal); goto(clamp((r.t > .5 ? r.i + 1 : r.i) + d, 0, LAST));
  });
  const ro = new ResizeObserver(() => { if (live) { plan(); idle = 0; draw(0); } });
  return {
    start() { live = true; plan(); if (pos === null) goal = pos = scroller.scrollTop / HH; idle = 0; then = performance.now(); draw(0); ro.observe(scroller); cancelAnimationFrame(raf); raf = requestAnimationFrame(frame); },
    stop() { live = false; cancelAnimationFrame(raf); glide.stop(); ro.disconnect(); },
    goto, stops: () => track.at.map((_, i) => track.mid(i)),
  };
}
