// One sheet. The front page. A piece of paper that folds itself into every project, then back into a small square, then into the next.
import { clamp, lerp, smooth, calm, makeGlide, makeTrack, copyText, quiet, coarse } from './util.js';
import { mul, view, ortho, persp, lin, program, depthMap, tex, norm, cross } from './gl.js';
import { makeAll, Out, crumple, planeLines } from './fold-paper.js';
const I = '#17203A', R = '#E8391F', BG = '#B5D0E4', W = '#FFFFFF', HG = "'Hanken Grotesk',sans-serif", YS = "'Young Serif',serif";
const NAMES = ['The sheet', 'AI Invoice Auditor', 'Pneumonia Detection', 'Conveyor Belt Inspection', 'Infosys', 'Study and training', 'Skills', 'Contact'], N = NAMES.length;
const CAM = [[-9, 56], [11, 60], [0, 70], [36, 27], [0, 50], [-7, 20], [24, 58], [-8, 60]], SUN = [[-.6, .7, .3], [-.55, .7, -.3], [-.55, .7, -.35], [-.5, .75, .55], [-.35, .8, -.3], [-.5, .72, .6], [-.5, .8, .35], [-.5, .75, -.3]];
const LUM = .83, T1 = coarse ? 9 : 16, T2 = coarse ? 8 : 14;   // light samples per pixel: fewer on phones
// The opening: everything the sheet turns into, laid out round it. x, y are shares of the screen, size is in steps of `unit`.
const KIN = { wide: [[1, .112, .345, .8, 14], [6, .238, .83, 1.16, 24], [3, .085, .79, .76, 28], [2, .872, .29, .78, 9], [4, .925, .57, .42, 0], [5, .73, .815, .56, -14], [7, .885, .83, .57, -13]], tall: [[1, .165, .218, .36, 62], [2, .5, .214, .52, 6], [3, .835, .222, .7, 30], [6, .128, .8, .84, 24], [5, .385, .81, .33, -12], [7, .635, .81, .44, -12], [4, .875, .805, .34, 0]] };
const LOOP = { wide: [[.925, .57], [.87, .36], [.66, .3], [.36, .42], [.17, .62], [.33, .83], [.6, .68], [.8, .8]], tall: [[.875, .805], [.88, .6], [.66, .42], [.32, .42], [.16, .6], [.34, .74], [.62, .8]] };
const OPENS = [null, ['I build AI agents that read invoices and flag what doesn’t match.', 'I train models that spot damaged parcels and signs of pneumonia in X-\u2060rays.'], ['These lines are the real folds of the paper plane.', 'B.Tech at UPES, trained at Infosys in Mysuru, now building in Noida.']];
const SHORT = ['', 'Invoices', 'X-rays', 'Parcels', 'Infosys', 'Study', 'Skills', 'Contact'];
const FLAPS = ['OpenCV', 'Keras', 'TensorFlow', 'ResNet34', 'LangGraph', 'MCP', 'RAG', 'LangChain'];

const VS = `layout(location=0) in vec3 p;layout(location=1) in vec2 t;layout(location=2) in vec4 k;uniform mat4 vp;out vec3 w;out vec2 uv;out vec4 c;void main(){w=p;uv=t;c=k;gl_Position=vp*vec4(p,1);}`;
const LIGHT = `uniform sampler2DShadow sh;uniform sampler2D top;uniform mat4 lvp;uniform vec3 sun;uniform vec4 tb;uniform float texel;
float ign(){return fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));}
float shade(vec3 p,float r){float z=ign()*6.2832;vec4 l=lvp*vec4(p,1);vec3 q=l.xyz*.5+.5;float s=0.;for(int i=0;i<${T1};i++){float a=float(i)*2.399+z,d=sqrt((float(i)+.5)/${T1}.)*r;s+=texture(sh,vec3(q.xy+vec2(cos(a),sin(a))*d*texel,q.z-.0012));}return s/${T1}.;}
float roof(vec2 q){vec2 u=(q-tb.xy)/tb.z+.5;if(min(u.x,u.y)<0.||max(u.x,u.y)>1.)return 0.;return (1.-texture(top,u).r)*tb.w;}
float sky(vec3 p){float o=0.,z=ign();for(int i=0;i<${T2};i++){float a=float(i)*2.399+z*6.2832,r=.02+(float(i)+z)*${(.63 / T2).toFixed(4)};o+=clamp((roof(p.xz+vec2(cos(a),sin(a))*r)-p.y-.012)/(r*1.4+.05),0.,1.);}return 1.-o/${T2}.;}
vec3 out3(vec3 c){c=clamp(c,0.,1.);return mix(c*12.92,1.055*pow(c,vec3(1./2.4))-.055,step(.0031308,c));}`;
const FS = LIGHT + `in vec3 w;in vec2 uv;in vec4 c;uniform sampler2D art;uniform vec3 eye,red;uniform float ink,lum;out vec4 o;
void main(){vec3 n=normalize(cross(dFdx(w),dFdy(w)));vec3 e=normalize(eye-w);if(dot(n,e)<0.)n=-n;bool f=gl_FrontFacing;float isRed=f?c.x:c.y;vec3 a=mix(vec3(.97,.97,.965),red,step(.5,isRed));
if(f&&c.z>.5){vec4 t=texture(art,uv);t.rgb=t.a>0.?t.rgb/t.a:t.rgb;a=mix(a,pow(t.rgb,vec3(2.2)),t.a*ink);}
float d=dot(n,sun),s=shade(w+n*.012,2.6);float k=sky(w+n*.02);vec3 l=vec3(1.,.985,.95)*max(d,0.)*s*.82+vec3(.95,.98,1.05)*(.55+.1*n.y)*(.45+.55*k)+vec3(1.,.97,.93)*max(-d,0.)*.1;o=vec4(out3(a*l*c.w*lum),1);}`;
const FVS = `layout(location=0) in vec3 p;uniform mat4 vp;uniform vec3 at;uniform float far;out vec3 w;void main(){vec2 q=vec2(gl_VertexID==1?3.:-1.,gl_VertexID==2?3.:-1.);w=vec3(at.x+q.x*far,0.,at.z+q.y*far);gl_Position=vp*vec4(w,1);}`;
const FFS = LIGHT + `in vec3 w;uniform vec3 g,zone;out vec4 o;void main(){float s=1.,k=1.;if(distance(w.xz,zone.xy)<zone.z){s=shade(w,7.);k=sky(w);}o=vec4(out3(g*mix(vec3(.5,.53,.6),vec3(1),s)*(.62+.38*k)),1);}`;

