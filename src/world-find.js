// World 1: Spot the mistake. Two inks, pink and green. Where they agree they print dark; where they don't, you see it.
import { clamp, calm, makeGlide, copyText } from './util.js';
import { icon } from './icons.js';
const P = '#FF9CC2', G = '#00B069', D = '#022F26', W = '#FFFFFF', SH = '#F47FAC', GD = '#007A4A', O = '#006C50', MINT = '#BFE9D5';

// ---------- the three objects, drawn in a 200 x 200 box ----------
const L = [24, 70], A = [78, 37], B = [78, -37], H = 80;
const pt = (s, t, h = 0) => [L[0] + s * A[0] + t * B[0], L[1] + s * A[1] + t * B[1] + h * H];
const poly = (ps, f) => `<path d="M${ps.map(p => p.map(n => n.toFixed(1)).join(' ')).join('L')}Z" fill="${f}"/>`;
function parcel(bad, shadow = SH) {
  let s = shadow ? poly([pt(1, 0, 1), pt(1, 1, 1), [200, 156], [124, 197]], shadow) : '';
  if (!bad) s += poly([pt(0, 0), pt(0, 1), pt(1, 1), pt(1, 0)], W) + poly([pt(0, 0), pt(1, 0), pt(1, 0, 1), pt(0, 0, 1)], G) + poly([pt(1, 0), pt(1, 1), pt(1, 1, 1), pt(1, 0, 1)], D);
  else {
    const c1 = pt(.7, 0), c2 = [88, 120], c3 = [104, 132], c4 = [112, 121], c5 = pt(1, .36), n = [101, 103];
    s += poly([pt(0, 0), pt(0, 1), pt(1, 1), c5, [113, 107], n, [90, 101], c1], W) + poly([pt(0, 0), c1, [84, 112], c2, [94, 136], c3, pt(1, 0, 1), pt(0, 0, 1)], G)
      + poly([c5, pt(1, 1), pt(1, 1, 1), pt(1, 0, 1), c3, [108, 128], c4, [121, 113]], D) + poly([c1, [90, 101], n, [96, 118], c2, [84, 112]], GD)
      + poly([n, [113, 107], c5, [121, 113], c4, [105, 116]], '#0A5442') + poly([n, [105, 116], c4, [108, 128], c3, [94, 136], c2, [96, 118]], D)
      + `<path d="M84 112L74 118M94 136L88 146M121 113L133 118" stroke="${D}" stroke-width="2.4" stroke-linecap="round" fill="none"/>`;
  }
  s += poly([pt(0, .41), pt(0, .59), pt(1, .59), pt(1, .41)], P) + poly([pt(1, .41), pt(1, .59), pt(1, .59, .3), pt(1, .41, .3)], GD) + poly([pt(.14, 0, .44), pt(.6, 0, .44), pt(.6, 0, .82), pt(.14, 0, .82)], W);
  for (const [h, e] of [[.54, .52], [.63, .44], [.72, .34]]) { const a = pt(.21, 0, h), b = pt(e, 0, h); s += `<path d="M${a}L${b}" stroke="${D}" stroke-width="3"/>`; }
  return s;
}
function sheet(bad, shadow = SH) {
  let s = shadow ? `<path d="M54 22H168V190H54Z" fill="${shadow}"/>` : '', z = 'M42 12H132L156 36V180';
  for (let i = 0; i < 12; i++) z += `L${156 - 9.5 * (i + .5)} 173L${156 - 9.5 * (i + 1)} 180`;
  s += `<path d="${z}Z" fill="${W}"/><path d="M132 12V36H156Z" fill="${G}"/><path d="M54 26H96V38H54Z" fill="${D}"/><path d="M54 46H82M54 158H92" stroke="${G}" stroke-width="4"/><path d="M54 66H88M120 66H144M54 82H80M120 82H144M54 98H92M120 98H144" stroke="${D}" stroke-width="5"/><path d="M54 113H144" stroke="${D}" stroke-width="2"/>`;
  return s + `<text x="144" y="144" text-anchor="end" style="font:800 27px 'Anek Latin';font-stretch:90%;letter-spacing:-.4px" fill="${D}">₹12,${bad ? 5 : 0}00</text>`;
}
const LUNGS = 'M88 58C76 50 62 66 55 92C49 114 47 136 52 146C56 152 70 146 84 141C91 138 92 130 92 118V74C92 66 91 61 88 58ZM112 58C124 50 138 66 145 92C151 114 153 136 148 146C144 152 130 146 118 143C112 140 114 128 109 118C107 110 108 98 108 86V74C108 66 109 61 112 58Z';
const CLOUD = 'M120 104C128 98 140 102 144 110C152 114 154 126 150 134C150 146 138 150 130 146C120 148 112 140 114 130C108 122 112 108 120 104Z';
function ribs(n, w = 2.6) {
  let s = `<path d="M97 50C84 44 68 42 50 50M103 50C116 44 132 42 150 50" stroke-width="5"/>`;
  for (let i = 0; i < n; i++) {
    const y = 62 + i * 84 / n, k = 30 + Math.min(i, 3) * 5.5;
    s += `<path d="M95 ${y}C${95 - k * .5} ${y - 9} ${95 - k} ${y - 2} ${92 - k} ${y + 15}M105 ${y}C${105 + k * .5} ${y - 9} ${105 + k} ${y - 2} ${108 + k} ${y + 15}" stroke-width="${w}"/>`;
  }
  return `<g fill="none" stroke="${MINT}" stroke-linecap="round">${s}<path d="M100 40V162" stroke-width="7" stroke-linecap="butt" stroke-dasharray="7 3.4"/></g>`;
}
let uid = 0;
function film(bad, shadow = SH) {
  const id = 'c' + uid++;
  return (shadow ? `<rect x="38" y="22" width="140" height="168" rx="9" fill="${shadow}"/>` : '') + `<rect x="26" y="12" width="140" height="168" rx="9" fill="${D}"/><g transform="translate(-4 -2)"><path d="${LUNGS}" fill="${G}"/>`
    + (bad ? `<clipPath id="${id}"><path d="${LUNGS}"/></clipPath><path clip-path="url(#${id})" d="${CLOUD}" fill="${W}"/>` : '') + ribs(6) + '</g>';
}
const svg = (inner, cls = '') => `<svg class="${cls}" viewBox="0 0 200 200" aria-hidden="true">${inner}</svg>`;
const DRAW = { p: parcel, s: sheet, f: film };
const CASES = {
  s: { id: 'invoice', tag: '₹500 over the agreed price', open: 'Open AI Invoice Auditor', wrong: 'Invoice for ₹12,500', right: 'Invoice for ₹12,000', ground: W },
  f: { id: 'xray', tag: 'A cloudy patch on one lung', open: 'Open Pneumonia Detection', wrong: 'Chest X-ray with a pale patch', right: 'Chest X-ray', ground: D },
  p: { id: 'belt', tag: 'A crushed corner', open: 'Open Conveyor Belt Inspection', wrong: 'Parcel with a crushed corner', right: 'Parcel', ground: P },
};
const logo = `<svg viewBox="0 0 54 34" aria-hidden="true"><circle class="la" cx="17" cy="17" r="17"/><circle cx="37" cy="17" r="17" fill="${G}"/><path d="M27 3.3A17 17 0 0 1 27 30.7A17 17 0 0 1 27 3.3Z" fill="${D}"/></svg>`;

