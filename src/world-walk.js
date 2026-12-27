// The long way round. My name is nine giant letters, and each one is built from something I've done. You walk through them in order.
import { clamp, lerp, smooth, calm, makeGlide, makeTrack, copyText } from './util.js';
import { icon } from './icons.js';
import { DAYS } from './fold-scene.js';
import { BANDS, LETTERS, STROKES, BOXES, GAP, LINE, boxAt, shelf, pen, busAt, INK, TOM, BUT, ICE, WHT } from './walk-art.js';

const BAR = 68, B = 1440, N = 9, WORD = 'SHIVANSHU';
const REST = (() => { let s = LINE.L * .1; while (s < LINE.L * .5) { const [x, y] = LINE.at(s); if (x < 500 && y > 470) break; s += 10; } return s; })();   // where the damaged box waits to be looked at
// the part of each letter to stand in front of: x, y, width, height, inside that letter's own 1440 x 4500 band
const VIEW = [[40, 40, 1360, 1080], [50, 1090, 1340, 1060], [330, 1640, 780, 1050], [80, 120, 1280, 1000], [290, 2545, 860, 835], [540, 250, 880, 760], [40, 40, 1360, 1080], [250, 1790, 940, 930], [60, -600, 1320, 1560]];
const LABEL = ['Parcels', 'X-rays', 'Invoices', 'Vision', 'Agents', 'Infosys', 'Study', 'Award', 'Contact'];
const ICONS = ['parcel', 'xray', 'invoice', 'eye', 'agents', 'route', 'study', 'award', 'letter'];
const DARK = [0, 1, 0, 0, 0, 1, 0, 0, 0];