// ---------- what is printed on the paper ----------
let inkK = 1;
function sheetArt(w, h, fn) { const c = document.createElement('canvas'); c.width = w * inkK; c.height = h * inkK; const x = c.getContext('2d'); x.scale(inkK, inkK); x.textBaseline = 'alphabetic'; const fitTo = (s, f, wt, z, wide) => { x.font = `${wt} ${z}px ${f}`; return Math.floor(z * Math.min(1, wide / (x.measureText(s).width * .985))); }; const t = (s, px, py, z, col = I, f = YS, wt = 400, al = 'left', max) => { if (al === 'fit') { z = fitTo(s, f, wt, z, max); max = 0; al = 'left'; } x.font = `${wt} ${z}px ${f}`; x.letterSpacing = f === YS ? -z * .02 + 'px' : '0px'; x.fillStyle = col; x.textAlign = al; const ws = s.split(' '); let l = '', y = py; for (const q of ws) { if (max && l && x.measureText(l + ' ' + q).width > max) { x.fillText(l, px, y); l = q; y += z * 1.32; } else l = l ? l + ' ' + q : q; } x.fillText(l, px, y); return y; }; fn(x, t); return c; }
function makeArt(d, tall) {
  const { me, invoice, belt, jobs, school } = d, say = `${me.role} at ${me.at}. I build AI agents and computer vision.`;
  // the marks folding leaves: each panel a touch lighter or darker, and a soft line along every crease
  const worn = (x, c, r) => { const w = c === 4 ? 500 : 400, W1 = c * w, H1 = r * w, D = 'rgba(23,32,58,', G = (a, b, x0, y0, x1, y1, box) => { const g = x.createLinearGradient(x0, y0, x1, y1); g.addColorStop(0, D + a + ')'); g.addColorStop(1, D + b + ')'); x.fillStyle = g; x.fillRect(...box); };
    for (let i = 0; i < c; i++) i % 2 ? G(.075, .02, i * w, 0, i * w + w, 0, [i * w, 0, w, H1]) : G(0, .03, i * w, 0, i * w + w, 0, [i * w, 0, w, H1]);
    for (let i = 1; i < r; i++) { G(0, .05, 0, i * w - 60, 0, i * w, [0, i * w - 60, W1, 60]); x.fillStyle = 'rgba(255,255,255,.35)'; x.fillRect(0, i * w, W1, 4); } for (let i = 1; i < c; i++) { x.fillStyle = D + '.1)'; x.fillRect(i * w - 2, 0, 4, H1); } };
  const sheet = (bg, c1, c2, c3, a, b, extra) => () => tall ? sheetArt(1200, 1600, (x, t) => { if (bg) { x.fillStyle = bg; x.fillRect(0, 0, 1200, 1600); } extra?.(x, 1200, 1600); worn(x, 3, 4); t(me.first, 62, 330, 260, c1, YS, 400, 'fit', 1076); t(me.last, 62, 560, 226, c2, YS, 400, 'fit', 1076); t(a, 70, 770, 84, c3, HG, 500, 'left', 1070); t(b, 70, 1130, 84, c3, HG, 500, 'left', 1070); })
    : sheetArt(2000, 1500, (x, t) => { if (bg) { x.fillStyle = bg; x.fillRect(0, 0, 2000, 1500); } extra?.(x, 2000, 1500); worn(x, 4, 3); t(me.first, 80, 390, 420, c1, YS, 400, 'fit', 1840); t(me.last, 80, 750, 380, c2, YS, 400, 'fit', 1840); t(a, 96, 980, 70, c3, HG, 500, 'left', 800); t(b, 1040, 980, 70, c3, HG, 500, 'left', 860); });
  const creases = (x, w, h) => { const L = planeLines(), up = h > w, k = up ? Math.min(w / 2, h / 3) : Math.min(w / 3, h / 2), dx = (w - (up ? 2 : 3) * k) / 2, dy = (h - (up ? 3 : 2) * k) / 2; x.strokeStyle = 'rgba(181,208,228,.5)'; x.lineWidth = 5; L.forEach(([a, b], i) => { const m = ([p, q]) => up ? [dx + p * k, dy + q * k] : [dx + q * k, dy + (2 - p) * k]; x.setLineDash(i % 2 ? [26, 18] : []); x.beginPath(); x.moveTo(...m(a)); x.lineTo(...m(b)); x.stroke(); }); x.setLineDash([]); };
  return [
    sheet('', I, R, I, 'Everything here is folded from this one sheet.', say),
    () => sheetArt(600, 2400, (x, t) => {
      t('Audit', 48, 250, 168); t('Sample documents', 54, 340, 46, I, HG, 500); x.fillStyle = I; x.fillRect(54, 500, 492, 5);
      [['Agreed', '₹12,000', 760], ['Billed', '₹12,500', 900]].forEach(([a, b, y]) => { t(a, 54, y, 56, I, HG, 500); t(b, 546, y, 68, I, HG, 700, 'right'); }); x.fillRect(54, 1010, 492, 5);
      invoice.steps.forEach((s, i) => { const y = 1286 + i * 88, hot = i === 3; if (hot) { x.fillStyle = R; x.fillRect(24, y - 62, 552, 86); } t(s, 54, y, 52, hot ? W : I, HG, 700); hot ? t('₹500 over', 546, y, 45, W, HG, 700, 'right') : t('done', 546, y, 45, I, HG, 500, 'right'); });
      t('That doesn’t match. Sent to a person to check.', 54, 2010, 68, I, YS, 400, 'left', 500);
    }),
    () => sheetArt(800, 1200, x => { x.fillStyle = W; [[618, 890, 92, 128, .25], [676, 822, 62, 84, 0], [566, 960, 58, 74, 0], [640, 972, 60, 58, 0]].forEach(e => { x.beginPath(); x.ellipse(...e, 0, 7); x.fill(); }); }),
    () => sheetArt(1600, 800, (x, t) => { x.fillStyle = R; x.fillRect(328, 0, 144, 170); x.fillRect(1128, 0, 144, 800); x.strokeStyle = I; x.lineWidth = 7; x.strokeRect(60, 300, 480, 330); t('Conveyor Belt', 92, 392, 70, I, YS, 400, 'fit', 416); t('Inspection', 92, 470, 62, I, YS, 400, 'fit', 416); t(belt.where, 92, 588, 37, I, HG, 600); }),
    () => null,
    () => sheetArt(2400, 600, (x, t) => { [['UPES', '2022 to 2026'], ['IBM', '2025'], ['Forage', '2025'], ['Sarvpriye', 'Volunteer']].forEach(([a, b], i) => { t(a, i * 600 + 300, 330, i === 3 ? 108 : 146, i % 2 ? R : I, YS, 400, 'center'); t(b, i * 600 + 300, 430, 62, I, HG, 600, 'center'); }); }),
    () => sheetArt(2048, 1024, (x, t) => { FLAPS.forEach((s, i) => t(s, (i % 4) * 512 + 256, (i >> 2) * 512 + 400, s.length > 8 ? 62 : 74, i < 4 ? I : R, YS, 400, 'center')); }),
    () => sheetArt(1200, 1295, (x, t) => { t('Write back.', 80, 230, 200, I, YS, 400, 'fit', 1020); t('Working on an AI agent or a computer vision problem? I’d like to hear about it.', 88, 380, 62, I, HG, 500, 'left', 1020); }),
    sheet(R, W, I, W, ...OPENS[1]),   // the papers it opens into after a crumple
    sheet(I, W, '#FF6B4F', W, ...OPENS[2], creases),
  ];
}