// ---------- one desk, twice: training in Mysuru, then the permanent role in Noida ----------
const INKED = ['invoice', 'xray', 'parcel', 'route', 'skills', 'letter', 'cv'];
const ink2 = n => `<span class="ink" aria-hidden="true">${icon(n, 'ic i1')}${icon(n, 'ic i2')}</span>`;
const CHANGED = [
  { x: 23.5, y: 35, r: 30, t: 'The view', say: 'Mysore Palace in the window became the Noida skyline.' },
  { x: 51.5, y: 26, r: 17, t: 'The date', say: '3 August became 17 December. 136 days of training in between.' },
  { x: 48.5, y: 57, r: 19, t: 'The screen', say: 'An empty file became the AI Invoice Auditor, my capstone.' },
  { x: 72.3, y: 62, r: 14, t: 'The badge', say: 'Trainee became permanent. The title stayed the same.' },
  { x: 90.5, y: 60, r: 17, t: 'The plant', say: 'It grew. So did I.' },
];
function desk(now) {
  const r = (x, y, w, h, f, q = 0) => `<rect x="${x}" y="${y}" width="${w}" height="${h}"${q ? ` rx="${q}"` : ''} fill="${f}"/>`, p = (d, f) => `<path d="${d}" fill="${f}"/>`, l = (d, c, w) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`, dome = (x, y, w, h) => p(`M${x - w} ${y}C${x - w * 1.25} ${y - h * .7} ${x - w * .3} ${y - h * .8} ${x} ${y - h * 1.25}C${x + w * .3} ${y - h * .8} ${x + w * 1.25} ${y - h * .7} ${x + w} ${y}Z`, G);
  let s = r(0, 0, 640, 312, P) + r(0, 296, 640, 64, SH) + r(0, 292, 640, 6, W);
  // the window
  s += r(42, 38, 226, 176, W, 6) + r(54, 50, 202, 152, now ? '#8FD8B9' : MINT) + `<g>`;
  if (!now) { s += `<circle cx="220" cy="82" r="17" fill="${W}"/>` + r(66, 156, 178, 46, GD) + r(138, 120, 34, 82, GD) + dome(155, 121, 17, 26) + [78, 112, 198, 232].map(x => r(x - 8, 138, 16, 64, GD) + dome(x, 139, 9, 14)).join('') + [74, 92, 110, 128, 176, 194, 212, 230].map(x => p(`M${x} 202V182a6 6 0 0 1 12 0V202Z`, MINT)).join('') + p('M148 202V166a7 7 0 0 1 14 0V202Z', MINT); }
  else { s += [[62, 112, 34, 90], [100, 84, 30, 118], [134, 128, 28, 74], [166, 66, 36, 136], [206, 104, 40, 98]].map(([x, y, w, h], i) => r(x, y, w, h, i % 2 ? D : GD) + Array.from({ length: Math.floor(h / 17) }, (_, j) => [0, 1].map(k => r(x + 6 + k * (w / 2 - 1), y + 8 + j * 17, w / 2 - 10, 8, (i * 3 + j * 2 + k) % 5 ? '#4FAF8C' : W)).join('')).join('')).join('') + r(183, 48, 3, 20, D); }
  s += '</g>' + r(152, 50, 6, 152, W) + r(54, 122, 202, 6, W) + r(34, 208, 242, 10, W);
  // the calendar
  s += r(300, 58, 62, 74, SH, 4) + r(296, 54, 62, 74, W, 4) + r(296, 54, 62, 22, D, 4) + `<text x="327" y="71" text-anchor="middle" style="font:800 15px 'Anek Latin'" fill="${W}">${now ? 'DEC' : 'AUG'}</text><text x="327" y="116" text-anchor="middle" style="font:800 36px 'Anek Latin'" fill="${now ? GD : D}">${now ? '17' : '3'}</text>`;
  // the person
  s += p('M404 262V212C404 172 426 158 463 158C500 158 522 172 522 212V262Z', now ? GD : D) + r(452, 140, 22, 26, W) + `<circle cx="463" cy="118" r="33" fill="${W}"/>` + p('M429 118C424 80 448 72 468 76C492 72 504 92 497 118C492 104 482 100 470 102C452 104 438 100 429 118Z', D) + `<circle cx="452" cy="121" r="3.6" fill="${D}"/><circle cx="475" cy="121" r="3.6" fill="${D}"/>` + l('M454 133q10 8 19 0', D, 3.4);
  s += l('M445 160L463 200L481 160', now ? P : G, 5) + r(446, 198, 34, 44, W, 4) + r(446, 198, 34, 13, now ? G : P, 4) + r(452, 217, 22, 4, D) + r(452, 226, now ? 22 : 14, 4, D) + (now ? l('M456 235l5 4l9 -9', G, 3.4) : '');
  // the desk and what's on it
  s += r(96, 254, 520, 15, W) + r(96, 269, 520, 5, SH) + r(122, 274, 13, 66, D) + r(577, 274, 13, 66, D) + r(303, 234, 16, 20, D) + r(282, 249, 58, 6, D) + r(250, 152, 122, 86, D, 6) + r(257, 159, 108, 70, now ? W : '#0B4A3C');
  s += now ? r(264, 166, 40, 7, D) + [180, 192, 204, 216].map((y, i) => r(264, y, 44, 6, i === 2 ? P : G) + r(316, y, i === 2 ? 42 : 30, 6, i === 2 ? P : '#BFE9D5')).join('') : l('M266 176h20M266 190h9', G, 5) + r(281, 187, 3, 9, W);
  s += p('M176 226h28v28h-28Z', G) + l('M204 232q14 0 14 9t-14 9', G, 6) + r(176, 232, 28, 5, W) + r(214, 246, 30, 8, D, 3) + l('M412 254q24 -22 51 -12q28 -10 51 12', now ? '#1C6E51' : '#0B4A3C', 17);
  s += p('M560 226h44l-6 28h-32Z', W) + (now ? l('M582 226V150', GD, 6) + [[582, 168, -38, -34], [582, 178, 38, -38], [582, 198, -44, -14], [582, 200, 42, -12], [582, 156, -4, -44]].map(([x, y, a, b]) => p(`M${x} ${y}Q${x + a * .5 - b * .55} ${y + b * .5 + a * .55} ${x + a} ${y + b}Q${x + a * .5 + b * .55} ${y + b * .5 - a * .55} ${x} ${y}Z`, G)).join('') : l('M582 226V206', GD, 5) + p('M582 210C570 208 566 200 568 192C578 194 584 200 582 210ZM582 208C584 198 592 194 600 196C599 205 592 210 582 208Z', G));
  return `<svg viewBox="0 0 640 360" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${s}</svg>`;
}

export const css = `
.scroller{background:${W};color:${D};font:500 20px/1.42 'Anek Latin',sans-serif}
h1,h2,h3.big{font-weight:800;font-stretch:125%;letter-spacing:-.03em;line-height:.98}
a{color:${GD};text-underline-offset:3px}
:focus-visible{outline:3px solid ${D};outline-offset:3px}
.btn{display:inline-flex;align-items:center;justify-content:center;min-height:52px;padding:4px 24px 0;border:0;border-radius:99px;background:${D};color:${W};font-weight:700;font-size:18px;text-decoration:none;white-space:nowrap;transition:transform .3s cubic-bezier(.3,1.7,.5,1),background .2s}
.btn:hover{transform:translateY(-3px)}.btn:active{transform:scale(.96)}
.btn.lt{background:${W};color:${D}}
.bar{position:sticky;top:0;z-index:20;height:68px;margin-bottom:-68px;display:flex;align-items:center;gap:clamp(18px,3vw,40px);padding:0 220px 0 clamp(16px,3.3vw,48px);background:var(--bar,${P});transition:background .4s}
.bar svg{width:54px;height:34px;display:block}.la{fill:${W};transition:fill .4s}.bar.onwhite .la{fill:${P}}
.bar button{border:0;background:none;padding:12px 0 9px;font-weight:600;font-size:18px;color:inherit;position:relative}
.bar nav{display:flex;gap:clamp(4px,.8vw,14px)}.bar nav button{display:grid;justify-items:center;gap:1px;min-width:74px;height:64px;padding:8px 6px 0;font-size:16px;font-weight:700;line-height:1.1}
.ink{position:relative;display:block;width:27px;height:27px;isolation:isolate}.ink .ic{position:absolute;inset:0;width:100%;height:100%;overflow:visible;transition:transform .4s cubic-bezier(.3,1.5,.5,1)}.ink .f{fill:var(--i)}.ink .l,.ink .c{fill:none;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}.ink .l{stroke:var(--i)}.ink .c{stroke:var(--bar,${W});stroke-width:1.5}.ink .i1{--i:${W};transform:translate(-3.500px,-2px)}.ink .i2{--i:${G};transform:translate(2.500px,2px)}.onwhite .i1,.more .i1,.who .i1{--i:${P}}.onwhite .ink,.more .ink,.who .ink{--bar:${W}}.onwhite .ink .i2,.more .i2,.who .i2{mix-blend-mode:multiply}
button:hover>.ink .ic,[aria-current]>.ink .ic,[aria-pressed=true]>.ink .ic,.more div:hover>.ink .ic{transform:none}[aria-current]>.ink .i2{--i:${D}}
.bar nav button::after{content:'';position:absolute;left:6px;right:6px;bottom:0;height:5px;background:${D};transform:scaleX(0);transform-origin:left;transition:transform .35s cubic-bezier(.2,.8,.2,1)}
.bar nav button:hover::after,.bar nav button[aria-current]::after{transform:none}
.bar .score{margin-left:auto;display:flex;align-items:center;gap:6px;font-weight:700;white-space:nowrap}
.score i{width:14px;height:14px;border-radius:50%;border:2.5px solid ${D};transition:background .3s,transform .5s cubic-bezier(.3,2.4,.5,1)}
.score i.on{background:${D};transform:scale(1.15)}.score span{margin-left:6px;padding-top:3px}
.menu{display:none}.bar .menu{align-items:center;gap:10px}.menu .ink{--bar:var(--bar)}
.hero{min-height:100%;background:${P};display:flex;flex-direction:column;padding-top:84px;overflow:hidden}
.pad{padding-inline:clamp(16px,3.3vw,48px)}
h1{font-size:9.2vw;white-space:nowrap}
.intro{display:flex;justify-content:space-between;gap:24px 48px;margin-top:clamp(10px,1.4vw,20px);min-height:104px}
.intro h2{font-stretch:100%;font-weight:700;letter-spacing:-.01em;font-size:clamp(24px,2.65vw,38px);line-height:1.12}
.intro p{font-size:clamp(18px,1.55vw,22px);margin-top:6px}
.side{display:flex;flex-direction:column;align-items:flex-end;gap:12px;flex:none}
.side p{margin:0;font-weight:600}
.finds{display:flex;gap:8px;flex-wrap:wrap;justify-content:flex-end}
.finds .btn{min-height:46px;font-size:17px;padding-inline:18px}
.field{position:relative;flex:1;margin-top:clamp(20px,2.6vw,38px);min-height:330px}
.contact .field{flex:none;margin:0}
.tile{position:absolute;border:0;background:none;padding:0;width:var(--z);height:var(--z);transition:transform .35s cubic-bezier(.3,1.7,.5,1)}
.tile svg{width:100%;height:100%;display:block;overflow:visible;pointer-events:none}
.tile:hover{transform:translateY(-5px)}
.tile.no{animation:no .45s}
@keyframes no{25%{transform:translateX(-7px) rotate(-2deg)}50%{transform:translateX(6px) rotate(2deg)}75%{transform:translateX(-4px)}}
.tile::before{content:'';position:absolute;inset:-13%;border-radius:50%;background:${G};border:5px solid ${D};transform:scale(0);transition:transform .5s cubic-bezier(.3,1.5,.5,1)}
.tile.got{z-index:2}.tile.got::before{transform:none}.tile svg{position:relative}
.tile.big{z-index:5;transform:scale(1.28)!important}
.fine{position:absolute;z-index:6;transform:translate(-50%,-100%);background:${W};padding:9px 14px 5px;border-radius:12px;font-weight:700;font-size:17px;line-height:1.2;white-space:nowrap;pointer-events:none}
.card{position:absolute;z-index:7;width:min(330px,calc(100% - 32px));background:${W};border:5px solid ${D};border-radius:20px;padding:15px 20px 14px;animation:pop .45s cubic-bezier(.3,1.5,.5,1)}
@keyframes pop{from{transform:scale(.6)}}
.card p{font-weight:700;font-size:21px;line-height:1.2}
.card button{border:0;background:none;padding:8px 0 4px;color:${GD};font-weight:700;font-size:18px;text-decoration:underline;text-underline-offset:3px;text-align:left}
.wipe{position:absolute;z-index:25;width:20px;height:20px;margin:-10px;border-radius:50%;pointer-events:none}
.where{font-weight:600;font-size:20px}
.invoice{overflow:clip;display:grid;grid-template-columns:minmax(0,43fr) minmax(0,57fr);min-height:100%;background:${W}}
.invoice .l{padding-block:clamp(96px,8vw,120px) 56px;padding-right:clamp(20px,4vw,60px);display:flex;flex-direction:column;justify-content:space-between;gap:36px}
.invoice h2{font-size:clamp(44px,6.1vw,88px);margin-top:10px}
.invoice .what{font-size:clamp(20px,1.7vw,24px);line-height:1.4;margin-top:24px}
.invoice .part{margin-top:16px}
.steps{display:flex;flex-wrap:wrap;gap:6px}.steps li{padding:9px 10px 5px;border:2.5px solid ${D};border-radius:99px;font-weight:700;font-size:17px;line-height:1.1}
.tools{font-size:18px;margin-top:18px}
.invoice .r{background:${P};padding:92px clamp(16px,3.4vw,48px) 0 clamp(16px,5vw,72px)}
.paper{container-type:inline-size;background:${W};box-shadow:clamp(12px,1.7vw,24px) clamp(12px,1.7vw,24px) 0 ${SH};height:100%}
.paper>div{padding:clamp(18px,6cqi,40px) clamp(16px,6cqi,40px) clamp(24px,6cqi,44px)}
.tabs{display:flex;justify-content:space-between}.tabs b{padding:11px 16px 7px;line-height:1.1;font-weight:700}
.line{display:flex;justify-content:space-between;align-items:center;border-bottom:3px solid ${O};color:${O};padding:3.2cqi 0 1.4cqi;font-weight:600;font-size:max(19px,5.3cqi);line-height:1.1}
.line.hot{display:block;padding-bottom:0}.line.hot .over{display:grid;justify-content:end;font-size:26.2cqi;line-height:1.04;letter-spacing:-.035em;margin-top:-1.6cqi}
.line:last-of-type{border:0;padding-top:3.4cqi}
.over{display:inline-grid;isolation:isolate;font-weight:800;font-stretch:112%;font-size:6.8cqi;line-height:1;letter-spacing:-.02em;font-variant-numeric:tabular-nums}
.total .over{font-size:11cqi}
.over span{grid-area:1/1;mix-blend-mode:multiply;transition:color .35s,opacity .35s}
.over .a{color:${P};transform:translateX(calc(var(--off,0)*-1px))}.over .b{color:${G};transform:translateX(calc(var(--off,0)*1px))}
.paper.order .b,.paper.bill .a{opacity:0}.paper.order .a,.paper.bill .b{color:${O}}
.ctl{display:flex;flex-wrap:wrap;gap:16px 24px;align-items:center;margin-top:5cqi}.ctl p{flex:1 1 210px;font-weight:600;font-size:18px;line-height:1.32}
.seg{display:inline-flex;border:3px solid ${D};border-radius:99px;padding:3px}
.seg button{border:0;border-radius:99px;background:none;min-height:44px;padding:4px 18px 0;font-weight:700;font-size:17px;transition:background .25s,color .25s}
.seg button:hover{background:${P}66}.seg button[aria-pressed=true]{background:${D};color:${W}}
.note{font-size:16px;margin-top:16px}
.two{display:grid;grid-template-columns:1fr 1fr}
.two>section{min-width:0;padding:84px clamp(16px,3.3vw,48px) 48px;display:flex;flex-direction:column}
.two h2{font-size:clamp(38px,4.2vw,60px);margin-top:10px}
.two .txt p{margin-top:16px}.two .tools{font-size:17px}
.two .row{display:flex;gap:12px;flex-wrap:wrap;align-items:center;margin-top:22px}
.xray{background:${D};color:${W}}.xray .where,.xray .tools{color:${MINT}}.xray :focus-visible{outline-color:${W}}
.pic{position:relative;width:100%;max-width:600px;margin:0 auto 26px;aspect-ratio:1/1}
.lungs svg{position:absolute;inset:0;width:100%;height:100%}
.lungs .cl{clip-path:inset(0 0 calc(100% - var(--s,0)*1%) 0)}
.lungs .beam{position:absolute;left:4%;right:4%;top:calc(var(--s,0)*1%);height:4px;background:${P};border-radius:2px}
.lungs .hit{position:absolute;left:66%;top:33%;transform:translate(-50%,-100%);background:${P};color:${D};padding:9px 14px 5px;border-radius:12px;font-weight:700;font-size:18px;line-height:1.2;white-space:nowrap;opacity:0;transition:opacity .3s}
.lungs.seen .hit{opacity:1}
.scan{display:flex;align-items:center;gap:14px;font-weight:700;flex:1 1 260px}
input[type=range]{appearance:none;flex:1;min-width:110px;height:44px;background:none;margin:0;cursor:grab}
input[type=range]::-webkit-slider-runnable-track{height:6px;border-radius:3px;background:${MINT}}
input[type=range]::-moz-range-track{height:6px;border-radius:3px;background:${MINT}}
input[type=range]::-webkit-slider-thumb{appearance:none;width:32px;height:32px;margin-top:-13px;border-radius:50%;background:${P};border:0}
input[type=range]::-moz-range-thumb{width:32px;height:32px;border-radius:50%;background:${P};border:0}
.belt{background:${P};position:relative;overflow:hidden}
.belt .pic{max-width:none;margin:-84px calc(clamp(16px,3.3vw,48px)*-1) 26px;width:auto;aspect-ratio:720/560}
.belt .pic svg{position:absolute;inset:0;width:100%;height:100%}
.belt .txt{position:relative}
.exp{background:${W}}
.exp .top{display:flex;justify-content:space-between;align-items:baseline;gap:8px 30px;flex-wrap:wrap;padding-block:clamp(96px,8vw,112px) 0}
.exp h2,.skills h2{font-size:clamp(42px,5vw,72px)}
.exp .top p{font-size:clamp(20px,1.7vw,24px);font-weight:700}
.pair{display:grid;grid-template-columns:1fr 1fr;color:${W}}
.pair{gap:0 10px}.pair>div{background:${GD};padding:38px clamp(16px,3.3vw,48px) 44px;transition:background .3s}.pair>div+div{background:${D}}
.shots{display:grid;grid-template-columns:1fr 1fr;gap:10px;background:${W}}.shot{position:relative;aspect-ratio:640/360;overflow:hidden}.shot .tab{position:absolute;left:0;bottom:0;padding:9px 18px 5px clamp(16px,3.3vw,48px);background:${GD};color:${W};font-size:clamp(17px,1.4vw,20px);line-height:1.2;pointer-events:none}.shot+.shot .tab{background:${D}}.shot svg{position:absolute;inset:0;width:100%;height:100%}
.dif{position:absolute;left:calc(var(--x)*1%);top:calc(var(--y)*1%);width:calc(var(--r)*1%);aspect-ratio:1;transform:translate(-50%,-50%);border:0;background:none;padding:0;border-radius:50%;cursor:pointer}.dif::before{content:'';position:absolute;inset:0;border-radius:50%;border:6px solid ${D};box-shadow:0 0 0 4px ${W},inset 0 0 0 4px ${W};opacity:0;transform:scale(1.5);transition:transform .5s cubic-bezier(.3,1.6,.5,1),opacity .2s}.dif.got::before{opacity:1;transform:none}.dif:focus-visible{outline-offset:6px}
.exp .tally{display:flex;align-items:center;gap:14px 22px;flex-wrap:wrap;padding-block:20px;min-height:84px;font-weight:700;font-size:clamp(19px,1.6vw,23px);line-height:1.25}.tally .dots{display:flex;gap:7px}.tally .dots i{width:17px;height:17px;border-radius:50%;border:3px solid ${D};transition:background .3s,transform .5s cubic-bezier(.3,2.4,.5,1)}.tally .dots i.on{background:${G};transform:scale(1.2)}.tally p{flex:1 1 300px;margin:0}.tally .btn{min-height:46px}
.pair h3{font-size:clamp(32px,4vw,58px);line-height:1.02}
.pair h3 span{display:block}.pair h3 .org{margin-top:.22em}
.hl{width:max-content;max-width:100%;margin:.34em 0 0 -.2em;padding:.18em .2em .02em;background:linear-gradient(${P},${P}) 0 0/0% 100% no-repeat;color:${W};transition:background-size .7s cubic-bezier(.7,0,.2,1),color .3s .25s}
.hl.sm{font-size:.6em}
.in .hl{background-size:100% 100%;color:${D}}.in .hl.sm{transition-delay:.18s,.4s}
.pair p{margin-top:8px}.pair .when{font-size:24px;font-weight:600;margin-top:22px}
.more{display:grid;grid-template-columns:repeat(3,1fr);gap:34px 48px;padding-block:46px 60px}
.more h3{font-weight:800;font-stretch:108%;font-size:25px;line-height:1.16;letter-spacing:-.01em}
.more .ink{width:46px;height:46px;margin:0 0 14px 5px}.more .when{color:${GD};font-weight:600;margin-top:5px}.more p{margin-top:5px;font-size:19px}
.skills{background:${W};padding-block:84px 50px;overflow:clip}
.who{display:flex;flex-wrap:wrap;gap:8px;margin-top:20px}
.who button{display:inline-flex;align-items:center;gap:12px;min-height:50px;border:2.5px solid ${D};border-radius:99px;background:${W};padding:4px 18px 0;font-weight:700;font-size:17px;transition:background .2s,color .2s}
.who .ink{width:23px;height:23px;margin:-3px 2px 0 3px}.who button:hover{background:#FFE3EE}.who [aria-pressed=true] .i2{--i:${W};mix-blend-mode:normal}.who [aria-pressed=true] .ink{--bar:${D}}.who button[aria-pressed=true]{background:${D};color:${W}}
.venn{container-type:inline-size;position:relative;max-width:1376px;margin:18px auto 0}
.discs{position:relative;aspect-ratio:1376/800;isolation:isolate}
.discs>i{position:absolute;top:0;width:58.14%;aspect-ratio:1;border-radius:50%;mix-blend-mode:multiply}
.discs>i:first-of-type{left:0;background:${P};transform:translateX(calc(var(--gap,0)*-1%))}.discs>i:last-of-type{right:0;background:${G};transform:translateX(calc(var(--gap,0)*1%))}
.set{position:absolute}.set h3{font-weight:800;font-stretch:125%;font-size:3.5cqi;line-height:1;letter-spacing:-.02em}
.set li{font-weight:700;font-size:max(17px,2cqi);line-height:1.24;transition:opacity .3s,transform .3s}
.set ul{margin-top:1.2cqi}
.set.ag{left:10.5%;top:17%}.set.vi{right:10.5%;top:26%;text-align:right}
.set.bo{left:50%;top:50%;transform:translate(-50%,-50%);text-align:center;color:${W}}.set.bo li{font-stretch:125%;font-weight:800;font-size:2.55cqi}.set.bo p{color:${MINT};font-weight:600;font-size:max(16px,1.5cqi)}
.pick .set li{opacity:.24}.pick .set li.on{opacity:1}
.also{text-align:center;font-weight:600;margin-top:22px}
.contact{background:${P};padding-bottom:clamp(40px,5vw,70px);overflow:hidden}
.contact .foot{display:flex;justify-content:space-between;align-items:flex-end;gap:34px 60px;flex-wrap:wrap;margin-top:clamp(24px,4vw,56px)}
.contact h2{font-size:clamp(52px,8.6vw,132px);white-space:nowrap}
.contact .foot>div{flex:1 1 440px;min-width:0}.contact .foot p{font-size:clamp(20px,1.7vw,24px);max-width:660px;margin-top:14px}
.contact .r{text-align:right}.mail{font-weight:700;font-size:clamp(19px,2.3vw,33px);color:${D};overflow-wrap:anywhere}
.contact .row{display:flex;gap:10px;flex-wrap:wrap;justify-content:flex-end;margin-top:20px}
@media(max-width:1099px){
  .bar nav{display:none}.bar .menu{display:flex}.bar{padding-right:214px;gap:18px}
  .bar.show nav{display:grid;grid-template-columns:repeat(2,1fr);gap:0;position:absolute;left:0;right:0;top:68px;background:${W};border-top:5px solid ${D};border-bottom:5px solid ${D};animation:drop .36s cubic-bezier(.2,.9,.3,1)}@keyframes drop{from{clip-path:inset(0 0 100% 0)}to{clip-path:inset(0)}}
  .bar.show nav button{display:flex;align-items:center;justify-content:flex-start;gap:16px;height:auto;min-height:68px;padding:6px 18px 2px;font-size:19px;border-bottom:2.500px solid ${MINT}}.bar.show nav button:nth-child(odd){border-right:2.500px solid ${MINT}}.bar.show nav .ink{width:34px;height:34px;flex:none;--bar:${W}}.bar.show nav .i1{--i:${P}}.bar.show nav .i2{mix-blend-mode:multiply}.bar.show nav button::after{display:none}.bar.show nav [aria-current]{background:${P}}.bar.show nav [aria-current] .c{stroke:${P}}
  .invoice{grid-template-columns:1fr}.invoice .l{padding-bottom:40px;padding-right:clamp(16px,3.3vw,48px)}.invoice .r{padding:36px clamp(16px,5vw,60px) 60px}
  .two,.pair{grid-template-columns:1fr}.pair>div+div{border-top:0}.more{grid-template-columns:1fr 1fr}
}
@media(max-width:899px){.bar{padding-right:142px}}
@media(max-width:699px){
  .scroller{font-size:19px}
  h1{white-space:normal;font-size:min(15.6vw,82px);line-height:.95}
  .intro{flex-direction:column}.side{align-items:stretch;flex:1 1 auto}.side>p{order:2}.finds{justify-content:flex-start}
  .bar .score span{display:none}.bar{padding-left:14px;gap:14px}.bar svg{width:44px;height:28px}
  .shots{grid-template-columns:1fr;gap:6px}.more{grid-template-columns:1fr}.pair>div{padding-block:32px}
  .contact .r{text-align:left}.contact .row{justify-content:flex-start}
  .discs{aspect-ratio:auto;height:1010px;margin-inline:-16px}
  .discs>i{width:128%;left:-14%!important;right:auto!important}
  .discs>i:first-of-type{top:0;transform:translateY(calc(var(--gap,0)*-.6%))}.discs>i:last-of-type{top:auto;bottom:0;transform:translateY(calc(var(--gap,0)*.6%))}
  .set,.set.vi{left:0;right:0;text-align:center}.set h3,.set.vi h3{font-size:32px}.set ul{display:flex;flex-wrap:wrap;justify-content:center;gap:0 16px;padding:0 38px;margin-top:8px}.set li{font-size:20px;line-height:1.42}
  .set.ag{top:74px}.set.bo{left:0;top:50%;transform:translateY(-50%)}.set.bo ul{flex-direction:column}.set.bo li{font-size:27px;line-height:1.15}.set.vi{top:auto;bottom:110px}
}
`;

export function mount({ root, scroller, data, resume }) {
  const { me, invoice, xray, belt, jobs, school, awards, skills } = data;
  const ov = (a, b) => `<span class="over"><span class="sr">${a === b ? a : `${a} agreed, ${b} billed`}</span><span class="a" aria-hidden="true">${a}</span><span class="b" aria-hidden="true">${b}</span></span>`;
  const li = a => a.map(x => `<li>${x}</li>`).join('');
  const panel = j => `<h3 class="big"><span>${j.title}</span><span class="org">${j.org}</span><span class="hl">${j.city}</span><span class="hl sm">${j.kind}</span></h3><p class="when">${j.when}</p><p>${j.note}</p>`;
  const shot = now => `<div class="shot">${desk(now)}<b class="tab">${now ? 'Noida, December' : 'Mysuru, August'}</b>${CHANGED.map((c, i) => `<button type="button" class="dif" data-dif="${i}" style="--x:${c.x};--y:${c.y};--r:${c.r}" aria-label="${c.t}, ${now ? 'Noida' : 'Mysuru'}"${now ? '' : ' tabindex="-1"'}></button>`).join('')}</div>`;
  scroller.innerHTML = `
  <header class="bar"><button type="button" data-to="home" aria-label="Back to the puzzle">${logo}</button><button type="button" class="menu" aria-expanded="false">${ink2('sheet')}<span>Menu</span></button>
    <nav aria-label="Main">${[['invoice', 'Invoices'], ['xray', 'X-rays'], ['belt', 'Parcels'], ['experience', 'Experience'], ['skills', 'Skills'], ['contact', 'Contact']].map(([k, t], i) => `<button type="button" data-to="${k}">${ink2(INKED[i])}${t}</button>`).join('')}<button type="button" data-cv>${ink2('cv')}Résumé</button></nav>
    <div class="score" role="status"><i></i><i></i><i></i><span>0 of 3 found</span></div></header>
  <section class="hero" data-sec="home"><h1 class="pad">${me.name}</h1>
    <div class="intro pad"><div><h2>I build AI that spots what’s wrong.</h2><p>Three things in this picture are wrong. Find one to open the project behind it.</p></div>
    <div class="side"><p>${me.role} at ${me.at}</p><div class="finds"><button type="button" class="btn all">Show me all three</button></div></div></div>
    <div class="field" data-field="puzzle"></div></section>
  <section class="invoice" data-sec="projects" data-id="invoice"><div class="l pad"><div><p class="where" style="color:${GD}">${invoice.where}</p><h2>${invoice.title}</h2><p class="what">The order says one price and the invoice says another. ${invoice.what}</p><p class="part">${invoice.part}</p></div>
    <div><ol class="steps">${li(invoice.steps)}</ol><p class="tools">${invoice.tools.join(', ')}</p></div></div>
    <div class="r"><div class="paper"><div><div class="tabs"><b style="background:${P}">Purchase order</b><b style="background:${G}">Invoice</b></div>
      <div class="line">Sensor ${ov('₹6,000', '₹6,000')}</div><div class="line">Lens ${ov('₹4,000', '₹4,000')}</div><div class="line hot">Mount ${ov('₹2,000', '₹2,500')}</div><div class="line total">Total ${ov('₹12,000', '₹12,500')}</div>
      <div class="ctl"><div class="seg" role="group" aria-label="Which document to show"><button type="button" data-v="order" aria-pressed="false">Order</button><button type="button" data-v="" aria-pressed="true">Both</button><button type="button" data-v="bill" aria-pressed="false">Invoice</button></div><p>Pink was agreed, green was billed. Where they match, they print dark.</p></div><p class="note">Sample documents</p></div></div></div></section>
  <div class="two"><section class="xray" data-id="xray"><div class="pic lungs"><svg viewBox="40 34 120 120" aria-hidden="true"><path d="${LUNGS}" fill="${G}"/></svg><svg class="cl" viewBox="40 34 120 120" aria-hidden="true"><clipPath id="lc"><path d="${LUNGS}"/></clipPath><path clip-path="url(#lc)" d="${CLOUD}" fill="${W}"/></svg><svg viewBox="40 34 120 120" aria-hidden="true">${ribs(9, 2.2)}</svg><span class="beam"></span><span class="hit">Here</span></div>
      <div class="txt"><p class="where">${xray.where}</p><h2>${xray.title}</h2><p>${xray.what}</p><div class="row"><label class="scan">Scan <input type="range" min="0" max="100" value="0" aria-label="Move the scan line down the X-ray"></label><a class="btn lt" href="${xray.code}" target="_blank" rel="noopener">Code on GitHub</a></div><p class="tools">${xray.tools.join(', ')}. This is a drawing, not a real scan.</p></div></section>
    <section class="belt" data-id="belt"><div class="pic"><svg viewBox="0 0 720 560" preserveAspectRatio="xMidYMid slice" aria-hidden="true"></svg></div>
      <div class="txt"><p class="where">${belt.where}</p><h2>${belt.title}</h2><p>${belt.what}</p><div class="row"><button type="button" class="btn stop">Stop the belt</button><a class="btn lt" href="${belt.code}" target="_blank" rel="noopener">Code on GitHub</a></div><p class="tools">${belt.tools.join(', ')}</p></div></section></div>
  <section class="exp" data-sec="experience"><div class="top pad"><h2>Experience</h2><p>Spot what changed in December.</p></div>
    <div class="tally pad"><span class="dots" aria-hidden="true">${CHANGED.map(() => '<i></i>').join('')}</span><p role="status" class="told">Five things are different. Press one when you see it.</p><button type="button" class="btn lt circle" style="border:2.500px solid ${D}">Circle them all</button></div><div class="shots">${shot(0)}${shot(1)}</div><div class="pair"><div>${panel(jobs.trainee)}</div><div>${panel(jobs.now)}</div></div>
    <div class="more pad"><div>${ink2('xray')}<h3>${jobs.ibm.title}, ${jobs.ibm.org}</h3><p class="when">${jobs.ibm.when}</p><p>${jobs.ibm.note} ${jobs.ibm.city}.</p></div><div>${ink2('study')}<h3>${school.title}</h3><p class="when">${school.when}</p><p>${school.org}. ${school.note}</p></div><div>${ink2('award')}${awards.map((a, i) => `<h3${i ? ' style="margin-top:20px"' : ''}>${a.title}</h3><p>${a.note}</p>`).join('')}</div></div></section>
  <section class="skills pad" data-sec="skills"><h2>Skills</h2><div class="who" role="group" aria-label="Show the skills used in one project">${[invoice, xray, belt].map((p, i) => `<button type="button" aria-pressed="false" data-p="${i}">${ink2(INKED[i])}${p.title}</button>`).join('')}</div>
    <div class="venn"><div class="discs"><i></i><i></i></div><div class="set ag"><h3>AI agents</h3><ul>${li(skills.agents)}</ul></div><div class="set bo"><ul>${li(skills.both)}</ul><p>in both</p></div><div class="set vi"><h3>Computer vision</h3><ul>${li(skills.vision)}</ul></div></div>
    <p class="also">Also ${skills.also.join(', ').replace('Data', 'data')}</p></section>
  <section class="contact" data-sec="contact"><div class="field" data-field="clear"></div><div class="foot pad"><div><h2></h2><p class="msg"></p></div>
    <div class="r"><a class="mail" href="mailto:${me.email}">${me.email}</a><div class="row"><button type="button" class="btn copy">Copy address</button><a class="btn lt" href="${me.linkedin}" target="_blank" rel="noopener">LinkedIn</a><a class="btn lt" href="${me.github}" target="_blank" rel="noopener">GitHub</a><button type="button" class="btn lt" data-cv>Résumé</button></div></div></div></section>`;

  const $ = s => scroller.querySelector(s), $$ = s => [...scroller.querySelectorAll(s)];
  const glide = makeGlide(scroller), bar = $('.bar'), found = new Set();
  const topOf = el => el.getBoundingClientRect().top - scroller.getBoundingClientRect().top + scroller.scrollTop;
  const go = id => glide.to(id === 'home' ? 0 : topOf(scroller.querySelector(`[data-sec="${id}"],[data-id="${id}"]`)));

  // ---------- the puzzle ----------
  const puzzle = $('[data-field=puzzle]'), clear = $('[data-field=clear]');
  let laid = '';
  function lay() {
    const w = scroller.clientWidth, cell = clamp(w / 8.83, 116, 178), z = cell * 1.02, py = cell * 1.09, x0 = w < 700 ? -cell * .38 : -cell * .26;
    const cols = Math.ceil((w - x0) / cell), rows = Math.max(w < 700 ? 4 : 3, Math.ceil(puzzle.clientHeight / py)), key = [cols, rows, Math.round(cell)].join();
    if (key === laid) return; laid = key;
    puzzle.style.minHeight = (w < 700 ? 4 : 2.75) * py + 'px';
    const kind = (r, c) => 'psf'[(c + r * 2) % 3], X = c => x0 + c * cell, bad = {};
    const fits = c => X(c) >= 14 && X(c) + z <= w - 14, last = Math.min(rows - 1, w < 700 ? 3 : 2);
    const aim = w < 700 ? { s: [.3, 1], f: [.6, 2], p: [.5, 0] } : { s: [.24, 1], f: [.9, 0], p: [.56, 2] };
    for (const k of 'sfp') {
      let best = 1e9;
      for (let r = 0; r <= last; r++) for (let c = 0; c < cols; c++) if (kind(r, c) === k && fits(c) && (r + 1) * py < puzzle.clientHeight + py * .35) {
        const d = Math.abs((X(c) + z / 2) / w - aim[k][0]) * 4 + Math.abs(r - aim[k][1]); if (d < best) { best = d; bad[k] = r + ',' + c; }
      }
    }
    const fill = (box, nr, y0, play) => {
      let h = '';
      for (let r = 0; r < nr; r++) for (let c = 0; c < cols; c++) {
        const k = kind(r, c), b = play && bad[k] === r + ',' + c, at = `left:${X(c)}px;top:${y0 + r * py}px;--z:${z}px`;
        h += play ? `<button type="button" class="tile${b && found.has(k) ? ' got' : ''}" data-k="${k}"${b ? ' data-bad' : ''} tabindex="${fits(c) ? 0 : -1}" aria-label="${b ? CASES[k].wrong : CASES[k].right}" style="${at}">${svg(DRAW[k](b))}</button>` : `<div class="tile" style="${at}">${svg(DRAW[k](false))}</div>`;
      }
      box.innerHTML = h;
    };
    fill(puzzle, rows, 0, true); fill(clear, 2, -py * .2, false); clear.style.height = py * 1.88 + 'px';
  }
  const shut = () => { $('.card')?.remove(); $('.tile.big')?.classList.remove('big'); };
  function score() {
    bar.querySelectorAll('.score i').forEach((d, i) => d.classList.toggle('on', i < found.size));
    bar.querySelector('.score span').textContent = `${found.size} of 3 found`;
    $('.finds').innerHTML = [...found].map(k => `<button type="button" class="btn lt" data-open="${k}">${CASES[k].open.slice(5)}</button>`).join('') + (found.size < 3 ? '<button type="button" class="btn all">Show me all three</button>' : '');
    const left = 3 - found.size;
    $('.contact h2').textContent = left ? `${left} to find.` : 'All clear.';
    $('.msg').innerHTML = (left ? `There ${left > 1 ? 'are still mistakes' : 'is still a mistake'} hiding in the first picture. <button type="button" class="btn" data-to="home" style="min-height:44px;margin:6px 0 0">Go and look</button><br>` : 'You’ve found all three, and nothing here is wrong any more. ') + 'Working on an AI agent or a computer vision problem? I’d like to hear about it.';
  }
  function reveal(t) {
    const k = t.dataset.k; shut(); found.add(k); t.classList.add('got', 'big'); score();
    const c = document.createElement('div'), w = scroller.clientWidth, z = t.offsetWidth, cx = t.offsetLeft + z / 2, cy = t.offsetTop + z / 2;
    c.className = 'card'; c.innerHTML = `<p>${CASES[k].tag}</p><button type="button" data-open="${k}">${CASES[k].open}</button>`; puzzle.append(c);
    const cw = c.offsetWidth, ch = c.offsetHeight, side = z * .78;
    if (cx + side + cw < w - 12) { c.style.left = cx + side + 'px'; c.style.top = clamp(cy - ch / 2, 4, puzzle.clientHeight - ch - 8) + 'px'; }
    else if (cx - side - cw > 12) { c.style.left = cx - side - cw + 'px'; c.style.top = clamp(cy - ch / 2, 4, puzzle.clientHeight - ch - 8) + 'px'; }
    else { c.style.left = clamp(cx - cw / 2, 16, w - cw - 16) + 'px'; const below = cy + side; c.style.top = (below + ch < puzzle.clientHeight - 6 ? below : cy - side - ch) + 'px'; }
    c.querySelector('button').focus({ preventScroll: true });
  }
  function openCase(k) {
    const c = CASES[k], t = puzzle.querySelector(`[data-bad][data-k=${k}]`), b = t.getBoundingClientRect(), h = scroller.getBoundingClientRect(), y = topOf(scroller.querySelector(`[data-id=${c.id}]`));
    if (calm() || b.bottom < h.top || b.top > h.bottom) { shut(); glide.to(y); return; }
    const w = document.createElement('i'), R = Math.hypot(h.width, h.height) / 10; w.className = 'wipe';
    w.style.cssText = `left:${b.left + b.width / 2 - h.left}px;top:${b.top + b.height / 2 - h.top}px;background:${c.ground}`; root.append(w);
    w.animate([{ transform: 'scale(0)' }, { transform: `scale(${R * 1.15})` }], { duration: 620, easing: 'cubic-bezier(.7,0,.3,1)', fill: 'forwards' }).finished.then(() => {
      shut(); scroller.scrollTop = y; paint();
      return w.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 380, fill: 'forwards' }).finished;
    }).then(() => w.remove());
  }
  function fine(t) {
    t.classList.remove('no'); void t.offsetWidth; t.classList.add('no'); $('.fine')?.remove();
    const s = document.createElement('span'); s.className = 'fine'; s.textContent = 'This one’s fine';
    s.style.left = clamp(t.offsetLeft + t.offsetWidth / 2, 80, scroller.clientWidth - 80) + 'px'; s.style.top = Math.max(38, t.offsetTop + 8) + 'px'; puzzle.append(s);
    setTimeout(() => s.remove(), 1100);
  }

  const seen = new Set(), told = $('.told');
  function spot(i, all) {   // a ring goes round it in both pictures, and it says what changed
    seen.add(i); $$(`[data-dif="${i}"]`).forEach(e => e.classList.add('got')); $$('.dots i').forEach((d, n) => d.classList.toggle('on', n < seen.size)); const n = CHANGED.length - seen.size; told.textContent = all ? (n ? told.textContent : 'The view, the date, the screen, the badge and the plant. The job title is the one thing that stayed.') : `${CHANGED[i].say}${n ? '' : ' That’s all five.'}`; if (!n) $('.circle').hidden = true;
  }

  // ---------- clicks ----------
  scroller.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) { if (!e.target.closest('.card')) shut(); return; }
    if (b.classList.contains('tile')) return b.hasAttribute('data-bad') ? reveal(b) : (shut(), fine(b));
    if (b.dataset.dif) return spot(+b.dataset.dif); if (b.classList.contains('circle')) { CHANGED.forEach((_, i) => setTimeout(() => spot(i, true), calm() ? 0 : i * 170)); return; }
    if (b.dataset.open) return openCase(b.dataset.open);
    if (b.classList.contains('all')) { shut(); [...puzzle.querySelectorAll('[data-bad]')].forEach((t, i) => setTimeout(() => t.classList.add('got'), i * 140)); 'sfp'.split('').forEach(k => found.add(k)); return score(); }
    if (b.dataset.to) { bar.classList.remove('show'); $('.menu').setAttribute('aria-expanded', 'false'); return go(b.dataset.to); }
    if (b.hasAttribute('data-cv')) { bar.classList.remove('show'); return resume(); }
    if (b.classList.contains('menu')) return b.setAttribute('aria-expanded', bar.classList.toggle('show'));
    if (b.classList.contains('copy')) return copyText(b, me.email);
    if (b.dataset.v !== undefined) { $('.paper').className = 'paper ' + b.dataset.v; b.parentNode.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b)); return; }
    if (b.classList.contains('stop')) { rolling = !rolling; b.textContent = rolling ? 'Stop the belt' : 'Start the belt'; return tick(); }
    if (b.dataset.p) {
      const on = b.getAttribute('aria-pressed') !== 'true', use = [invoice, xray, belt][b.dataset.p].tools;
      $$('.who button').forEach(x => x.setAttribute('aria-pressed', on && x === b)); $('.venn').classList.toggle('pick', on);
      $$('.set li').forEach(x => x.classList.toggle('on', on && (use.includes(x.textContent) || (b.dataset.p === '0' && x.closest('.ag')))));
    }
  });

  // ---------- the X-ray scan ----------
  const lungs = $('.lungs'), range = $('input[type=range]'); let scanned = false;
  const scan = v => { lungs.style.setProperty('--s', v); lungs.classList.toggle('seen', v > 82); };
  range.oninput = () => { scanned = true; scan(+range.value); };

  // ---------- the belt ----------
  const K = 1.62, AX = [78 * K, 37 * K], ORI = [226, 270], bs = $('.belt svg'); let rolling = !calm(), T = 0;
  {
    const q = (u, v, z = 0) => [ORI[0] + u * AX[0] + v * AX[0], ORI[1] + u * AX[1] - v * AX[1] + z * K], pg = (p, f) => poly(p, f);
    let s = pg([q(-6, -.35, 46), q(7, -.35, 46), q(7, -.35, 84), q(-6, -.35, 84)], SH) + pg([q(-6, -.35), q(7, -.35), q(7, -.35, 46), q(-6, -.35, 46)], G) + pg([q(-6, -.35), q(7, -.35), q(7, 1.35), q(-6, 1.35)], '#0B4A3C') + '<g class="sl">';
    for (let i = -34; i < 36; i++) { const a = q(i * .2, -.35), b = q(i * .2, 1.35), c = q(i * .2, -.35, 23); s += `<path d="M${a}L${b}" stroke="${D}" stroke-width="3.9"/><circle cx="${c[0]}" cy="${c[1]}" r="7" fill="${D}"/>`; }
    s += '</g><g class="ps">'; for (let i = 0; i < 6; i++) s += `<g data-i="${i}"><g transform="scale(${K}) translate(-24 -150)">${parcel(i === 2, '#062E25')}</g></g>`;
    s += `</g><g class="alarm" opacity="0"><circle r="150" fill="none" stroke="${D}" stroke-width="9"/><circle r="150" fill="none" stroke="${W}" stroke-width="3"/></g>`;
    bs.innerHTML = s;
  }
  const slats = bs.querySelector('.sl'), ps = bs.querySelector('.ps'), alarm = bs.querySelector('.alarm'), els = [...ps.children], STEP = 1.42, SPAN = 6 * STEP, last = els.map(() => -9);
  function rollTo(t) {
    slats.setAttribute('transform', `translate(${(t % .2) * AX[0]} ${(t % .2) * AX[1]})`);
    els.forEach((g, i) => {
      const u = ((i * STEP + t) % SPAN + SPAN) % SPAN - 3.1, x = ORI[0] + u * AX[0], y = ORI[1] + u * AX[1];
      if (u < last[i]) ps.prepend(g); last[i] = u;
      g.setAttribute('transform', `translate(${x} ${y})`);
      if (i === 2) { const near = clamp(1 - Math.abs(u - .75) / 1.1); alarm.setAttribute('opacity', near > .02 ? 1 : 0); alarm.setAttribute('transform', `translate(${x + 78 * K} ${y - 42 * K}) scale(${1.5 - .5 * Math.min(1, near * 2.4)})`); }
    });
  }
  // sort once so nearer boxes sit in front
  [...els].sort((a, b) => ((a.dataset.i * STEP) % SPAN) - ((b.dataset.i * STEP) % SPAN)).forEach(g => ps.append(g));
  let live = false, raf = 0, t0 = 0;
  const near = el => { const b = el.getBoundingClientRect(), h = scroller.getBoundingClientRect(); return b.bottom > h.top && b.top < h.bottom; };
  function tick(now) {
    cancelAnimationFrame(raf); raf = 0; if (!live) return;
    if (!rolling || !near(bs)) { t0 = 0; return; }
    if (now) { if (t0) T += Math.min(50, now - t0) * .00042; t0 = now; rollTo(T); }
    raf = requestAnimationFrame(tick);
  }

  // ---------- everything that follows the scroll ----------
  const belted = $('.belt'), secs = $$('[data-sec]'), paper = $('.paper'), venn = $('.venn'), pair = $('.pair'), tint = { home: P, projects: W, experience: W, skills: W, contact: P };
  function paint() {
    const h = scroller.clientHeight, st = scroller.getBoundingClientRect().top, rel = el => el.getBoundingClientRect().top - st;
    const k = Math.round(Math.min(150, scroller.clientWidth * .09) * (1 - clamp((h - rel(paper)) / (h * .72))) ** 1.4); paper.style.setProperty('--off', calm() ? 0 : k);
    const g = 12 * (1 - clamp((h - rel(venn)) / (h * .62))); venn.style.setProperty('--gap', calm() ? 0 : g.toFixed(2));
    if (rel(pair) < h * .62) pair.classList.add('in');
    if (!scanned && rel(lungs) < h * .45) { scanned = true; const s0 = performance.now(); (function f(n) { const v = calm() ? 100 : clamp((n - s0) / 1700) * 100; scan(v); range.value = v; if (v < 100) requestAnimationFrame(f); })(s0); }
    let cur = secs[0]; for (const s of secs) if (rel(s) < h * .4) cur = s;
    const two = rel($('.two')); bar.style.setProperty('--bar', cur.dataset.sec === 'projects' && two < 34 ? P : tint[cur.dataset.sec]); bar.classList.toggle('onwhite', tint[cur.dataset.sec] === W && !(cur.dataset.sec === 'projects' && two < 34));
    const spots = cur.dataset.sec === 'projects' ? (two < h * .4 ? (rel(belted) < h * .4 && rel(belted) > two + 40 ? ['belt'] : rel(belted) <= two + 40 ? ['xray', 'belt'] : ['xray']) : ['invoice']) : [cur.dataset.sec]; bar.querySelectorAll('nav [data-to]').forEach(b => spots.includes(b.dataset.to) ? b.setAttribute('aria-current', 'true') : b.removeAttribute('aria-current'));
    if (!raf) tick();
  }
  let q = 0; scroller.addEventListener('scroll', () => { q ||= requestAnimationFrame(() => { q = 0; paint(); }); }, { passive: true });
  root.addEventListener('keydown', e => { if (e.key === 'Escape') { shut(); bar.classList.remove('show'); } });
  const ro = new ResizeObserver(() => { if (live) { shut(); lay(); paint(); } });
  score(); rollTo(1.2); T = 1.2;
  return {
    start() { live = true; lay(); ro.observe(scroller); paint(); },
    stop() { live = false; cancelAnimationFrame(raf); raf = 0; t0 = 0; glide.stop(); ro.disconnect(); },
    go,
  };
}