export const css = `
.scroller{color:${INK};font:500 20px/1.4 'Familjen Grotesk',sans-serif;background:${TOM}}
.stage{position:sticky;top:0;height:100%;overflow:hidden;background:${INK}}
canvas{position:absolute;inset:0;width:100%;height:100%;display:block;touch-action:pan-y}
:focus-visible{outline:4px solid ${BUT};outline-offset:3px}
.bar{position:absolute;z-index:6;left:0;right:0;top:0;height:${BAR}px;background:${INK};color:${WHT};display:flex;align-items:center;justify-content:space-between;padding:0 218px 0 clamp(16px,3.3vw,48px)}
.bar b{display:block;font-size:21px;font-weight:700;line-height:1.1}.bar span{display:block;color:${ICE};font-size:17px;line-height:1.25}
.bar button{border:0;background:none;color:${WHT};font-weight:700;font-size:17px;min-height:44px;padding:0 8px;text-decoration:underline;text-underline-offset:4px;text-decoration-thickness:2px}.bar button:hover{color:${BUT}}
h1,h2{font-weight:700;letter-spacing:-.038em;line-height:.98}
.act{border:0;background:${INK};color:${WHT};font-weight:700;font-size:20px;line-height:1.1;min-height:50px;padding:0 21px;text-decoration:none;display:inline-flex;align-items:center;transition:transform .3s cubic-bezier(.3,1.8,.5,1),background .2s,color .2s}
.act:hover{transform:translateY(-3px);background:${BUT};color:${INK}}.act:active{transform:scale(.97)}
.dark .act,.act.lt{background:${WHT};color:${INK}}.dark .act:hover,.act.lt:hover{background:${BUT}}
.acts{display:flex;flex-wrap:wrap;gap:10px;margin-top:24px}

.hello{position:absolute;z-index:3;left:0;right:0;top:${BAR}px;background:${INK};color:${WHT};padding:clamp(14px,3vh,34px) clamp(16px,3.3vw,48px) clamp(16px,3.2vh,36px);display:flex;justify-content:space-between;align-items:flex-end;gap:18px 40px;will-change:transform}
.hello h1{font-size:clamp(38px,5vw,78px)}.hello p{margin-top:12px;font-size:clamp(18px,1.5vw,22px);color:${ICE};max-width:46em}.hello .act{flex:none;background:${BUT};color:${INK};min-height:58px;font-size:22px;padding:0 26px}.hello .act:hover{background:${WHT}}
.panel{position:absolute;z-index:2;overflow:hidden;will-change:transform}
.cap{position:absolute;inset:0;display:flex;flex-direction:column;justify-content:center;padding:26px clamp(26px,4vw,72px) 26px clamp(26px,3.6vw,64px);opacity:0;visibility:hidden;transform:translateY(24px);transition:opacity .25s,transform .5s cubic-bezier(.2,.8,.2,1),visibility 0s .25s}
.cap.on{opacity:1;visibility:visible;transform:none;transition-delay:.12s,.12s,0s}.cap.dark{color:${WHT}}
.cap .is{display:flex;align-items:center;gap:12px;font-weight:700;font-size:19px;line-height:1.15;margin-bottom:18px}.cap .is i{font-style:normal;flex:none;width:40px;height:40px;display:grid;place-items:center;background:${INK};color:${WHT};font-size:25px;line-height:1}.cap.dark .is i{background:${WHT};color:${INK}}
.cap h2{font-size:clamp(34px,min(4vw,7vh),66px)}.cap p{margin-top:clamp(10px,2vh,18px);font-size:clamp(17px,min(1.5vw,2.75vh),22px);line-height:1.42;max-width:32em}.cap .tools{font-size:clamp(17px,1.25vw,19px);font-weight:600;margin-top:14px}
.mail{color:inherit;font-weight:700;font-size:clamp(20px,1.8vw,27px);text-underline-offset:5px;text-decoration-thickness:3px;overflow-wrap:anywhere}
.step{position:absolute;z-index:3;display:flex;align-items:center;gap:8px;transition:opacity .3s,visibility 0s .3s;opacity:0;visibility:hidden}.step.on{opacity:1;visibility:visible;transition-delay:0s}
.step button{border:0;background:none;color:inherit;font-weight:700;font-size:18px;min-height:46px;padding:0 6px;display:inline-flex;align-items:center;gap:9px}.step button:hover span{text-decoration:underline;text-underline-offset:4px;text-decoration-thickness:2px}
.step svg{width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:3.4;transition:transform .3s cubic-bezier(.3,1.8,.5,1)}.step .nx:hover svg{transform:translateX(5px)}.step .pv:hover svg{transform:translateX(-5px)}.step .nx{margin-left:auto}.step.dark{color:${WHT}}

.map{position:absolute;z-index:4;left:0;right:0;bottom:0;height:var(--map);display:grid;grid-template-columns:repeat(9,1fr);background:${INK};border-top:4px solid ${INK}}
.map button{position:relative;border:0;padding:0 8px;min-width:0;background:var(--c);color:var(--i);display:flex;align-items:center;justify-content:center;gap:10px;font-weight:700;font-size:clamp(16px,1.2vw,18px);line-height:1;}
.map .sw{position:relative;flex:none;height:38px;width:27px;overflow:hidden}.map .sw>*{position:absolute;left:0;top:0;transition:transform .38s cubic-bezier(.4,0,.2,1.2)}.map .ic{width:27px;height:27px;top:6px!important;transform:translateY(44px)}.map button:hover .ic,.map button:focus-visible .ic{transform:none}.map button:hover .lt,.map button:focus-visible .lt{transform:translateY(-44px)}
.ic .f{fill:currentColor}.ic .l,.ic .c{fill:none;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}.ic .l{stroke:currentColor}.ic .c{stroke:var(--c);stroke-width:1.6}.cap .is .ic{width:30px;height:30px;margin-left:-2px}
.walker{position:absolute;z-index:5;left:0;bottom:calc(var(--map) - 5px);width:36px;height:51px;pointer-events:none;overflow:visible;will-change:transform}.walker g{transform-box:fill-box}.walker .lg{stroke:${INK};stroke-width:7;stroke-linecap:round;transform-origin:50% 0}.walker .hd{fill:${WHT}}.walker .o{fill:none;stroke:${WHT};stroke-width:5}.go .lg{animation:leg .42s linear infinite}.go .lg+.lg{animation-delay:-.21s}.go .bd{animation:bob .21s ease-in-out infinite alternate}@keyframes leg{0%,100%{transform:rotate(26deg)}50%{transform:rotate(-26deg)}}@keyframes bob{to{transform:translateY(-2.5px)}}
.meter{display:flex;align-items:center;gap:0;margin-top:clamp(14px,2.6vh,24px);width:fit-content;max-width:100%;border:4px solid ${WHT};border-radius:12px;font-weight:700;font-size:19px;line-height:1.1}.meter b{padding:11px 16px;background:${WHT};color:${INK};font-size:25px;white-space:nowrap;font-variant-numeric:tabular-nums}.meter span{padding:8px 18px}.meter.home b{background:${BUT}}.meter+.acts{margin-top:16px}.narrow .meter{font-size:17px;margin-top:10px;border-width:3px}.narrow .meter b{font-size:20px;padding:7px 11px}.narrow .meter span{padding:5px 12px}.narrow .walker{width:25px;height:36px;bottom:calc(var(--map) - 3px)}.short .walker{display:none}
.map .lt{height:38px;width:auto;overflow:visible}.map .lt path{fill:none;stroke:currentColor;stroke-width:420;stroke-linecap:butt;stroke-linejoin:round}
.map button::before{content:'';position:absolute;left:0;right:0;top:0;height:9px;background:currentColor;transform:scaleY(0);transform-origin:50% 0;transition:transform .35s cubic-bezier(.3,1.6,.5,1)}.map button:hover::before{transform:scaleY(.45)}.map button[aria-current]::before{transform:none}.map button[aria-current] .sw{transform:translateY(2px) scale(1.1)}

.narrow .bar{padding-right:128px}.narrow .bar span,.narrow .bar button{display:none}.narrow .bar b{font-size:19px}
.narrow .hello{flex-direction:column;align-items:flex-start;justify-content:center;padding:14px 20px;gap:14px}.narrow .hello h1{font-size:clamp(33px,9.4vw,58px)}.narrow .hello p{font-size:clamp(17px,2.4vw,21px);line-height:1.36;margin-top:8px}.narrow .hello .act{min-height:50px;font-size:19px;padding:0 21px}
.narrow .cap{justify-content:flex-start;padding:16px 20px 80px}.narrow .cap .is{font-size:16.5px;margin-bottom:9px;gap:9px}.narrow .cap .is i{width:28px;height:28px;font-size:18px}
.narrow .cap h2{font-size:clamp(29px,8vw,46px)}.narrow .cap p{font-size:clamp(17px,2.3vw,20px);line-height:1.36;margin-top:8px}.narrow .cap .tools{font-size:16px;margin-top:7px}.narrow .acts{margin-top:12px;gap:8px}.narrow .cap .act{font-size:17px;min-height:46px;padding:0 15px}.narrow .cap .mail{font-size:clamp(16px,4.8vw,24px)}
@media(max-height:480px){.cap .mail,.narrow .cap .mail{font-size:18px!important}}@media(max-height:380px){.cap .is{display:none!important}}.tight .cap{padding-top:12px}.tight .cap .is{margin-bottom:6px}.tight .cap h2{font-size:27px}.tight .cap p{font-size:16px;line-height:1.32;margin-top:6px}.tight .acts{margin-top:9px}.tight .cap .act{min-height:44px;font-size:16px}
.narrow .map button{padding:0}.narrow .map .t{display:none}.narrow .map button{flex-direction:column;gap:3px}.narrow .map .sw{display:contents}.narrow .map .sw>*{position:static;transform:none!important}.narrow .map .lt{height:25px}.narrow .map .ic{width:17px;height:17px}.short .map .ic{display:none}.narrow .map button::before{height:7px}
.short .cap{padding:10px 18px 46px}.short .cap h2{font-size:25px}.short .cap p{font-size:16px;line-height:1.28;margin-top:5px}.short .cap .tools{display:none}.short .cap .is,.short .cap .opt{display:none}.short .acts{margin-top:8px}.short .cap .act{min-height:44px;font-size:16px}
@media(min-width:1000px) and (max-height:720px){.cap{padding-block:12px 78px}.cap .is{margin-bottom:10px;font-size:18px}.cap .is i{width:32px;height:32px;font-size:20px}.cap h2{font-size:34px}.cap p{margin-top:8px;font-size:17px;line-height:1.35}.cap .tools{margin-top:8px}.acts,.meter,.meter+.acts{margin-top:12px}.cap .act{min-height:44px;font-size:18px}.meter b{padding:7px 12px;font-size:20px}.meter span{padding:5px 13px;font-size:17px}}.tight .meter{margin-top:7px}.tight .meter b{font-size:17px;padding:5px 9px}.tight .meter span{font-size:16px;padding:3px 9px}.tight .meter+.acts{margin-top:7px}.short [data-do=drive]{display:none}.short .hello h1{font-size:29px}.short .hello p{font-size:16px;margin-top:5px}
`;