export const css = `
.scroller{background:${BG};color:${I};font:500 20px/1.42 ${HG}}
.stage{position:sticky;top:0;height:100%;overflow:hidden;background:${BG}}
canvas{position:absolute;inset:0;width:100%;height:100%;display:block;touch-action:pan-y}
:focus-visible{outline:3px solid ${I};outline-offset:3px}
h1,h2,h3{font-family:${YS};font-weight:400;letter-spacing:-.02em;line-height:1}
.me{position:absolute;left:var(--m);top:22px;pointer-events:none}.me b{display:block;font-size:22px;line-height:1.2;font-weight:700}.me span{display:block;font-size:18px;line-height:1.3}
.strip{position:absolute;right:222px;top:10px;display:flex;filter:drop-shadow(0 2px 0 rgba(23,32,58,.18))}
.strip button{position:relative;width:27px;height:48px;border:0;background:none;padding:0;transition:width .4s cubic-bezier(.2,.8,.2,1)}
.strip svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible;pointer-events:none}.strip path{fill:${W};stroke:${I};stroke-width:2;vector-effect:non-scaling-stroke;stroke-linejoin:round;transition:fill .25s}
.strip button:hover path{fill:#FFC9BE}.strip button[aria-current]{width:46px}.strip button[aria-current] path{fill:${R}}
.strip button::after{content:attr(aria-label);position:absolute;top:56px;left:50%;transform:translateX(-50%);background:${I};color:${W};font-weight:600;font-size:16px;line-height:1;padding:9px 12px;white-space:nowrap;visibility:hidden;z-index:2}.strip button:hover::after,.strip button:focus-visible::after{visibility:visible}
.ch{position:absolute;inset:0;visibility:hidden;pointer-events:none}.ch a,.ch button{pointer-events:auto}
.tx{position:absolute;width:clamp(300px,33vw,500px);top:50%;transform:translateY(-46%)}.tx.r{right:max(var(--m),5vw)}.tx.l{left:max(var(--m),5vw)}
.tx h2{font-size:clamp(38px,4.6vw,72px)}.tx p{margin-top:16px;font-size:clamp(18px,1.55vw,23px)}.tx .small{font-size:clamp(17px,1.3vw,19px);font-weight:600}
.row{display:flex;flex-wrap:wrap;gap:8px;margin-top:20px}
.bt{display:inline-flex;align-items:center;min-height:48px;padding:0 20px;border:2px solid ${I};background:${W};color:${I};font:700 18px/1 ${HG};text-decoration:none;clip-path:polygon(0 0,calc(100% - 14px) 0,100% 14px,100% 100%,0 100%);background-image:linear-gradient(225deg,${I} 10px,transparent 10.5px);transition:transform .25s cubic-bezier(.3,1.7,.5,1),background-color .2s}
.bt:hover{background-color:#FFD9D1;transform:translateY(-3px)}.bt:active{transform:scale(.97)}.bt[aria-pressed=true]{background-color:${R};color:${W}}.bt.sm{min-height:44px;padding:0 15px;font-size:17px}
.mail{color:inherit;font-weight:700;font-size:clamp(19px,1.75vw,26px);text-underline-offset:5px;text-decoration-thickness:2px;overflow-wrap:anywhere}
.city{position:absolute;bottom:max(24px,4.5vh);width:min(350px,40vw)}.city h3{font-size:clamp(34px,3.7vw,56px)}.city p{margin-top:10px;font-size:clamp(18px,1.5vw,22px)}.city.a{left:var(--m)}.city.b{right:var(--m)}
.four{position:absolute;left:var(--m);right:var(--m);bottom:max(24px,5vh);display:grid;grid-template-columns:repeat(4,1fr);gap:18px 30px;max-width:1300px;margin:auto}.four h3{font-size:clamp(22px,1.9vw,28px);line-height:1.12}.four p{margin-top:7px;font-size:18px}
.say{min-height:4.3em}
.it{position:absolute;border:0;background:none;padding:0;border-radius:6px}.it span{position:absolute;left:50%;top:100%;transform:translateX(-50%);font-weight:700;font-size:clamp(17px,1.15vw,22px);line-height:1.2;white-space:nowrap;padding:3px 7px;background:linear-gradient(${R},${R}) 7px 100%/0 3px no-repeat;transition:background-size .3s cubic-bezier(.2,.8,.2,1)}.it:hover span,.it:focus-visible span{background-size:calc(100% - 14px) 3px}
.play{position:absolute;left:50%;bottom:20px;transform:translateX(-50%);display:flex;align-items:center;gap:13px;white-space:nowrap;font-weight:600;font-size:clamp(18px,1.15vw,22px)}
.narrow .it span{font-size:16px;padding:1px 4px}.narrow .play{bottom:18px;font-size:17px}.short .it span{font-size:16px;padding:0 4px}.short .play{bottom:8px;font-size:16px;gap:9px}
.narrow .me{top:14px}.narrow .me b{font-size:19px}.narrow .me span{font-size:16px}
.narrow .strip{right:auto;left:20px;top:64px}
.narrow .tx,.narrow .tx.l,.narrow .tx.r{left:20px;right:20px;width:auto;top:auto;bottom:20px;transform:none}.narrow .tx h2{font-size:clamp(31px,8.4vw,54px)}.narrow .tx p{font-size:18px;margin-top:10px;line-height:1.38}.narrow .tx .small{font-size:17px}.narrow .row{margin-top:14px}
.narrow .four{grid-template-columns:1fr 1fr;left:20px;right:20px;bottom:20px;gap:14px 18px}.narrow .four h3{font-size:21px}.narrow .four p{font-size:17px;line-height:1.32;margin-top:4px}
.narrow .city{width:calc(50% - 28px);bottom:22px}.narrow .city.a{left:20px}.narrow .city.b{right:20px}.narrow .city p{font-size:17px;line-height:1.36}.narrow .chips .bt{font-size:16px;padding:0 11px}
.short .me{top:12px}.short .me b{font-size:18px}.short .me span{font-size:16px;line-height:1.2}.short .tx{width:49vw;top:62px;transform:none}.short .tx.l{left:20px}.short .tx.r{right:20px}.short .tx h2{font-size:25px}.short .tx p{font-size:16px;line-height:1.28;margin-top:7px}.short .row{margin-top:9px;gap:6px}.short .bt,.short .bt.sm{min-height:44px;font-size:16px;padding:0 12px}.short .chips .bt{padding:0 9px}.short .say{min-height:0}.short .chips~.small{display:none}
.short .four{gap:14px;bottom:14px}.short .four h3{font-size:18px}.short .four p{font-size:16px;line-height:1.25;margin-top:4px}.short .city{bottom:14px;width:42vw}.short .city h3{font-size:25px}.short .city p{font-size:16px;line-height:1.28;margin-top:4px}
@media(max-width:1099px){.strip{right:202px}}@media(max-width:820px) and (max-height:480px){.me i{display:none}}@media(max-width:599px){.me i{display:none}.narrow .bt{padding:0 13px;font-size:17px}}.me i{font-style:normal}
`;

export async function mount({ root, scroller, data, resume }) {
  const { me, invoice, xray, belt, jobs, school, awards, skills } = data;
  await Promise.all(["400 40px 'Young Serif'", "500 20px 'Hanken Grotesk'", "700 20px 'Hanken Grotesk'"].map(f => document.fonts.load(f, 'Aa₹').catch(() => {})));
  const code = u => `<a class="bt" href="${u}" target="_blank" rel="noopener">Code on GitHub</a>`, job = j => `<p>${j.title}, ${j.kind.toLowerCase()}. ${j.org}, ${j.when}. ${j.note}</p>`;
  const page = [
    `<h1 class="big sr">${me.name}</h1><p class="sr">Everything here is folded from this one sheet. ${me.role} at ${me.at}. I build AI agents and computer vision.</p><div class="kin">${KIN.wide.map(k => k[0]).sort().map(i => `<button type="button" class="it" data-kin="${i}"><span>${SHORT[i]}</span></button>`).join('')}</div><p class="sr" role="status" data-opened></p><div class="play"><button type="button" class="bt" data-do="crumple">Crumple it</button><p>or scroll to fold it up</p></div>`,
    `<div class="tx r"><h2>${invoice.title}</h2><p>${invoice.what} ${invoice.part}</p><p class="small">${invoice.where}. ${invoice.tools.join(', ')}</p></div>`,
    `<div class="tx r"><h2>${xray.title}</h2><p>${xray.what} The pale patch is what it looks for.</p><p class="small">${xray.where}. ${xray.tools.join(', ')}</p><div class="row"><button type="button" class="bt" data-do="breath" aria-pressed="false">Hold your breath</button>${code(xray.code)}</div></div>`,
    `<div class="tx l"><h2>${belt.title}</h2><p>One corner didn’t survive. ${belt.what}</p><p class="small">${belt.where}. ${belt.tools.join(', ')}</p><div class="row"><button type="button" class="bt" data-do="crush">Mend the corner</button>${code(belt.code)}</div></div>`,
    `<div class="city a"><h3>${jobs.trainee.city}</h3>${job(jobs.trainee)}</div><div class="city b"><h3>${jobs.now.city}</h3>${job(jobs.now)}</div>`,
    `<h2 class="sr">Study and training</h2><div class="four"><div><h3>${school.title}</h3><p>${school.org}, 2022 to 2026. ${school.note}</p></div><div><h3>${jobs.ibm.title}, ${jobs.ibm.org}</h3><p>${jobs.ibm.when}. ${jobs.ibm.note}</p></div><div><h3>${awards[1].title}</h3><p>${awards[1].note}</p></div><div><h3>${awards[0].title}</h3><p>${awards[0].note}</p></div></div>`,
    `<div class="tx l"><h2>Pick a flap.</h2><div class="row chips">${FLAPS.map((f, i) => `<button type="button" class="bt sm" data-flap="${i}" aria-pressed="false">${f}</button>`).join('')}</div><p class="say" role="status">Four for computer vision, four for AI agents. Lift one to see where I used it.</p><p class="small">Also ${[...skills.agents.filter(s => !FLAPS.includes(s)), ...skills.vision.filter(s => !FLAPS.includes(s)), ...skills.both, 'SQL', 'C++'].join(', ')}</p></div>`,
    `<div class="tx r"><h2>That’s the whole sheet.</h2><p><a class="mail" href="mailto:${me.email}">${me.email}</a></p><div class="row"><button type="button" class="bt" data-do="copy">Copy address</button><button type="button" class="bt" data-do="cv">Résumé</button><a class="bt" href="${me.linkedin}" target="_blank" rel="noopener">LinkedIn</a><a class="bt" href="${me.github}" target="_blank" rel="noopener">GitHub</a><button type="button" class="bt" data-do="top">Unfold it again</button></div></div>`,
  ];
  scroller.innerHTML = `<div class="stage"><canvas aria-hidden="true"></canvas><div class="me"><b>${me.name}</b><span>${me.role}<i> at ${me.at}</i></span></div>
    ${page.map((h, i) => `<section class="ch" data-c="${i}" aria-label="${NAMES[i]}">${h}</section>`).join('')}
    <nav class="strip" aria-label="Folds">${NAMES.map((n, i) => `<button type="button" data-go="${i}" aria-label="${n}"><svg viewBox="0 0 10 48" preserveAspectRatio="none" aria-hidden="true"><path d="M0 ${i % 2 ? 13 : 5}L10 ${i % 2 ? 5 : 13}V${i % 2 ? 35 : 43}L0 ${i % 2 ? 43 : 35}Z"/></svg></button>`).join('')}</nav></div><div class="road"></div>`;

  const $ = s => scroller.querySelector(s), $$ = s => [...scroller.querySelectorAll(s)], stage = $('.stage'), cv = $('canvas'), chs = $$('.ch'), glide = makeGlide(scroller);
  const track = makeTrack(N, i => i === 4 ? 1.7 : i === N - 1 ? .8 : 1.15, () => 1.9); let W0 = 0, H0 = 0, dpr = 1, narrow = false, tall = false, models = null, fit = [], live = false, raf = 0, then = 0, pos = null, dirty = true, sig = '', chNow = 0;
  const x = { crush: 1, breath: 0, flap: -1, up: 0, fly: {} }; let crushTo = 1, breathing = !calm(), flapTo = -1, px = 0, py = 0, pxT = 0, pyT = 0;

  // ---------- WebGL ----------
  let gl = cv.getContext('webgl2', { antialias: true, alpha: false }), P, sun, topMap, vao, vb, inks = [], arts = [], artGL = []; const SM = coarse ? 1024 : 2048, ink = i => arts[i] === undefined ? arts[i] = inks[i]() : arts[i];
  function boot() {
    P = { paper: program(gl, VS, FS), floor: program(gl, FVS, FFS), depth: program(gl, `layout(location=0) in vec3 p;uniform mat4 vp;void main(){gl_Position=vp*vec4(p,1);}`, 'void main(){}') };
    sun = depthMap(gl, SM, true); topMap = depthMap(gl, 512, false); vao = gl.createVertexArray(); vb = gl.createBuffer(); gl.bindVertexArray(vao); gl.bindBuffer(gl.ARRAY_BUFFER, vb); gl.bufferData(gl.ARRAY_BUFFER, 9 * 6000 * 4, gl.DYNAMIC_DRAW);
    [[0, 3, 0], [1, 2, 12], [2, 4, 20]].forEach(([i, n, o]) => { gl.enableVertexAttribArray(i); gl.vertexAttribPointer(i, n, gl.FLOAT, false, 36, o); }); gl.enable(gl.DEPTH_TEST); artGL = []; miniGL.length = 0;
  }
  const art = i => artGL[i] ||= print(ink(i)), miniArt = i => miniGL[i] ||= print(mini(i));
  function print(from) {
    const t = gl.createTexture(), c = from || (() => { const q = document.createElement('canvas'); q.width = q.height = 1; return q; })(); gl.activeTexture(gl.TEXTURE2); gl.bindTexture(gl.TEXTURE_2D, t); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, c); gl.generateMipmap(gl.TEXTURE_2D);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE); const a = gl.getExtension('EXT_texture_filter_anisotropic'); if (a) gl.texParameterf(gl.TEXTURE_2D, a.TEXTURE_MAX_ANISOTROPY_EXT, 8); return t;
  }
  const out = new Out();
  function lens(s) {   // camera for "this many pixels to one unit, looking at `at`, which sits at cx, cy on screen"
    const D = Math.max(W0, H0) * 2.1 / s.px, a = s.yaw * Math.PI / 180, e = s.el * Math.PI / 180, b = [Math.sin(a) * Math.cos(e), Math.sin(e), Math.cos(a) * Math.cos(e)], eye = s.at.map((v, i) => v + b[i] * D), n = D * .3, k = n / D / s.px;
    return { eye, V: view(eye, s.at), P: persp(-s.cx * k, (W0 - s.cx) * k, -(H0 - s.cy) * k, s.cy * k, n, D * 3) };
  }
  // the seven small ones: how they hop, what they do when you reach for them, and where the plane is on its loop
  const kin = NAMES.map(() => ({ h: 0, v: 0, on: false, x: { crush: 1, breath: 0, flap: -1, up: 0, fly: {} } })), part = new Out(), segs = [], minis = [], miniGL = []; let homes = [], loop = null, fly = -1, flown = 0, wad = -1, wadK = 0, paper = 0, next = 0, seed = 1, clock = 0;
  const face = (i, p = paper) => i ? i : p ? N - 1 + p : 0, mini = i => { if (minis[i] === undefined) { const k = inkK; inkK = .34; minis[i] = inks[i](); inkK = k; } return minis[i]; };
  const flightAt = t => { const n = loop.length - 1, a = clamp(t) * n, i = Math.min(n - 1, Math.floor(a)), f = a - i, p = loop[i], q = loop[i + 1]; return [lerp(p[0], q[0], f), lerp(p[1], q[1], f)]; };
  function around(s) {   // add them to the scene; as the big sheet folds up, each one folds itself and slides in under it
    homes.forEach((m, j) => {
      const k = kin[m.i], g = s.f >= 1 ? 1 : smooth((s.f - .2 - j * .022) / .46); if (g < .004) return; const f = s.f >= 1 ? 1 : clamp((s.f - .6 - j * .012) / .3); let px0 = m.x, pz = m.z, y = Math.max(0, k.h) * .3 + (1 - f) * j * .005, turn = m.turn, size = lerp(Math.min(m.s, .42), m.s, smooth((f - .45) / .55)) * (1 + k.h * .07), tilt = k.h * .1; const o = k.x;
      if (m.i === 4) { let head = m.head, roll = 0, up = 0; if (fly >= 0) { const t = smoothish(fly), a = flightAt(t), b = flightAt(t + .012), c = flightAt(t + .05), h1 = Math.atan2(a[0] - b[0], a[1] - b[1]), h2 = Math.atan2(b[0] - c[0], b[1] - c[1]), w = Math.sin(Math.PI * clamp(fly)) ** .6; head = t > .985 ? m.head : h1; roll = clamp(Math.atan2(Math.sin(h2 - h1), Math.cos(h2 - h1)) * 1.5, -.75, .75) * w; px0 = a[0]; pz = a[1]; up = w * m.alt; } o.fly = { head, roll, pitch: 0, x: 0, y: -.74 + up / size, z: 0 }; turn = 0; }
      if (m.i === 2) o.breath = k.h > .02 ? clock * 2 : 0; if (m.i === 3) o.crush = 1 - clamp(k.h * 1.2); if (m.i === 5) o.bend = 62 - k.h * 26;
      part.n = 0; models[m.i](part, m.i === 6 ? f * (1 - Math.max(0, k.h) * .1) : m.i === 1 ? f * (1 - Math.max(0, k.h) * .16) : f, o); if (m.i === 5) { const a = (tall ? .85 : .3) * f, c = Math.cos(a), n = Math.sin(a); part.each((u, v, w) => [u, v * c + w * n, w * c - v * n + n * .5]).lift(); } const c = Math.cos(turn), n = Math.sin(turn), ct = Math.cos(tilt), st = Math.sin(tilt), X = px0 * g, Z = pz * g, from = out.n; if (from + part.n > 6000) return;
      part.each((a, b, d) => { const b1 = b * ct + d * st * .3, a1 = a * size, d1 = d * size; return [a1 * c + d1 * n + X, b1 * size + y * g, d1 * c - a1 * n + Z]; }); out.a.set(part.a.subarray(0, part.n * 9), from * 9); out.n += part.n; segs.push({ i: m.i, a: from, n: part.n, small: true, f: Math.max(f, .4) });
    });
  }
  const smoothish = t => { t = clamp(t); return t < .16 ? t * t / .32 / .84 * 1 : t > .84 ? 1 - (1 - t) * (1 - t) / .32 / .84 : (t - .08) / .84; };
  function build(s) {
    out.n = 0; segs.length = 0; if (s.i === 0 && wadK > .001) { part.n = 0; models[0](part, s.f, x); crumple(out, part, tall ? 3 : 4, tall ? 4 : 3, wadK, seed); const h = Math.sin(Math.PI * clamp(wad / 1.05)) * .7, a = 6.2832 * smooth((wad - .16) / 1.05), c = Math.cos(a), n = Math.sin(a); out.each((u, v, w) => [u * c + w * n, v + h * wadK, w * c - u * n]); } else models[s.i](out, s.f, x);
    const under = s.i || s.f >= 1 ? 0 : .07 * smooth((.8 - s.f) / .2) * smooth((s.f - .1) / .15); if (under) out.each((a, b, c) => [a, b + under, c]);   // room for the small ones to slide in beneath
    if (s.y) out.each((a, b, c) => [a, b + s.y, c]); const cut = s.i || wadK < .001 ? 0 : 3 * Math.round(out.n / 3 * clamp((wad - .5) / .32)); if (cut) segs.push({ i: 0, a: 0, n: cut, f: s.f, paper: next }); if (cut < out.n) segs.push({ i: s.i, a: cut, n: out.n - cut, f: s.f }); if (s.i === 0 && s.f > .2) around(s);
  }
  function render(s) {
    build(s); const { eye, V, P: Pm } = lens(s), vp = mul(Pm, V), b = out.box();
    if (!gl) return paint(vp, eye, s);
    if (gl.isContextLost()) return; const c = [(b[0] + b[3]) / 2, (b[1] + b[4]) / 2, (b[2] + b[5]) / 2], r = Math.hypot(b[3] - b[0], b[4], b[5] - b[2]) / 2 + .15, S = norm(s.sun), lvp = mul(ortho(-r, r, -r, r, .1, 40), view(c.map((v, i) => v + S[i] * 15), c)), w = Math.max(b[3] - b[0], b[5] - b[2]) + .3, h = b[4] + .02;
    const tv = mul(ortho(-w / 2, w / 2, w / 2, -w / 2, 0, h), view([c[0], h, c[2]], [c[0], 0, c[2]], [0, 0, -1]));
    gl.bindVertexArray(vao); gl.bindBuffer(gl.ARRAY_BUFFER, vb); gl.bufferSubData(gl.ARRAY_BUFFER, 0, out.a, 0, out.n * 9); gl.useProgram(P.depth.p);
    for (const [m, mat] of [[sun, lvp], [topMap, tv]]) { m.bind(); gl.uniformMatrix4fv(P.depth.u.vp, false, mat); gl.drawArrays(gl.TRIANGLES, 0, out.n); } gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    gl.viewport(0, 0, cv.width, cv.height); const g = lin(BG); gl.clearColor(...[1, 3, 5].map(i => parseInt(BG.slice(i, i + 2), 16) / 255), 1); gl.clear(gl.DEPTH_BUFFER_BIT | gl.COLOR_BUFFER_BIT);
    for (const pr of [P.paper, P.floor]) {
      const u = pr.u; gl.useProgram(pr.p); tex(gl, 0, sun.t, u.sh); tex(gl, 1, topMap.t, u.top); gl.uniformMatrix4fv(u.vp, false, vp); gl.uniformMatrix4fv(u.lvp, false, lvp); gl.uniform3fv(u.sun, S); gl.uniform4f(u.tb, c[0], c[2], w, h); gl.uniform1f(u.texel, Math.min(1, 2.7 / r) / SM);
      if (pr === P.paper) { gl.uniform3fv(u.eye, eye); gl.uniform3fv(u.red, lin(R)); gl.uniform1f(u.lum, LUM); for (const g of segs) { const has = g.small ? mini(g.i) : ink(face(g.i, g.paper)); tex(gl, 2, g.small ? miniArt(g.i) : art(face(g.i, g.paper)), u.art); gl.uniform1f(u.ink, has ? smooth((g.f - .12) / .25) : 0); gl.drawArrays(gl.TRIANGLES, g.a, g.n); } }
      else { gl.uniform3fv(u.at, s.at); gl.uniform1f(u.far, Math.hypot(W0, H0) / s.px * 4); gl.uniform3fv(u.g, g); gl.uniform3f(u.zone, c[0] - S[0] / S[1] * h * .5, c[2] - S[2] / S[1] * h * .5, Math.hypot(b[3] - b[0], b[5] - b[2]) / 2 + .75 + Math.hypot(S[0], S[2]) / S[1] * h * .5); gl.drawArrays(gl.TRIANGLES, 0, 3); }
    }
  }
  function paint(vp, eye, s) {   // no WebGL: the same paper on a plain canvas, back to front, with its prints and one flat shadow
    const c = cv.getContext('2d'); if (!c) return; c.setTransform(1, 0, 0, 1, 0, 0); c.fillStyle = BG; c.fillRect(0, 0, cv.width, cv.height); const T = [], sun = norm(s.sun);
    const at = p => { const w = vp[3] * p[0] + vp[7] * p[1] + vp[11] * p[2] + vp[15]; return [((vp[0] * p[0] + vp[4] * p[1] + vp[8] * p[2] + vp[12]) / w * .5 + .5) * cv.width, (.5 - (vp[1] * p[0] + vp[5] * p[1] + vp[9] * p[2] + vp[13]) / w * .5) * cv.height, w]; };
    const trace = q => { c.moveTo(q[0][0], q[0][1]); c.lineTo(q[1][0], q[1][1]); c.lineTo(q[2][0], q[2][1]); c.closePath(); }, turn = q => (q[1][0] - q[0][0]) * (q[2][1] - q[0][1]) - (q[2][0] - q[0][0]) * (q[1][1] - q[0][1]);
    c.beginPath();
    for (const sg of segs) for (let A = sg.small ? mini(sg.i) : ink(face(sg.i, sg.paper)), i = sg.a; i < sg.a + sg.n; i += 3) {
      const P3 = [0, 1, 2].map(k => { const o = (i + k) * 9; return [out.a[o], out.a[o + 1], out.a[o + 2]]; }), q = P3.map(at), n = norm(cross(P3[1].map((v, k) => v - P3[0][k]), P3[2].map((v, k) => v - P3[0][k]))), fr = n.reduce((t, v, k) => t + v * (eye[k] - P3[0][k]), 0) > 0, o = i * 9, f = P3.map(p => at([p[0] - sun[0] * p[1] / sun[1], 0, p[2] - sun[2] * p[1] / sun[1]])); trace(turn(f) < 0 ? [f[0], f[2], f[1]] : f);
      const lit = Math.abs(n[0] * sun[0] + n[1] * sun[1] + n[2] * sun[2]); T.push({ q, A, d: q[0][2] + q[1][2] + q[2][2], red: out.a[o + (fr ? 5 : 6)] > .5, l: .7 + .3 * lit, uv: fr && A && out.a[o + 7] > .5 && [0, 1, 2].map(k => [out.a[o + k * 9 + 3] * A.width, out.a[o + k * 9 + 4] * A.height]) });
    }
    c.fillStyle = 'rgba(60,80,120,.38)'; c.fill();
    T.sort((a, b) => b.d - a.d).forEach(({ q, A, red, l, uv }) => {
      c.beginPath(); trace(q); c.fillStyle = c.strokeStyle = red ? `rgb(${240 * l},${62 * l},${36 * l})` : `rgb(${255 * l},${255 * l},${255 * l})`; c.lineWidth = 1; c.fill(); c.stroke(); if (!uv || s.f < .3) return;
      const [[u0, v0], [u1, v1], [u2, v2]] = uv, d = (u1 - u0) * (v2 - v0) - (u2 - u0) * (v1 - v0); if (Math.abs(d) < 1) return; const m = [0, 1].map(k => { const a = q[1][k] - q[0][k], b = q[2][k] - q[0][k]; return [(a * (v2 - v0) - b * (v1 - v0)) / d, (b * (u1 - u0) - a * (u2 - u0)) / d]; });
      c.save(); c.beginPath(); trace(q); c.clip(); c.transform(m[0][0], m[1][0], m[0][1], m[1][1], q[0][0] - m[0][0] * u0 - m[0][1] * v0, q[0][1] - m[1][0] * u0 - m[1][1] * v0); c.globalAlpha = clamp((s.f - .3) / .2); c.drawImage(A, 0, 0); c.restore();
    });
  }

  const cam = i => tall && i < 2 ? [i ? CAM[i][0] : -5, 71] : CAM[i];
  // ---------- where the paper sits for each stop ----------
  // if the device can't keep up, draw fewer pixels rather than fewer frames
  let q = 1, slow = 0, drawn = 0, still = false, lull = 0, warm = 0, was = 0;   // still: nothing has moved for a moment, so draw it once at full sharpness
  const size = () => { dpr = Math.min(devicePixelRatio || 1, 2, Math.sqrt((coarse ? 1.9e6 : 4e6) / (W0 * H0))) * (still ? 1 : q); cv.width = Math.round(W0 * dpr); cv.height = Math.round(H0 * dpr); dirty = true; };
  const pace = ms => { if (warm < 24) { warm++; drawn = 0; return; } const y = scroller.scrollTop; if (y !== was) { was = y; lull = 0; } if (!drawn) { lull += ms; if (q < 1 && !still && lull > 240) { still = true; size(); } return; } lull = 0; drawn = 0; if (still || ms > 400) return; slow = ms > 30 ? slow + 1 : Math.max(0, slow - 2); if (slow > 7 && q > (chNow ? .62 : .7)) { q *= .82; slow = 0; size(); } };
  function plan() {
    if (H0 && W0 === scroller.clientWidth && H0 === scroller.clientHeight) return; const wasH = H0; W0 = scroller.clientWidth; H0 = scroller.clientHeight; if (!W0 || !H0) return; size();
    narrow = W0 < 600 || W0 / H0 < 1.12; stage.classList.toggle('narrow', narrow); stage.classList.toggle('short', H0 < 480); stage.classList.toggle('nogl', !gl); stage.style.setProperty('--m', (narrow ? 20 : clamp(W0 * .033, 24, 60)) + 'px'); const up = W0 / H0 < .95;
    if (!models || up !== tall) { tall = up; models = makeAll(tall); inkK = clamp(Math.max(W0, H0 * .6) * Math.min(devicePixelRatio || 1, 2) / 1700, .5, 1); inks = makeArt(data, tall); arts = []; minis.length = 0; for (const l of [artGL, miniGL]) { l.forEach(t => t && gl.deleteTexture(t)); l.length = 0; } }
    const mo = (e, k) => { const r = e.getBoundingClientRect(), s = stage.getBoundingClientRect(); return { left: r.left - s.left, right: r.right - s.left, top: r.top - s.top }[k]; };
    fit = NAMES.map((_, i) => {
      const c = chs[i], t = c.querySelector('.tx,.four,.city.a'), t2 = c.querySelector('.city.b'), hd = narrow ? 122 : 78; let l = narrow ? 14 : 34, r = W0 - l, T = i || narrow ? hd : 62, b = H0 - (narrow ? 24 : 34);
      if (t && (narrow || i === 4 || i === 5)) b = Math.min(mo(t, 'top'), t2 ? mo(t2, 'top') : 1e9) - 18; else if (t) t.classList.contains('r') ? r = mo(t, 'left') - 34 : l = mo(t, 'right') + 40; if (!i) [l, r, T, b] = open0();
      const [yaw, el] = cam(i), a = yaw * Math.PI / 180, e = el * Math.PI / 180; out.n = 0; models[i](out, 1, { ...x, crush: 1, fly: {}, up: 0 }); let u0 = 1e9, u1 = -1e9, v0 = 1e9, v1 = -1e9; const bb = out.box(), at = [(bb[0] + bb[3]) / 2, (bb[1] + bb[4]) / 2, (bb[2] + bb[5]) / 2];
      for (let k = 0; k < out.n; k++) { const q = [0, 1, 2].map(j => out.a[k * 9 + j] - at[j]), u = q[0] * Math.cos(a) - q[2] * Math.sin(a), v = -(q[1] * Math.cos(e) - (q[0] * Math.sin(a) + q[2] * Math.cos(a)) * Math.sin(e)); u0 = Math.min(u0, u); u1 = Math.max(u1, u); v0 = Math.min(v0, v); v1 = Math.max(v1, v); }
      const big = i === 4 ? (narrow ? .66 : .74) : i === 1 ? .96 : .93, s = Math.min((r - l) / (u1 - u0), Math.max(90, b - T) / (v1 - v0), i === 3 ? 520 : i === 7 ? 480 : 1e9) * big;
      return { px: s, cx: (l + r) / 2 - (u0 + u1) / 2 * s, cy: (T + b) / 2 - (v0 + v1) / 2 * s, at, l, r, t: T, b };
    });
    arrange(); $('.road').style.height = track.total * H0 + 'px'; if (wasH && pos !== null) scroller.scrollTop = pos * H0; dirty = true;
  }

  const unitPx = () => tall ? Math.min(W0 * .235, H0 * .108) : Math.min(W0 * .1, H0 * .165), rows = () => { const u = unitPx(); return [Math.max(H0 * .218, 116 + u * .62), Math.min(H0 * .805, H0 - 98 - u * .5)]; };   // on phones: one row of paper above the sheet, one below
  const open0 = () => tall ? [W0 * .06, W0 * .94, rows()[0] + unitPx() * .5 + 14, rows()[1] - unitPx() * .42] : [W0 * .215, W0 * .785, Math.max(66, H0 * .1), H0 * (H0 < 480 ? .86 : .865)];
  // turn each place on screen into a place on the table, and lay a button over every paper thing
  function arrange() {
    const s = { ...fit[0], yaw: cam(0)[0], el: cam(0)[1] }, { eye, V, P: Pm } = lens(s), D = Math.max(W0, H0) * 2.1 / s.px, n = D * .3, k = n / D / s.px, set = tall ? 'tall' : 'wide';
    const table = (fx, fy) => { const a = (fx * W0 - s.cx) * k, b = (s.cy - fy * H0) * k, d = [0, 1, 2].map(j => a * V[j * 4] + b * V[j * 4 + 1] - n * V[j * 4 + 2]), t = -eye[1] / d[1]; return [eye[0] + d[0] * t, eye[2] + d[2] * t]; };
    const unit = unitPx() / s.px, pts = LOOP[set].map((p, i) => table(p[0], tall && !i ? rows()[1] / H0 : p[1])), m = pts.length; loop = [];
    for (let i = 0; i < m; i++) for (let j = 0; j < 24; j++) { const [a, b, c, d] = [-1, 0, 1, 2].map(q => pts[(i + q + m) % m]), t = j / 24; loop.push([0, 1].map(q => .5 * (2 * b[q] + (c[q] - a[q]) * t + (2 * a[q] - 5 * b[q] + 4 * c[q] - d[q]) * t * t + (3 * b[q] - a[q] - 3 * c[q] + d[q]) * t * t * t))); } loop.push(loop[0]);
    const L = [0]; loop.forEach((p, i) => i && L.push(L[i - 1] + Math.hypot(p[0] - loop[i - 1][0], p[1] - loop[i - 1][1]))); const even = []; for (let i = 0, j = 0; i <= 200; i++) { const w = L.at(-1) * i / 200; while (j < loop.length - 2 && L[j + 1] < w) j++; const f = (w - L[j]) / (L[j + 1] - L[j] || 1); even.push([lerp(loop[j][0], loop[j + 1][0], f), lerp(loop[j][1], loop[j + 1][1], f)]); } loop = even;
    homes = KIN[set].map(([i, fx, fy, z, turn]) => { const [a, b] = table(fx, tall ? rows()[fy < .5 ? 0 : 1] / H0 + fy - (fy < .5 ? .218 : .805) : fy); return { i, x: a, z: b, s: unit * z, turn: turn * Math.PI / 180, head: Math.atan2(loop[0][0] - loop[3][0], loop[0][1] - loop[3][1]), alt: 1.1 }; });
    const M = mul(Pm, V), keep = fly; fly = -1; out.n = 0; segs.length = 0; const was = kin.map(q => q.h); kin.forEach(q => { q.h = 0; }); around({ f: 1 }); kin.forEach((q, i) => { q.h = was[i]; }); fly = keep;
    const at = []; segs.forEach(g => { let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9; for (let i = g.a; i < g.a + g.n; i++) { const p = out.a.subarray(i * 9, i * 9 + 3), w = M[3] * p[0] + M[7] * p[1] + M[11] * p[2] + M[15], u = ((M[0] * p[0] + M[4] * p[1] + M[8] * p[2] + M[12]) / w * .5 + .5) * W0, v = (.5 - (M[1] * p[0] + M[5] * p[1] + M[9] * p[2] + M[13]) / w * .5) * H0; x0 = Math.min(x0, u); x1 = Math.max(x1, u); y0 = Math.min(y0, v); y1 = Math.max(y1, v); } at.push({ i: g.i, x0, x1, y0, y1 }); });
    if (tall) for (const row of [at.filter(a => a.y0 < H0 / 2), at.filter(a => a.y0 >= H0 / 2)]) { const y = Math.max(...row.map(a => a.y1)); row.forEach(a => { a.y1 = y; }); }
    at.forEach(({ i, x0, x1, y0, y1 }) => { $(`[data-kin="${i}"]`).style.cssText = `left:${x0.toFixed(1)}px;top:${y0.toFixed(1)}px;width:${(x1 - x0).toFixed(1)}px;height:${(y1 - y0).toFixed(1)}px`; });
  }

  // ---------- one frame ----------
  function state() {
    const r = track.read(pos), hop = calm(), t = hop ? (r.t > .5 ? 1 : 0) : r.t, c = hop && t ? r.i + 1 : r.i, go = hop ? 0 : t; chNow = go > .5 ? c + 1 : c;
    const A = fit[c], B = fit[Math.min(N - 1, c + 1)], k = smooth(go), small = Math.min(W0, H0) * (narrow ? .34 : .24), i = go < .5 ? c : c + 1; let f = go < .5 ? 1 - go / .47 : (go - .53) / .47; f = clamp(f); 
    const away = 1 - f, fold = Math.sin(Math.PI * clamp(go)), nx = lerp(cam(c)[0], cam(Math.min(N - 1, c + 1))[0], k), S = [0, 1, 2].map(j => lerp(SUN[c][j], SUN[Math.min(N - 1, c + 1)][j], k)), me2 = go < .5 ? A : B, q = smooth(away);
    const s = { i, f, px: Math.exp(lerp(Math.log(me2.px), Math.log(small), q)), cx: lerp(me2.cx, W0 / 2, q), cy: lerp(me2.cy, H0 * (narrow ? .46 : .54), q), at: me2.at.map(v => v * (1 - q)), yaw: nx + px * 5, el: clamp(lerp(cam(c)[1], cam(Math.min(N - 1, c + 1))[1], k) + fold * 6 - py * 3, 12, 82), sun: c || go > .5 ? S : [S[0] + px * .7 * f, S[1], S[2] + py * .5 * f], y: Math.max(0, 1 - Math.abs(go - .5) / .1) ** .6 * .3 * (go > 0 ? 1 : 0), r, go, c };
    if (i === 4) { const h = go ? (go < .5 ? 1 : 0) : r.hold, u = lerp(-1, 1, smooth(h)), F = fit[4], span = (F.r - F.l) * .5 / F.px, w = Math.max(.12, span - 1.3); Object.assign(x.fly, { head: -1.02 - .16 * u, pitch: .2 - .06 * u, roll: Math.sin(h * Math.PI * 2) * .28, x: u * w, z: -u * Math.min(.55, (F.b - F.t) / F.px * .16), y: h * .5 }); }
    return s;
  }
  let last = {};
  function draw() {
    const s = state(), key = [s.i, s.f.toFixed(4), s.px.toFixed(2), s.cx.toFixed(1), s.yaw.toFixed(2), s.el.toFixed(2), s.y.toFixed(3), s.i === 2 ? x.breath.toFixed(3) : '', s.i === 3 ? x.crush.toFixed(3) : '', s.i === 4 ? (x.fly.x || 0).toFixed(3) + (x.fly.roll || 0).toFixed(3) : '', s.i === 6 ? x.flap + x.up.toFixed(3) : ''].join();
    if (key !== sig || dirty) { if (still && key !== sig) { still = false; size(); } sig = key; dirty = false; drawn = 1; render(s); }
    const on = s.go > .5 ? s.c + 1 : s.c, v = !s.go ? 1 : s.go < .5 ? clamp(1 - s.go * 6) : clamp(1 - (1 - s.go) * 6);
    if (last.on !== on || last.v !== v) { chs.forEach((c, i) => { const o = i === on ? v : 0; c.style.visibility = o > 0 ? 'visible' : 'hidden'; if (i === on) { c.style.opacity = o; c.style.transform = `translateY(${(1 - v) * (s.go < .5 ? -40 : 40)}px)`; } }); if (last.on !== on) $$('[data-go]').forEach(b => +b.dataset.go === on ? b.setAttribute('aria-current', 'true') : b.removeAttribute('aria-current')); last = { on, v }; }
    return s;
  }
  let idle = 0;
  function frame(now) {
    if (!live) return; raf = requestAnimationFrame(frame); pace(now - then); const dt = Math.min(.05, (now - then) / 1000 || .016); then = now; const goal = scroller.scrollTop / H0, d = goal - pos; pos = Math.abs(d) < .0004 || calm() ? goal : pos + d * (1 - Math.exp(-dt * 8));
    const to = (a, b, k) => calm() || Math.abs(b - a) < .0015 ? b : a + (b - a) * (1 - Math.exp(-dt * k)); px = to(px, calm() ? 0 : pxT, 4); py = to(py, calm() ? 0 : pyT, 4); x.crush = to(x.crush, crushTo, 7);
    if (breathing && chNow === 2 && !calm()) x.breath += dt; if (x.flap !== flapTo && x.up > 0) x.up = to(x.up, 0, 14); else { if (x.flap !== flapTo) x.flap = flapTo; x.up = to(x.up, flapTo < 0 ? 0 : 1, 7); } if (pos < 1.15 + 1.9) opening(dt); draw();
  }
  // the opening scene: hops, the plane, the crumple
  function opening(dt) {
    const here = chNow === 0; clock += dt;
    kin.forEach(k => { const go = here && k.on ? 1 : 0; if (calm()) { k.h = 0; return; } if (!go && Math.abs(k.h) < .002 && Math.abs(k.v) < .01) { if (k.h) { k.h = k.v = 0; dirty = true; } return; } for (let i = 0; i < 2; i++) { k.v += ((go - k.h) * 210 - k.v * 15) * dt / 2; k.h += k.v * dt / 2; } dirty = true; });
    if (fly >= 0) { fly += dt / (tall ? 6.5 : 7.5); dirty = true; if (fly >= 1) { fly = -1; flown = clock; } } else if (here && !calm() && !document.hidden && pos < .3 && clock - flown > (flown ? 15 : ahead >= N ? 1.6 : 5)) fly = 0;   // the first flight waits until the next pages are printed
    if (wad >= 0) { wad += dt; const a = clamp(wad / .5), b = clamp((wad - .78) / 1.15); if (wad > .82 && paper !== next) { paper = next; const o = OPENS[paper]; $('[data-opened]').textContent = o ? o.join(' ') : 'The first sheet again.'; } wadK = b ? (1 - b) ** 3.2 : a * a * (3 - 2 * a); dirty = true; if (b >= 1) { wad = -1; wadK = 0; } }
  }
  const squash = () => { if (wad >= 0 && wad < 1.1 || chNow) return; next = (paper + 1) % 3; if (calm()) { paper = next; dirty = true; const o = OPENS[paper]; $('[data-opened]').textContent = o ? o.join(' ') : ''; return; } wad = 0; seed++; };
  const goto = i => glide.to(track.mid(i) * H0);

  // ---------- things you can touch ----------
  const used = s => [invoice, xray, belt].filter(p => p.tools.includes(s)).map(p => p.title), flap = i => { flapTo = flapTo === i ? -1 : i; $$('[data-flap]').forEach(b => b.setAttribute('aria-pressed', +b.dataset.flap === flapTo)); const u = flapTo < 0 ? 0 : used(FLAPS[flapTo]); $('.say').textContent = flapTo < 0 ? 'Four for computer vision, four for AI agents. Lift one to see where I used it.' : u.length ? `I used ${FLAPS[flapTo]} in ${u.join(' and ')}.` : `${FLAPS[flapTo]} is part of my AI agent work at Infosys.`; };
  stage.addEventListener('pointermove', e => { if (e.pointerType === 'mouse') { pxT = e.clientX / W0 - .5; pyT = e.clientY / H0 - .5; } }, { passive: true }); stage.addEventListener('pointerleave', () => { pxT = pyT = 0; });
  const flapAt = e => { const s = state(); if (s.i !== 6 || s.f < 1 || !out.mid) return -1; const { V, P: Pm } = lens(s), m = mul(Pm, V), r = cv.getBoundingClientRect(); let hit = -1, best = s.px * .2; out.mid.forEach((p, i) => { const w = m[3] * p[0] + m[7] * p[1] + m[11] * p[2] + m[15], a = ((m[0] * p[0] + m[4] * p[1] + m[8] * p[2] + m[12]) / w * .5 + .5) * W0, b = (.5 - (m[1] * p[0] + m[5] * p[1] + m[9] * p[2] + m[13]) / w * .5) * H0, d = Math.hypot(a - e.clientX + r.left, b - e.clientY + r.top); if (d < best) { best = d; hit = i; } }); return hit; };
  for (const b of $$('[data-kin]')) { const k = kin[+b.dataset.kin], set = on => () => { k.on = on; if (on && b.dataset.kin === '4' && fly < 0 && !calm()) fly = 0; }; b.addEventListener('pointerenter', e => e.pointerType === 'mouse' && set(true)()); b.addEventListener('pointerleave', set(false)); b.addEventListener('focus', () => b.matches(':focus-visible') && set(true)()); b.addEventListener('blur', set(false)); }
  cv.addEventListener('click', e => { if (chNow === 0) return squash(); const i = flapAt(e); if (i >= 0) flap(i); else if (chNow === 3 && e.clientX > W0 * .4) $('[data-do=crush]').click(); });
  cv.addEventListener('pointermove', e => { cv.style.cursor = !chNow || chNow === 6 && flapAt(e) >= 0 ? 'pointer' : ''; });
  scroller.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return; if (b.dataset.go) return goto(+b.dataset.go); if (b.dataset.kin) return goto(+b.dataset.kin); if (b.dataset.flap) return flap(+b.dataset.flap);
    ({ copy: () => copyText(b, me.email), cv: resume, top: () => goto(0), crumple: squash, crush: () => { crushTo = crushTo ? 0 : 1; b.textContent = crushTo ? 'Mend the corner' : 'Crush it again'; }, breath: () => { breathing = !breathing; b.textContent = breathing ? 'Hold your breath' : 'Breathe again'; } })[b.dataset.do]?.();
  });
  root.addEventListener('keydown', e => { const d = { ArrowRight: 1, PageDown: 1, ArrowLeft: -1, PageUp: -1 }[e.key]; if (d) { e.preventDefault(); goto(clamp(chNow + d, 0, N - 1)); } });
  cv.addEventListener('webglcontextlost', e => e.preventDefault()); cv.addEventListener('webglcontextrestored', () => { boot(); dirty = true; });
  if (gl) try { boot(); } catch (e) { console.warn(e); gl = null; } if (calm()) $('[data-do=breath]').remove();
  // print the next pages while nothing else is going on
  let ahead = 1; const soon = () => { if (ahead >= N + 2) return; if (live && !drawn) { if (gl && !gl.isContextLost()) art(ahead); else ink(ahead); ahead++; } setTimeout(() => quiet(soon), live ? 160 : 900); };
  const ro = new ResizeObserver(() => { if (live) { plan(); draw(); } });
  return {
    start() { live = true; plan(); if (pos === null) pos = scroller.scrollTop / H0; warm = 0; then = performance.now(); draw(); ro.observe(scroller); cancelAnimationFrame(raf); raf = requestAnimationFrame(frame); if (ahead === 1) setTimeout(() => quiet(soon), 900); },
    stop() { live = false; cancelAnimationFrame(raf); glide.stop(); ro.disconnect(); },
    // the sheet as it lies on screen: its print, and its four corners. The way in uses this to land the paper exactly.
    sheet() { if (pos > .05 || !models) return null; const s = state(); out.n = 0; models[0](out, 1, x); const { V, P: Pm } = lens(s), m = mul(Pm, V), b = out.box(), y = (b[1] + b[4]) / 2, at = (a, c) => { const w = m[3] * a + m[7] * y + m[11] * c + m[15]; return [((m[0] * a + m[4] * y + m[8] * c + m[12]) / w * .5 + .5) * W0, (.5 - (m[1] * a + m[5] * y + m[9] * c + m[13]) / w * .5) * H0]; }; return { art: ink(face(0)), quad: [at(b[0], b[2]), at(b[3], b[2]), at(b[3], b[5]), at(b[0], b[5])] }; },
    goto: i => { scroller.scrollTop = track.mid(i) * H0; }, flap, stops: () => track.at.map((_, i) => track.mid(i)),
  };
}