export function mount({ root, scroller, data, resume }) {
  const { me, invoice, xray, belt, jobs, school, awards } = data;
  const act = (label, d, cls = '') => `<button type="button" class="act ${cls}" data-do="${d}">${label}</button>`, link = (label, u) => `<a class="act" href="${u}" target="_blank" rel="noopener">${label}</a>`;
  const C = (i, is, h, body) => `<section class="cap${DARK[i] ? ' dark' : ''}" data-k="${i + 1}" aria-label="${LABEL[i]}"><p class="is" style="margin-top:0;--c:${BANDS[i]}"><i aria-hidden="true">${WORD[i]}</i>${icon(ICONS[i])}${is}</p><h2>${h}</h2>${body}</section>`;
  const caps = [
    C(0, 'S is a sorting belt', belt.title, `<p>${belt.where}. ${belt.what}</p><p class="opt">One of these boxes is damaged. Can you see it before my model does?</p><div class="acts">${act('Show me the box', 'show')}${link('Code', belt.code)}</div>`),
    C(1, 'H is a pair of lungs', xray.title, `<p>${xray.where}. ${xray.what}</p><p class="tools">${xray.tools.slice(1).join(', ')}</p><div class="acts">${act('Scan again', 'scan')}${link('Code', xray.code)}</div>`),
    C(2, 'I is an invoice', invoice.title, `<p>${invoice.where}. ${invoice.what}</p><p><b>My part.</b> The LangGraph workflow, and the dashboard where a person checks every flag.</p>`),
    C(3, 'V is two reels of film', 'What my models can see', '<p>Computer vision with TensorFlow, Keras and OpenCV. I’ve worked with DenseNet121, ResNet34 and EfficientNetV2M, and use Pandas to get the data ready.</p>'),
    C(4, 'A is a handover', 'Agents that work together', '<p>One agent finishes its part and passes the work on. I build these with LangGraph and LangChain.</p><p class="tools">MCP, A2A, RAG with Qdrant, AWS Bedrock, FastAPI, PostgreSQL, Redis, Docker</p>'),
    C(5, 'N is the road to Noida', `${jobs.now.title}, ${jobs.now.org}`, `<p><b>${jobs.trainee.city}</b>, ${jobs.trainee.when}. Trainee at Infosys Mysore DC, in the Agentic AI stream.</p><p><b>${jobs.now.city}</b>, since Dec 2026. Permanent role at Infosys Noida DC.</p><div class="meter" role="status"><b>Day 1</b><span>Joined as a trainee</span></div><div class="acts">${act('Drive to Noida', 'drive')}</div>`),
    C(6, 'S is a shelf of books', school.title, `<p>${school.org}, 2022 to 2026. ${school.note}</p><p>Also the ${awards[1].title} programme on Forage, in 2025.</p>`),
    C(7, 'H is a medal ribbon', awards[0].title, `<p>${awards[0].note}</p><div class="acts">${act('Spin the medal', 'spin')}</div>`),
    C(8, 'U is for you', 'Your turn.', `<p class="opt">Working on an AI agent or a computer vision problem? I’d like to hear about it.</p><p><a class="mail" href="mailto:${me.email}">${me.email}</a></p><div class="acts">${act('Copy address', 'copy')}${act('Résumé', 'cv')}${link('LinkedIn', me.linkedin)}${link('GitHub', me.github)}</div>`),
  ].join('');
  const chev = d => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;
  scroller.innerHTML = `<div class="stage"><canvas aria-hidden="true"></canvas>
    <header class="bar"><div><b>${me.name}</b><span>${me.role}, ${me.at}</span></div><button type="button" data-do="cv">Résumé</button></header>
    <section class="hello" aria-label="Start"><div><h1>Walk through my name.</h1><p>Each letter is built from something I’ve done. Press one, or start with S and scroll.</p></div><button type="button" class="act" data-go="1">Start walking</button></section>
    <div class="panel">${caps}</div>
    <div class="step"><button type="button" class="pv" data-do="prev">${chev('M14 5L7 12L14 19M7 12H20')}<span></span></button><button type="button" class="nx" data-do="next"><span></span>${chev('M10 5L17 12L10 19M17 12H4')}</button></div>
    <nav class="map" aria-label="Letters">${STROKES.map((p, i) => `<button type="button" data-go="${i + 1}" aria-label="${WORD[i]}, ${LABEL[i]}" style="--c:${BANDS[i]};--i:${DARK[i] ? WHT : INK}"><span class="sw"><svg class="lt" viewBox="0 0 1440 4500" aria-hidden="true">${p.map(d => `<path d="${d}"/>`).join('')}</svg>${icon(ICONS[i])}</span><span class="t">${LABEL[i]}</span></button>`).join('')}</nav>
    <svg class="walker" viewBox="0 0 44 62" aria-hidden="true"><g class="fl"><path class="lg o" style="stroke:#fff;stroke-width:12" d="M18 42V57"/><path class="lg o" style="stroke:#fff;stroke-width:12" d="M26 42V57"/><g class="bd"><path d="M10 44V31C10 17 34 17 34 31V44Z" fill="#fff" stroke="#fff" stroke-width="6" stroke-linejoin="round"/><circle cx="22" cy="12" r="13" fill="#fff"/></g><path class="lg" d="M18 42V57"/><path class="lg" d="M26 42V57"/><g class="bd"><path d="M10 44V31C10 17 34 17 34 31V44Z" fill="#5B4BD6"/><circle cx="22" cy="12" r="10" fill="#fff" stroke="${INK}" stroke-width="2.5"/><circle cx="25" cy="10.5" r="1.7" fill="${INK}"/><circle cx="30" cy="10.5" r="1.7" fill="${INK}"/><path d="M24.5 15q3 2.5 6 0" fill="none" stroke="${INK}" stroke-width="1.8" stroke-linecap="round"/></g></g></svg>
    <p class="sr" role="status"></p></div><div class="road"></div>`;

  const $ = s => scroller.querySelector(s), $$ = s => [...scroller.querySelectorAll(s)];
  const stage = $('.stage'), cv = $('canvas'), ctx = cv.getContext('2d', { alpha: false }), g = pen(ctx); g.c = ctx;
  const hello = $('.hello'), panel = $('.panel'), step = $('.step'), capEl = $$('.cap'), mapB = $$('.map button'), glide = makeGlide(scroller), LAST = N, ROADS = 6;
  const track = makeTrack(N + 1, i => i === 0 ? .45 : i === LAST ? .5 : i === ROADS ? 3.4 : .7, i => i === 0 ? 1.1 : 1); let W = 0, H = 0, dpr = 1, narrow = false, F = {}, cells = [], cams = [], goal = 0, pos = null, live = false, raf = 0, then = 0, idle = 0, was = -1, rise = 1, cut = 0;
  const st = { t: 0, roll: 0, scan: 1, beam: 0, tick: 0, steps: invoice.steps, mx: 720, my: 700, blink: 1, bus: 0, book: -1, pull: 0, spin: 0, spinTo: 0, rush: 0, mark: null, dom: false, far: false }, walker = $('.walker'), feet = $('.fl'), meter = $('.meter'); let step0 = -9, faced = 1, told = '';

  // ---------- where everything stands ----------
  function plan() {
    if (W && W === scroller.clientWidth && H === scroller.clientHeight) return; const wasH = H; W = scroller.clientWidth; H = scroller.clientHeight; if (!W || !H) return;
    dpr = Math.min(devicePixelRatio || 1, 2, Math.sqrt(3.2e6 / (W * H))); cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
    const short = H < 480; narrow = W < 1000 || W / H < 1.12 || short; const side = narrow && W / H > 1.25; stage.classList.toggle('narrow', narrow); stage.classList.toggle('short', short);
    const map = narrow ? (short ? 50 : 64) : 74, area = H - BAR - map; stage.style.setProperty('--map', map + 'px'); panel.style.cssText = hello.style.cssText = step.style.cssText = '';
    if (!narrow || side) { stage.classList.remove('tight');   // picture on the left, words on the right
      const w = Math.round(W * (side ? .52 : .56)); F = { x: 0, y: BAR, w, h: area }; panel.style.cssText = `left:${w}px;right:0;top:${BAR}px;height:${area}px`; step.style.cssText = `left:${w + (side ? 12 : clamp(W * .036, 26, 64) - 6)}px;right:${side ? 14 : clamp(W * .04, 26, 72) - 6}px;bottom:${map + (side ? 2 : 46)}px`;
      if (side) hello.style.cssText = `left:${w}px;top:${BAR}px;height:${area}px`;
    } else {                 // picture on top, words underneath
      const tall = () => { let n = 0; for (const c of capEl) { c.style.cssText = 'position:relative;inset:auto'; n = Math.max(n, c.offsetHeight); c.style.cssText = ''; } return n; }; stage.classList.remove('tight'); panel.style.cssText = 'left:0;right:0;top:0;height:0'; let need = tall(); if (need > area * .62) { stage.classList.add('tight'); need = tall(); }
      const ph = Math.round(clamp(need, area * .4, area * .72)); F = { x: 0, y: BAR, w: W, h: area - ph }; panel.style.cssText = `left:0;right:0;top:${BAR + F.h}px;height:${ph}px;overflow-y:${need > ph + 2 ? 'auto' : 'hidden'}`; step.style.cssText = `left:14px;right:14px;bottom:${map + 30}px`;
      hello.style.cssText = `top:auto;bottom:${map}px;height:${Math.round(hello.offsetHeight + 12)}px`;
    }
    const top = !narrow ? BAR + hello.offsetHeight : BAR, O = side ? F : { x: 0, y: top, w: W, h: H - map - top - (narrow ? hello.offsetHeight : 0) }, cols = O.w / O.h > .95 ? 9 : 3, rows = 9 / cols;
    cells = LETTERS.map((_, i) => { const x0 = Math.round(O.x + (i % cols) * O.w / cols), x1 = Math.round(O.x + (i % cols + 1) * O.w / cols), y0 = Math.round(O.y + (i / cols | 0) * O.h / rows), y1 = Math.round(O.y + ((i / cols | 0) + 1) * O.h / rows), r = { x: x0, y: y0, w: x1 - x0, h: y1 - y0 }, k = cols === 9 ? r.w / B : Math.min(r.w / 1500, r.h / 4900); return { r, k, x: 720, y: r.h / k > 4700 ? 2250 : (r.h / k) / 2 - 110, ox: r.x + r.w / 2, oy: r.y + r.h / 2 }; });
    cams = VIEW.map(([x, y, w, h]) => ({ x: x + w / 2, y: y + h / 2, k: Math.min(F.w / w, F.h / h), ox: F.x + F.w / 2, oy: F.y + F.h / 2 }));
    $('.road').style.height = track.total * H + 'px'; if (wasH && pos !== null) { scroller.scrollTop = pos * H; goal = pos; } was = -1;
  }

  // the camera rides above the bus: close at the start, further out on the way, close again at the end
  const drive = h => { const u = .035 + .95 * (h * .6 + h * h * (3 - 2 * h) * .4), [x, y] = busAt(u), out = Math.min(1, Math.sin(Math.PI * h) * 1.5), A = cams[5], k0 = Math.min(F.w / 1240, F.h / 900), k1 = Math.min(F.w / 2350, F.h / 1450) * (F.w < 700 ? 1.45 : 1), end = smooth((h - .8) / .2), start = 1 - smooth(h / .16), k = Math.exp(lerp(Math.log(k1), Math.log(h > .5 ? A.k : k0), Math.max(end, start))); return { u, cam: { k, ox: A.ox, oy: A.oy, x: lerp(lerp(lerp(x, 720, .55), 470, start), A.x, end), y: lerp(lerp(y - 60, 3960, start), A.y, end) } }; };
  // ---------- drawing ----------
  function letter(i, r, c, dy = 0) {   // one letter, seen by one camera, inside one rectangle
    if (r.w <= 0 || r.h <= 0) return; ctx.save(); ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.beginPath(); ctx.rect(r.x, r.y, r.w, r.h); ctx.clip(); g.r(r.x, r.y, r.w, r.h, BANDS[i]);
    const s = c.k; ctx.setTransform(dpr * s, 0, 0, dpr * s, dpr * (c.ox - c.x * s), dpr * (c.oy - c.y * s + dy)); const mx = st.mx, my = st.my; if (st.px !== undefined) { st.mx = (st.px - c.ox) / s + c.x; st.my = (st.py - c.oy) / s + c.y; } LETTERS[i](g, st); st.mx = mx; st.my = my; ctx.restore();
  }
  const mixCam = (a, b, e) => ({ x: lerp(a.x, b.x, e), y: lerp(a.y, b.y, e), k: Math.exp(lerp(Math.log(a.k), Math.log(b.k), e)), ox: lerp(a.ox, b.ox, e), oy: lerp(a.oy, b.oy, e) });
  function draw(dt) {
    const r = track.read(pos), hop = calm(), t = hop ? 0 : r.t, i = hop && r.t > .5 ? r.i + 1 : r.i, at = t > .5 ? i + 1 : i, e = smooth(t);
    st.t += dt; { const v = st.rush * (1 - Math.exp(-dt * 3.2)); st.rush = st.rush < 2 ? 0 : st.rush - v; st.roll += dt * 55 + v; } st.spin += (st.spinTo - st.spin) * Math.min(1, dt * 2.4); st.pull += ((st.book >= 0 ? 1 : 0) - st.pull) * Math.min(1, dt * 14);
    const bl = st.t % 4.2; st.blink = bl < .16 ? Math.max(.06, Math.abs(bl - .08) / .08) : 1;
    if (st.beam > 0) { st.beam = Math.min(1, st.beam + dt * .75); st.scan = clamp((st.beam - .15) * 1.4); if (st.beam >= 1) st.beam = 0; }
    st.tick = at === 3 ? Math.min(9, st.tick + dt * 4) : i < 2 ? 0 : hop ? 9 : st.tick; if (hop) st.tick = 9; const hold = i === ROADS && !t ? r.hold : i < ROADS ? 0 : 1, way = drive(hop ? 1 : hold); st.bus = way.u; st.far = at > 0; if (at === 0) { st.bus = .5; st.tick = 9; } trip(hop ? 1 : hold); stroll(i + t, dt);
    const camOf = n => n === 5 ? way.cam : cams[n];
    if (rise < 1) rise = Math.min(1, rise + dt / 1.1);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0); if (t || rise < 1) g.r(0, 0, W, H, INK); st.see = null;
    if (i === 0) {   // the whole name, then S opens out of it
      for (let n = 0; n < N; n++) if (n || !t) { const q = clamp(rise * 1.9 - n * .1), up = (1 - (1 - (1 - q) ** 4)) * cells[n].r.h; letter(n, cells[n].r, cells[n], up); }
      if (t) { const c = cells[0].r, rr = { x: lerp(c.x, F.x, e), y: lerp(c.y, F.y, e) }; rr.w = lerp(c.x + c.w, F.x + F.w, e) - rr.x; rr.h = lerp(c.y + c.h, F.y + F.h, e) - rr.y; letter(0, rr, mixCam(cells[0], cams[0], e)); }
    } else {
      const a = i - 1, bg = BANDS[Math.max(0, at - 1)]; F.w < W ? g.r(F.w, 0, W - F.w, H, bg) : g.r(0, F.y + F.h, W, H, bg); if (!t) { letter(a, F, camOf(a)); st.see = [a, camOf(a)]; }
      else {   // one smooth step sideways, from this letter to the next
        const A = camOf(a), Z = camOf(a + 1), w = F.w * (1 - e), dip = 1 - .1 * Math.sin(Math.PI * e), za = { ...A, k: A.k * dip, ox: A.ox - F.w * e * .72 }, zb = { ...Z, k: Z.k * dip, ox: Z.ox + F.w * (1 - e) * .72 };
        letter(a, { ...F, w: Math.ceil(w) }, za); letter(a + 1, { x: F.x + w, y: F.y, w: F.w - w, h: F.h }, zb);
      }
    }
    // the words
    const p0 = i === 0 ? e : 1, wide = !narrow; hello.style.visibility = p0 > .98 ? 'hidden' : 'visible'; hello.inert = p0 > .5;
    if (wide) { hello.style.transform = `translateY(${-101 * clamp(p0 * 1.25)}%)`; panel.style.transform = `translateX(${101 * (1 - clamp(p0 * 1.5 - .5))}%)`; } else { hello.style.transform = `translateY(${120 * clamp(p0 * 1.6)}%)`; panel.style.transform = `translateY(${101 * (1 - clamp(p0 * 1.6 - .6))}%)`; }
    if (was !== at) {
      was = at; const b = Math.max(0, at - 1); panel.style.background = BANDS[b]; panel.scrollTop = 0; capEl.forEach((c, n) => { c.classList.toggle('on', n === at - 1); c.inert = n !== at - 1; }); step.classList.toggle('on', at > 0); step.classList.toggle('dark', !!DARK[b]); step.inert = !at;
      mapB.forEach((m, n) => n === at - 1 ? m.setAttribute('aria-current', 'true') : m.removeAttribute('aria-current')); $('.pv span').textContent = at > 1 ? LABEL[at - 2] : 'My name'; $('.nx span').textContent = at < LAST ? LABEL[at] || '' : 'Walk it again';
    }
  }
  // the little one on the strip walks to the letter you're at
  function stroll(p, dt) { const cw = W / N, x = p < 1 ? lerp(-60, cw * .5, clamp(p * 1.3 - .3)) : cw * (Math.min(N, p) - .5), d = x - step0; if (step0 === -9) step0 = x; if (Math.abs(d) > .15) { faced = d > 0 ? 1 : -1; feet.setAttribute('transform', faced < 0 ? 'translate(44 0) scale(-1 1)' : ''); } walker.classList.toggle('go', Math.abs(d) > .25 && dt > 0); step0 = x; walker.style.transform = `translateX(${(x - (narrow ? 12.5 : 18)).toFixed(1)}px)`; }
  function trip(h) { const u = clamp((h - .03) / .88), home = h > .93, d = home ? 'Day 1' : `Day ${clamp(Math.ceil(u * DAYS), 1, DAYS)}`, w = home ? 'Permanent, in Noida' : u > .8 ? 'Training complete' : u > .52 ? 'Capstone: AI Invoice Auditor' : u > .24 ? 'Agentic AI stream' : 'Joined as a trainee'; if (d + w === told) return; told = d + w; meter.firstChild.textContent = d; if (meter.lastChild.textContent !== w) meter.lastChild.textContent = w; meter.classList.toggle('home', home); }
  const spot = n => n === ROADS ? track.at[n].in + .01 : track.mid(n);   // the drive is entered at its beginning
  function frame(now) {
    if (!live) return; raf = requestAnimationFrame(frame); const dt = Math.min(.05, (now - then) / 1000 || .016);
    goal = scroller.scrollTop / H; const d = goal - pos, still = Math.abs(d) < .0004 && rise === 1;
    if (still && calm() && idle > 3) { then = now; return; } if (still && idle > 20 && now - then < 30) return;      // ease off to half rate when nobody is moving
    then = now; idle = still ? idle + 1 : 0; pos = still || calm() ? goal : pos + d * (1 - Math.exp(-dt * 9)); draw(calm() ? 0 : dt);
  }
  // next door: walk there. Further away: blink and be there, rather than race past everything in between.
  const goto = n => {
    n = clamp(n, 0, LAST); idle = 0; const here = track.read(goal), from = here.t > .5 ? here.i + 1 : here.i; if (Math.abs(n - from) < 2 || calm()) return glide.to(spot(n) * H, n === ROADS - 1 && from === ROADS && here.hold > .3 ? 1700 : 1250); clearTimeout(cut);
    const veil = [cv, panel, step, hello]; veil.forEach(e => e.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 170, fill: 'forwards' })); cut = setTimeout(() => { scroller.scrollTop = spot(n) * H; goal = pos = spot(n); draw(0); veil.forEach(e => { e.getAnimations().forEach(a => a.effect.getKeyframes()[0].opacity === '1' && a.cancel()); e.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 320 }); }); }, 180);
  };

  // ---------- things you can touch ----------
  const local = e => { const b = cv.getBoundingClientRect(); return [e.clientX - b.left, e.clientY - b.top]; };
  const boxHit = (x, y) => { for (let i = BOXES - 1; i >= 0; i--) { const b = boxAt(i, st.roll); if (Math.hypot(b.x - x, b.y - y) < 150) return i; } return -1; };
  const hit = (X, Y) => {
    if (!was) { const i = cells.findIndex(({ r }) => X >= r.x && X < r.x + r.w && Y >= r.y && Y < r.y + r.h); return i < 0 ? null : ['cell', i]; } if (!st.see) return null; const [i, c] = st.see, x = (X - c.ox) / c.k + c.x, y = (Y - c.oy) / c.k + c.y;
    if (i === 0) { const b = boxHit(x, y); if (b >= 0) return ['box', b]; }
    if (i === 6) for (let n = shelf.length - 1; n >= 0; n--) { const k = shelf[n], co = Math.cos(k.a), q = Math.sin(k.a), dx = x - k.x, dy = y - k.y; if (Math.abs(dx * co + dy * q) < 35 && Math.abs(dy * co - dx * q) < k.h / 2) return ['book', n]; }
    if (i === 7 && Math.hypot(x - 720, y - 2255) < 400) return ['medal']; return null;
  };
  const say = s => { $('.sr').textContent = s; };
  cv.addEventListener('pointermove', e => { const h = hit(...local(e)); st.book = h?.[0] === 'book' ? h[1] : -1; cv.style.cursor = h ? 'pointer' : ''; });
  stage.addEventListener('pointermove', e => { [st.px, st.py] = local(e); }, { passive: true }); cv.addEventListener('pointerleave', () => { st.book = -1; });
  cv.addEventListener('click', e => { const h = hit(...local(e)); if (!h) return; if (h[0] === 'cell') goto(h[1] + 1); if (h[0] === 'box') { st.mark = { i: h[1] }; say(h[1] === 4 ? 'Damaged corner. You found it.' : 'This one’s fine.'); } if (h[0] === 'medal') st.spinTo += Math.PI; });
  scroller.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return; if (b.dataset.go) return goto(+b.dataset.go);
    ({ show: () => { st.mark = { i: 4 }; const at = ((4 * GAP + 150 + st.roll + st.rush) % LINE.L + LINE.L) % LINE.L, d = ((REST - at) % LINE.L + LINE.L) % LINE.L; if (d > 600 && d < LINE.L - 120) { if (calm()) st.roll += d; else st.rush += d; } idle = 0; say('The damaged box is circled.'); if (calm()) draw(0); },
      drive: () => { const a = track.at[ROADS]; if (calm()) return; const here = scroller.scrollTop / H; if (here > a.out - .3) { scroller.scrollTop = a.in * H; goal = pos = a.in; } glide.to((a.out - .02) * H, 9000); }, scan: () => { st.scan = calm() ? 1 : 0; st.beam = calm() ? 0 : .01; }, spin: () => { st.spinTo += Math.PI * 2; }, copy: () => copyText(b, me.email), cv: resume, prev: () => goto(was - 1), next: () => goto(was >= LAST ? 0 : was + 1) })[b.dataset.do]?.();
  });
  root.addEventListener('keydown', e => { const d = { ArrowRight: 1, PageDown: 1, ArrowLeft: -1, PageUp: -1 }[e.key]; if (!d) return; e.preventDefault(); goto(Math.max(0, was) + d); });
  const ro = new ResizeObserver(() => { if (live) { plan(); idle = 0; draw(0); } });
  return {
    start() { live = true; plan(); if (pos === null) goal = pos = scroller.scrollTop / H; idle = 0; then = performance.now(); draw(0); ro.observe(scroller); cancelAnimationFrame(raf); raf = requestAnimationFrame(frame); },
    stop() { live = false; cancelAnimationFrame(raf); glide.stop(); ro.disconnect(); },
    enter() { if (!calm() && pos < .2) { rise = 0; idle = 0; } },
    track, goto: i => { scroller.scrollTop = spot(i) * H; }, stops: () => track.at.map((_, i) => track.mid(i)),
  };
}
