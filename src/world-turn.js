// Two sides. One solid block per subject, with a different reading on each side. One switch turns it; scrolling brings the next.
import { clamp, lerp, smooth, calm, makeGlide, makeTrack, copyText, quiet, coarse, disclose } from './util.js';
import { icon } from './icons.js';
import { mul, view, ortho, lin, program, depthMap, tex, norm, cross } from './gl.js';
const K = '#14141F', R = '#E8391F', B = '#2536C9', Y = '#F6B93B', W = '#FFFFFF', G = '#0B7A4B', L = '#9CD0FF', RD = '#D42F16';

// ---------- the pictures cut through the block ----------
const word = txt => c => {
  c.font = "900 condensed 600px Anybody,'Arial Black',sans-serif"; const ws = [...txt].map(h => c.measureText(h)), gap = 26; let x = 0; const at = ws.map(m => { const q = x; x += m.width + gap; return q; });
  const l = -ws[0].actualBoundingBoxLeft, last = ws.length - 1, r = at[last] + ws[last].actualBoundingBoxRight, a = Math.max(...ws.map(m => m.actualBoundingBoxAscent)), d = Math.max(...ws.map(m => m.actualBoundingBoxDescent));
  c.scale(c.canvas.width / (r - l), c.canvas.height / (a + d)); c.translate(-l, a); [...txt].forEach((h, i) => c.fillText(h, at[i], 0));
};
const boxed = (x, y, w, h, fn) => c => { c.scale(c.canvas.width / w, c.canvas.height / h); c.translate(-x, -y); fn(c, d => c.fill(new Path2D(d)), (d, q) => { c.globalCompositeOperation = 'destination-out'; c.lineWidth = q; c.stroke(new Path2D(d)); c.globalCompositeOperation = 'source-over'; }); };
const cutOut = (c, d) => { c.globalCompositeOperation = 'destination-out'; c.fill(new Path2D(d)); c.globalCompositeOperation = 'source-over'; };
const lungs = bad => boxed(44, 30, 112, 120, (c, f, cut) => {
  f('M88 58C76 50 62 66 55 92C49 114 47 136 52 146C56 152 70 146 84 141C91 138 92 130 92 118V74C92 66 91 61 88 58ZM112 58C124 50 138 66 145 92C151 114 153 136 148 146C144 152 130 146 118 143C112 140 114 128 109 118C107 110 108 98 108 86V74C108 66 109 61 112 58Z'); f('M97 30H103V78H97Z');
  c.lineWidth = 7; c.stroke(new Path2D('M100 66L86 80M100 66L114 80'));
  for (let i = 0; i < 7; i++) { const y = 68 + i * 12, w = 30 + Math.min(i, 3) * 5.5; cut(`M95 ${y}C${95 - w * .5} ${y - 8} ${95 - w} ${y - 2} ${89 - w} ${y + 13}M105 ${y}C${105 + w * .5} ${y - 8} ${105 + w} ${y - 2} ${111 + w} ${y + 13}`, 2.6); }
  if (bad) { cutOut(c, 'M120 100C128 94 142 98 160 100V150H122C112 140 114 128 116 122C110 116 112 106 120 100Z'); f('M126 108C132 104 140 108 143 114C149 118 150 126 147 132C147 141 138 143 132 140C125 141 121 135 122 128C118 121 121 112 126 108Z'); }
});
const q3 = (s, t, h = 0) => `${24 + s * 78 + t * 78} ${70 + s * 37 - t * 37 + h * 80}`, pg = ps => 'M' + ps.join('L') + 'Z';
const crate = bad => boxed(24, 33, 156, 154, (c, f, cut) => {
  const c1 = q3(.62, 0), c5 = q3(1, .44);
  if (!bad) { f(pg([q3(0, 0), q3(0, 1), q3(1, 1), q3(1, 0)])); f(pg([q3(0, 0), q3(1, 0), q3(1, 0, 1), q3(0, 0, 1)])); f(pg([q3(1, 0), q3(1, 1), q3(1, 1, 1), q3(1, 0, 1)])); }
  else { f(pg([q3(0, 0), q3(0, 1), q3(1, 1), c5, '112 96', '100 88', '86 92', c1])); f(pg([q3(0, 0), c1, '80 116', '92 128', '98 146', q3(1, 0, 1), q3(0, 0, 1)])); f(pg([c5, q3(1, 1), q3(1, 1, 1), q3(1, 0, 1), '106 146', '112 130', '126 122'])); }
  cut(`M${q3(0, 0)}L${q3(1, 0)}M${q3(1, 0)}L${q3(1, 1)}M${q3(1, 0)}L${q3(1, 0, 1)}`, 3.4); cutOut(c, pg([q3(0, .42), q3(0, .58), q3(1.02, .58), q3(1.02, .42)]) + pg([q3(.14, 0, .46), q3(.56, 0, .46), q3(.56, 0, .8), q3(.14, 0, .8)]));
});
// draw, width, height, colour: two for every chapter
const IMG = [[word('SHIVANSHU'), 12, 6.4, R], [word('KAUSHIK'), 12, 6.4, B], [word('AGREED'), 11, 5.8, W], [word('BILLED'), 11, 5.8, B], [lungs(0), 7.6, 7.8, W], [lungs(1), 7.6, 7.8, R], [crate(0), 7.6, 7.4, B], [crate(1), 7.6, 7.4, R],
  [word('MYSURU'), 11, 5.8, W], [word('NOIDA'), 11, 5.8, R], [word('UPES'), 9.4, 6, W], [word('IBM'), 9.4, 6, Y], [word('VISION'), 11, 5.8, R], [word('AGENTS'), 11, 5.8, B], [word('REACH'), 10, 6, B], [word('ME'), 10, 6, R]];
const GROUND = [[Y, W, K], [RD, Y, W], [B, L, W], [W, Y, K], [G, Y, W], [RD, B, W], [L, W, K], [Y, W, K]];   // floor, tops, ink
const NAMES = ['Start', 'Invoices', 'X-rays', 'Parcels', 'Infosys', 'Study', 'Skills', 'Contact'], CH = NAMES.length, ICONS = ['sheet', 'invoice', 'xray', 'parcel', 'route', 'study', 'skills', 'letter'];
const REST = 17, TAPS = coarse ? 7 : 12;   // how far the block is turned when you look at a side, so it still reads as solid

function trace(i) {   // picture -> for each row, where it starts and stops
  const w = 1200, h = 560, c = new OffscreenCanvas(w, h).getContext('2d', { willReadFrequently: true }); c.fillStyle = c.strokeStyle = '#000'; IMG[i][0](c);
  const d = c.getImageData(0, 0, w, h).data, rows = [];
  for (let y = 0; y < h; y++) {
    const e = []; let p = 0;
    for (let x = 0; x <= w; x++) { const a = x < w ? d[(y * w + x) * 4 + 3] : 0; if ((a > 127) !== (p > 127)) e.push(((a > 127 ? x + (127 - p) / (a - p) - .5 : x - .5 + (p - 127) / (p - a))) / w); p = a; }
    for (let k = e.length - 2; k >= 0; k -= 2) if (e[k + 1] - e[k] < .0016) e.splice(k, 2);
    rows.push(e);
  }
  for (let y = 0; y < h; y++) if (!rows[y].length) { let n = 1; while (n < h && !rows[y - n]?.length && !rows[y + n]?.length) n++; rows[y] = rows[y - n]?.length ? rows[y - n] : rows[y + n] || [.4, .6]; }
  return rows;
}
const traced = [];
function carve(k) {   // two pictures -> the one solid that casts both
  const A = traced[k] ||= trace(k), Bm = traced[k + 1] ||= trace(k + 1), H = A.length, [, wa, ha] = IMG[k], [, wb, hb] = IMG[k + 1], hh = (ha + hb) / 2, bands = [];
  const eps = .0008; let r = 0;
  // the same stroke one row further on, if it neither splits nor joins
  const next = (E, row, i, to) => { const p = E[row], q = E[to]; if (!q) return -1; let hit = -1, c = 0; for (let j = 0; j < q.length; j += 2) if (q[j] < p[i + 1] && q[j + 1] > p[i]) { hit = j; c++; } if (c !== 1) return -1; c = 0; for (let j = 0; j < p.length; j += 2) if (p[j] < q[hit + 1] && p[j + 1] > q[hit]) c++; return c === 1 ? hit : -1; };
  const half = (E, m, q, cut) => { if (!cut) return E[m]; const o = E[m].slice(); for (let i = 0; i < o.length; i += 2) { const j = next(E, m, i, q); if (j >= 0) { o[i] = (o[i] + E[q][j]) / 2; o[i + 1] = (o[i + 1] + E[q][j + 1]) / 2; } } return o; };
  const slope = (E, row) => { const o = []; for (let i = 0; i < E[row].length; i += 2) { let u = row, d = row, a = i, b = i; for (let n = 0; n < 5; n++) { const j = next(E, u, a, u - 1); if (j < 0) break; u--; a = j; } for (let n = 0; n < 5; n++) { const j = next(E, d, b, d + 1); if (j < 0) break; d++; b = j; } for (const z of [0, 1]) o.push(d > u ? (E[u][a + z] - E[d][b + z]) / (d - u) * (H - 1) : 0); } return o; };
  const fits = (E, a, b) => { const p = E[a], q = E[b]; for (let m = a + 1; m < b; m++) { const f = (m - a) / (b - a), z = E[m]; for (let i = 0; i < z.length; i++) if (Math.abs(p[i] + (q[i] - p[i]) * f - z[i]) > eps) return false; } return true; };
  while (r < H - 1) {
    const na = A[r].length, nb = Bm[r].length; let top = r; while (top < H - 1 && A[top + 1].length === na && Bm[top + 1].length === nb && top - r < 90) top++;
    let lo = r, hi = top; if (!(fits(A, r, hi) && fits(Bm, r, hi))) { while (hi - lo > 1) { const m = (lo + hi) >> 1; fits(A, r, m) && fits(Bm, r, m) ? lo = m : hi = m; } hi = Math.max(lo, r + 1 <= top ? r + 1 : r); }
    const cut0 = r === 0 || A[r - 1].length !== na || Bm[r - 1].length !== nb, cut1 = hi === H - 1 || A[hi + 1].length !== na || Bm[hi + 1].length !== nb;
    const y = v => 1 - v / (H - 1);
    bands.push({ sa1: slope(A, r), sa0: slope(A, hi), sb1: slope(Bm, r), sb0: slope(Bm, hi),  y1: y(r === 0 ? 0 : cut0 ? r - .5 : r), y0: y(hi === H - 1 ? H - 1 : cut1 ? hi + .5 : hi), a1: half(A, r, r - 1, cut0), b1: half(Bm, r, r - 1, cut0), a0: half(A, hi, hi + 1, cut1), b0: half(Bm, hi, hi + 1, cut1), cut0, cut1 });
    r = cut1 ? hi + 1 : hi; if (hi === H - 1) break;
  }
  let cap = 4096, n = 0, i16 = new Int16Array(cap * 24), i8 = new Int8Array(i16.buffer);
  const quad = (p, nx, ny, nz, kind, ny1 = ny) => {
    if (n === cap) { cap *= 2; const z = new Int16Array(cap * 24); z.set(i16); i16 = z; i8 = new Int8Array(z.buffer); }
    for (let v = 0; v < 4; v++) { const Y1 = v < 2 ? ny : ny1, l = Math.hypot(nx, Y1, nz), o = n * 24 + v * 6; i16[o] = p[v][0] * 65534; i16[o + 1] = p[v][1] * 32767; i16[o + 2] = p[v][2] * 65534; const m = o * 2 + 8; i8[m] = nx / l * 127; i8[m + 1] = Y1 / l * 127; i8[m + 2] = nz / l * 127; i8[m + 3] = kind; i16[o + 3] = 0; } n++;
  };
  bands.forEach((b, bi) => {
    const up = bands[bi - 1], dn = bands[bi + 1];
    const inside = (e, lo, hi) => { for (let i = 0; i < e.length; i += 2) if (e[i] <= lo + .003 && e[i + 1] >= hi - .003) return true; return false; };
    for (let i = 0; i < b.a1.length; i += 2) for (let j = 0; j < b.b1.length; j += 2) {
      const xl1 = b.a1[i] - .5, xr1 = b.a1[i + 1] - .5, xl0 = b.a0[i] - .5, xr0 = b.a0[i + 1] - .5, zf1 = .5 - b.b1[j], zk1 = .5 - b.b1[j + 1], zf0 = .5 - b.b0[j], zk0 = .5 - b.b0[j + 1], y1 = b.y1, y0 = b.y0;
      quad([[xl0, y0, zf0], [xr0, y0, zf0], [xr1, y1, zf1], [xl1, y1, zf1]], 0, b.sb0[j] * wb, hh, 0, b.sb1[j] * wb);
      quad([[xr0, y0, zk0], [xl0, y0, zk0], [xl1, y1, zk1], [xr1, y1, zk1]], 0, -b.sb0[j + 1] * wb, -hh, 0, -b.sb1[j + 1] * wb);
      quad([[xr0, y0, zf0], [xr0, y0, zk0], [xr1, y1, zk1], [xr1, y1, zf1]], hh, -b.sa0[i + 1] * wa, 0, 1, -b.sa1[i + 1] * wa);
      quad([[xl0, y0, zk0], [xl0, y0, zf0], [xl1, y1, zf1], [xl1, y1, zk1]], -hh, b.sa0[i] * wa, 0, 1, b.sa1[i] * wa);
      if (b.cut0 && !(up && inside(up.a0, xl1 + .5, xr1 + .5) && inside(up.b0, .5 - zf1, .5 - zk1))) quad([[xl1, y1, zf1], [xr1, y1, zf1], [xr1, y1, zk1], [xl1, y1, zk1]], 0, 1, 0, 2);
      if (b.cut1 && !(dn && inside(dn.a1, xl0 + .5, xr0 + .5) && inside(dn.b1, .5 - zf0, .5 - zk0))) quad([[xl0, y0, zk0], [xr0, y0, zk0], [xr0, y0, zf0], [xl0, y0, zf0]], 0, -1, 0, 2);
    }
  });
  const idx = new Uint32Array(n * 6); for (let q = 0; q < n; q++) idx.set([q * 4, q * 4 + 1, q * 4 + 2, q * 4, q * 4 + 2, q * 4 + 3], q * 6);
  return { v: i16.subarray(0, n * 24), idx, n: n * 6 };
}

const VS = `layout(location=0) in vec3 p;layout(location=1) in vec4 n;uniform mat4 vp,lvp;uniform vec3 size;out vec3 w,nn;out vec4 l;flat out int kind;
void main(){w=vec3(p.x*.5,p.y,p.z*.5)*size;nn=n.xyz;kind=int(round(n.w*127.));l=lvp*vec4(w,1);gl_Position=vp*vec4(w,1);}`;
const COMMON = `uniform sampler2DShadow sh;uniform sampler2D top;uniform vec3 size,sun;uniform float texel;
float ign(){return fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));}
float shade(vec4 l,float b){vec3 q=l.xyz/l.w*.5+.5;float s=0.;for(int i=0;i<9;i++){vec2 o=vec2(float(i%3)-1.,float(i/3)-1.)*texel*1.35;s+=texture(sh,vec3(q.xy+o,q.z-b));}return s/9.;}
float roof(vec2 q){vec2 u=q/(size.xz*1.25)+.5;return (1.-texture(top,u).r)*size.y*1.02;}
float sky(vec3 p){float o=0.,z=ign();for(int i=0;i<${TAPS};i++){float a=float(i)*2.399+z*6.2832,r=.1+(float(i)+z)*${(1.56 / TAPS).toFixed(4)};float h=roof(p.xz+vec2(cos(a),sin(a))*r)-p.y;o+=clamp(h/(r*1.5+.12),0.,1.);}return 1.-o/${TAPS}.;}
vec3 out3(vec3 c){c=clamp(c,0.,1.);return mix(c*12.92,1.055*pow(c,vec3(1./2.4))-.055,step(.0031308,c));}`;
const FS = COMMON + `in vec3 w,nn;in vec4 l;flat in int kind;uniform vec3 ca,cb,ct;uniform float lit;out vec4 o;
void main(){vec3 n=normalize(nn);float up=smoothstep(.45,.85,n.y)*lit;vec3 c=kind==0?ca:kind==1?cb:ct;c=mix(c,ct,kind==2?1.:up);
float d=max(dot(n,sun),0.);float s=d>0.?shade(l,.0016+.003*(1.-d)):0.;float a=sky(w+n*.09);
vec3 day=c*(vec3(1.,.985,.95)*d*s*1.02+vec3(.94,.97,1.05)*(.4+.24*max(n.y,0.)-.1*max(-n.y,0.))*(.3+.7*a));o=vec4(out3(mix(c,day,lit)),1);}`;
const FLOOR_VS = `layout(location=0) in vec3 p;out vec2 u;void main(){u=vec2(p.x>0.?1.:-1.,p.y>.5?1.:-1.);u=vec2(gl_VertexID==1?3.:-1.,gl_VertexID==2?3.:-1.);gl_Position=vec4(u,.9999,1);}`;
const FLOOR = COMMON + `in vec2 u;uniform vec3 g0,g1,ri,upv,fw,mid;uniform vec4 fr;uniform mat4 lvp;uniform float lit,sweep,far;out vec4 o;
void main(){vec2 q=vec2(u.x*fr.x+fr.z,u.y*fr.y+fr.w);vec2 z=vec2(q.x,(q.y+size.y*.38)*2.1);float a=abs(atan(z.x,z.y))/3.14159265;float e=fwidth(a)+1e-4;
vec3 g=mix(g0,g1,smoothstep(a-e,a+e,sweep*(1.+2.*e)-e));if(sweep<=0.)g=g0;if(sweep>=1.)g=g1;
if(lit>.01){vec3 p=mid+ri*q.x+upv*q.y;float t=-p.y/min(fw.y,-.02);p+=fw*t;if(dot(p.xz,p.xz)<far*far){float s=shade(lvp*vec4(p,1),.002);float k=sky(p+vec3(0,.02,0));vec2 b=abs(p.xz)-size.xz*.62;if(max(b.x,b.y)>.0)k=1.;g*=mix(vec3(1),mix(vec3(.52,.5,.56),vec3(1),s)*(.62+.38*k),lit);}}
o=vec4(out3(g),1);}`;
const DEPTH = `layout(location=0) in vec3 p;uniform mat4 lvp;uniform vec3 size;void main(){gl_Position=lvp*vec4(vec3(p.x*.5,p.y,p.z*.5)*size,1);}`;

export const css = `
.scroller{background:${Y};color:${K};font:500 20px/1.4 Archivo,sans-serif}
.stage{position:sticky;top:0;height:100%;overflow:hidden;--ink:${K};--gr:${Y};color:var(--ink)}
canvas.gl{position:absolute;inset:0;width:100%;height:100%;display:block;touch-action:pan-y;cursor:grab}canvas.gl.held{cursor:grabbing}
:focus-visible{outline:3px solid var(--ink);outline-offset:4px}
h1,h2,.big,.flip,.lk,.nav,.step{font-family:Anybody,Archivo,sans-serif;font-weight:800;font-stretch:85%;line-height:1;letter-spacing:-.005em}
.me{position:absolute;left:var(--m);top:22px;z-index:3;pointer-events:none}.me b{display:block;font-size:22px;line-height:1.2;font-weight:700}.me span{display:block;font-size:18px;line-height:1.3}.me i{font-style:normal}
.ic{display:block;width:24px;height:24px}.ic .f{fill:currentColor}.ic .l,.ic .c{fill:none;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}.ic .l{stroke:currentColor}.ic .c{stroke:var(--cut);stroke-width:1.7}
.nav{position:absolute;z-index:4;right:226px;top:9px;display:flex;padding:5px;background:var(--ink);--w:clamp(70px,calc((100vw - 648px)/8),84px)}
.nav button{position:relative;width:var(--w);height:50px;padding:0;border:0;background:none;font:inherit;font-size:16px;perspective:420px}
.cube{position:absolute;inset:0;transform-style:preserve-3d;transform:translateZ(calc(var(--w)/-2));transition:transform .55s cubic-bezier(.4,0,.15,1.15)}
.cube>span{position:absolute;inset:0;display:grid;place-content:center;justify-items:center;gap:3px;backface-visibility:hidden;white-space:nowrap}.cube .p{background:var(--ink);color:var(--gr);--cut:var(--ink);transform:translateZ(calc(var(--w)/2))}.cube .q{background:var(--gr);color:var(--ink);--cut:var(--gr);transform:rotateY(90deg) translateZ(calc(var(--w)/2))}
.nav button:hover .cube{transform:translateZ(calc(var(--w)/-2)) rotateY(-24deg)}.nav [aria-current] .cube,.nav [aria-current]:hover .cube{transform:translateZ(calc(var(--w)/-2)) rotateY(-90deg)}.nav button:focus-visible{outline-color:var(--gr);outline-offset:-5px;z-index:1}
.where{display:flex;align-items:center;gap:10px;height:56px;padding:0 14px;border:0;background:none;color:inherit;font:inherit}.where .ic{--cut:var(--ink)}.where b{width:9px;height:9px;border:solid;border-width:3px 0 0 3px;transform:translateY(3px) rotate(45deg);transition:transform .3s}.where[aria-expanded=true] b{transform:translateY(-2px) rotate(225deg)}
.all{position:absolute;z-index:5;left:0;right:0;bottom:56px;padding:6px 6px 0;background:var(--ink);display:grid;grid-template-columns:repeat(4,1fr);gap:6px;perspective:800px}.all[hidden]{display:none}.all button{display:grid;place-content:center;justify-items:center;gap:7px;min-height:86px;border:0;padding:4px;background:var(--a);color:var(--b);--cut:var(--a);font:800 16px/1 Anybody,sans-serif;font-stretch:85%;transform-origin:50% 100%;animation:up .42s cubic-bezier(.3,.8,.3,1.15) both;animation-delay:calc(var(--i)*32ms)}.all .ic{width:28px;height:28px}.all [aria-current]{box-shadow:inset 0 0 0 5px var(--b)}@keyframes up{from{transform:rotateX(-95deg)}}.short .all{grid-template-columns:repeat(8,1fr);bottom:52px}.short .all button{min-height:64px;font-size:16px}
/* what goes in, what reads it, what comes out: the last block turns with the big one */
.flow{display:flex;align-items:center;gap:13px;margin-top:clamp(18px,2.8vh,26px)}.bl,.ans{position:relative;width:104px;height:78px}.bl,.ans i{display:grid;place-content:center;justify-items:center;gap:7px;background:var(--ink);color:var(--gr);--cut:var(--ink);font:800 16px/1 Anybody,sans-serif;font-stretch:85%;font-style:normal;text-align:center}.bl .ic,.ans .ic{width:27px;height:27px}
.bl{box-shadow:1px 1px var(--tp),2px 2px var(--tp),3px 3px var(--tp),4px 4px var(--tp),5px 5px var(--tp),6px 6px var(--tp),7px 7px var(--tp)}.flow>svg{flex:none;width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:4;margin-left:4px;overflow:visible}.flow path:first-child{stroke-dasharray:5 4;animation:go .7s linear infinite;animation-play-state:paused}.ch.live .flow path:first-child{animation-play-state:running}@keyframes go{to{stroke-dashoffset:-9}}
.ans{perspective:700px;width:132px}.ans div{position:absolute;inset:0;transform-style:preserve-3d;transform:translateZ(-66px) rotateY(-14deg);transition:transform .85s cubic-bezier(.45,0,.2,1.1)}.ans i{position:absolute;inset:0;backface-visibility:hidden;transform:translateZ(66px)}.ans i+i{background:var(--tp);color:${K};--cut:var(--tp);transform:rotateY(90deg) translateZ(66px)}.ch.b .ans div{transform:translateZ(-66px) rotateY(-76deg)}
/* three steps from trainee to permanent */
.stair{display:block;width:min(100%,460px);height:auto;margin-top:clamp(14px,2.4vh,24px);overflow:visible}.stair text{font:800 17px Anybody,sans-serif;font-stretch:85%;fill:var(--ink)}.stair .t{fill:var(--tp)}.stair .fr{fill:var(--ink)}.stair .sd{fill:${R}}.stair .fr+text{fill:var(--gr)}.stair g.st{transition:opacity .4s}.walk{transition:transform .9s cubic-bezier(.5,0,.3,1);transform:translate(0,0)}.ch.b .walk{animation:climb 1.5s cubic-bezier(.45,0,.4,1) both}@keyframes climb{0%{transform:translate(0,0)}16%{transform:translate(70px,-78px)}32%,40%{transform:translate(144px,-36px)}58%{transform:translate(216px,-116px)}74%,100%{transform:translate(288px,-72px)}}
/* how the years stack up */
.years{position:relative;height:118px;margin-top:clamp(20px,3vh,30px);border-bottom:4px solid var(--ink)}.years span{position:absolute;display:flex;align-items:center;justify-content:center;font:800 16px/1 Anybody,sans-serif;font-stretch:85%;white-space:nowrap;background:var(--ink);color:var(--gr);height:38px;box-shadow:1px -1px var(--tp),2px -2px var(--tp),3px -3px var(--tp),4px -4px var(--tp),5px -5px var(--tp);transition:transform .5s cubic-bezier(.3,1.6,.5,1),background-color .3s}.years em{position:absolute;bottom:-29px;font:600 16px/1 Archivo,sans-serif;font-style:normal}.years u{position:absolute;text-decoration:none;font:700 16px/1 Archivo,sans-serif;white-space:nowrap}.ch:not(.b) .years .y0,.ch.b .years .y1{background:${Y};color:${K}}.ch.b .years .y1{transform:translateY(-9px)}.years+.sides{margin-top:calc(clamp(20px,3.4vh,34px) + 24px)}
.tags{display:flex;flex-wrap:wrap;gap:9px 11px;margin-top:12px}.tags b{padding:8px 11px 6px;background:var(--ink);color:var(--gr);font:800 17px/1 Anybody,sans-serif;font-stretch:85%;box-shadow:1px 1px var(--tp),2px 2px var(--tp),3px 3px var(--tp),4px 4px var(--tp);transition:transform .25s cubic-bezier(.3,1.8,.5,1)}.tags b:hover{transform:translate(-2px,-3px)}
.kick{display:flex;align-items:center;gap:9px}.kick .ic{--cut:var(--gr);width:22px;height:22px}.lk .ic{width:20px;height:20px;--cut:var(--ink);margin:-3px 8px 0 -3px}
.cue{display:flex;align-items:center;gap:15px;margin-top:26px;font-weight:600}.cue i{width:30px;height:30px;position:relative;transform-style:preserve-3d;transform:rotateX(-24deg) rotateY(-35deg);animation:turn 5s cubic-bezier(.7,0,.3,1) infinite;animation-play-state:paused}.ch.live .cue i{animation-play-state:running}.cue i>*{position:absolute;inset:0;backface-visibility:hidden}.cue i>:nth-child(1){background:${R};transform:translateZ(15px)}.cue i>:nth-child(2){background:${B};transform:rotateY(90deg) translateZ(15px)}.cue i>:nth-child(3){background:${R};transform:rotateY(180deg) translateZ(15px)}.cue i>:nth-child(4){background:${B};transform:rotateY(-90deg) translateZ(15px)}.cue i>:nth-child(5){background:#fff;transform:rotateX(90deg) translateZ(15px)}@keyframes turn{0%,20%{transform:rotateX(-24deg) rotateY(-35deg)}50%,70%{transform:rotateX(-24deg) rotateY(-125deg)}100%{transform:rotateX(-24deg) rotateY(-215deg)}}
.narrow .cue{display:none}.narrow .flow{margin-top:12px;gap:10px;order:0}.narrow .bl{width:86px;height:62px}.narrow .ans{width:108px;height:62px}.narrow .ans div{transform:translateZ(-54px) rotateY(-14deg)}.narrow .ans i{transform:translateZ(54px)}.narrow .ans i+i{transform:rotateY(90deg) translateZ(54px)}.narrow .ch.b .ans div{transform:translateZ(-54px) rotateY(-76deg)}.narrow .bl .ic,.narrow .ans .ic{width:22px;height:22px}.narrow .stair{width:min(100%,330px);margin-top:4px}.narrow .years{height:96px;margin:14px 0 26px;width:100%}.narrow .years+.sides{margin-top:12px}.narrow .tags{gap:7px 9px}.narrow .tags b{font-size:16px;padding:6px 8px 4px}
@media(max-height:760px){.narrow .flow,.narrow .stair,.narrow .years{display:none}}.short .flow,.short .stair,.short .years,.short .kick{display:none}.short .tags{gap:5px 7px;margin-top:6px}.short .tags b{font-size:16px;padding:4px 7px 2px;box-shadow:none}
@media(min-width:1000px) and (max-height:720px){.stair,.flow{display:none}.years{height:96px}}@media(min-width:1000px) and (max-height:690px){.years{display:none}}
.step{position:absolute;z-index:4;left:0;right:0;bottom:0;height:56px;display:none;align-items:center;justify-content:space-between;background:var(--ink);color:var(--gr);font-size:17px;opacity:.999}/* not quite solid: some browsers cut a solid bar's height off the wrong end of the canvas behind it */
.step [data-do]{width:72px;height:56px;border:0;background:none;display:grid;place-items:center}.step button:disabled{opacity:.3}.step [data-do] svg{width:26px;height:26px;fill:none;stroke:currentColor;stroke-width:4}
.ch{position:absolute;inset:0;visibility:hidden;pointer-events:none;will-change:transform,opacity}.ch button,.ch a{pointer-events:auto}
.tx{position:absolute;left:var(--m);top:50%;transform:translateY(-50%);width:clamp(300px,31vw,480px)}
.tx .kick{font-weight:600;font-size:18px;margin-bottom:14px}
.tx h1,.tx h2{font-size:clamp(38px,4.5vw,70px)}.tx .say{margin-top:18px;font-size:clamp(18px,1.45vw,22px)}
.sides{display:grid;margin-top:clamp(20px,3.4vh,34px);padding-top:clamp(18px,3vh,28px);border-top:4px solid var(--ink)}
.side{grid-area:1/1;opacity:0;visibility:hidden;transform:translateX(26px);transition:opacity .28s,transform .5s cubic-bezier(.2,.8,.2,1),visibility 0s .28s}.side.a{transform:translateX(-26px)}
.side.on{opacity:1;visibility:inherit;transform:none;transition-delay:.12s,.12s,0s}
.side .big{font-size:clamp(28px,2.6vw,42px)}.side p{margin-top:8px;font-size:clamp(18px,1.35vw,20px)}
.lk{display:inline-flex;align-items:center;min-height:46px;padding:2px 18px 0;margin-top:18px;background:var(--ink);color:var(--gr);border:0;font-size:18px;text-decoration:none;transition:transform .3s cubic-bezier(.3,1.8,.5,1)}
.lk:hover{transform:translateY(-3px)}.lk:active{transform:scale(.97)}.row{display:flex;gap:8px;flex-wrap:wrap;margin-top:18px}.row .lk{margin:0}
.mail{color:inherit;font-weight:700;font-size:clamp(19px,1.7vw,26px);text-underline-offset:5px;text-decoration-thickness:2px;overflow-wrap:anywhere}
.dock{position:absolute;right:var(--m);bottom:clamp(22px,4.6vh,46px);left:calc(var(--m) + clamp(300px,31vw,480px) + 40px);display:flex;flex-direction:column;align-items:center;gap:12px}
.flip{position:relative;display:grid;grid-template-columns:1fr 1fr;width:min(100%,430px);height:66px;padding:6px;background:var(--ink);font-size:23px}
.flip::before{content:'';position:absolute;left:6px;top:6px;bottom:6px;width:calc(50% - 6px);background:var(--gr);transition:transform .6s cubic-bezier(.5,0,.2,1)}.flip.b::before{transform:translateX(100%)}
.flip button{position:relative;border:0;background:none;padding:3px 6px 0;color:var(--gr);transition:color .4s;display:flex;align-items:center;justify-content:center;gap:10px;font:inherit}.flip button[aria-pressed=true]{color:var(--ink)}
.flip svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:3.4;margin-top:-3px;transition:transform .4s cubic-bezier(.3,1.8,.5,1)}.flip [aria-pressed=true] svg{display:none}.flip button:hover svg{transform:rotate(60deg)}.flip .a svg{scale:-1 1}
.dock p{font-weight:600;font-size:18px}
.narrow .me{top:14px}.narrow .me b{font-size:19px}.narrow .me span{font-size:16px}.narrow .nav{display:none}.narrow .step{display:flex}
.narrow .tx{position:static;transform:none;width:auto;display:contents}
.narrow .ch{display:flex;flex-direction:column;padding:74px 20px 72px}
.narrow .tx .kick{font-size:16px;margin-bottom:6px;order:0}.narrow .tx h1,.narrow .tx h2{font-size:clamp(31px,8.6vw,56px)}.narrow .tx .say{font-size:clamp(17px,2.3vw,21px);line-height:1.36;margin-top:9px;max-width:620px}
.narrow .gap{flex:1;min-height:110px}
.narrow .dock{position:static;gap:8px;order:2}.narrow .flip{width:min(100%,460px);height:58px;font-size:20px}.narrow .dock p{display:none}
.narrow .sides{order:3;margin-top:14px;padding-top:0;border:0;width:min(100%,460px);align-self:center}.narrow .side .big{font-size:27px}.narrow .side p{font-size:clamp(17px,2.2vw,20px);line-height:1.36;margin-top:5px}.narrow .lk{min-height:44px;font-size:17px;margin-top:11px;padding-inline:15px}.narrow .row{margin-top:12px}.narrow .tx>.lk{order:4;align-self:flex-start;margin-top:12px;margin-left:max(0px,calc(50% - 230px))}.narrow .mail{font-size:clamp(16px,4.7vw,26px)}
.short .me{top:12px}.short .me b{font-size:18px}.short .me span{font-size:16px;line-height:1.2}
.short .ch{display:block;padding:0}.short .tx{display:block;position:absolute;left:20px;top:60px;width:45vw}.short .tx .kick,.short .gap{display:none}.short .tx h1,.short .tx h2{font-size:25px}.short .tx .say{font-size:16px;line-height:1.28;margin-top:6px}
.short .sides{margin-top:9px;width:auto}.short .side .big{font-size:21px}.short .side p{font-size:16px;line-height:1.28;margin-top:3px}.short .lk{margin-top:7px;min-height:44px;font-size:16px}.short .row{margin-top:9px}.short [data-c='7'] .say{display:none}
.short .dock{position:absolute;left:calc(45vw + 40px);right:20px;bottom:66px}.short .flip{height:52px;font-size:18px}.short .step{height:52px}.short .step button{height:52px}
@media(max-width:1179px){.stage:not(.narrow) .me i{display:none}}@media(max-width:599px){.me i{display:none}}@media(max-height:700px){.narrow:not(.short) .tx .kick{display:none}}
`;

const ARROW = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 14a8 8 0 1 1 3 5M4 21v-6h6"/></svg>';
export async function mount({ root, scroller, data, resume }) {
  const { me, invoice, xray, belt, jobs, school, awards, skills } = data;
  await document.fonts.load("900 condensed 60px Anybody", 'SHIVANSHU').catch(() => {});
  const code = u => `<a class="lk" href="${u}" target="_blank" rel="noopener">Code on GitHub</a>`;
  // one page: a line of context, a heading, one sentence, then the two sides. Only the side you are looking at is spoken about.
  const page = (kick, h, say, a, b, more = '', t = 'h2', pic = '') => { const S = (k, s, on) => `<div class="side ${k}${on ? ' on' : ''}" data-side="${k}">${s[1] ? `<p class="big" style="margin:0">${s[1]}</p>` : ''}<p>${s[2]}</p></div>`, B = (k, s, on) => `<button type="button" class="${k}" data-pose="${k}" aria-pressed="${on}">${k === 'a' ? ARROW : ''}<span>${s[0]}</span>${k === 'b' ? ARROW : ''}</button>`;
    return `<div class="tx">${`<div>${kick ? `<p class="kick">${kick}</p>` : ''}<${t}>${h}</${t}><p class="say">${say}</p></div>`}${pic}${a ? `<div class="sides">${S('a', a, true)}${S('b', b, false)}</div>` : ''}${more}</div><div class="gap"></div>${a ? `<div class="dock"><div class="flip" role="group" aria-label="Turn the block">${B('a', a, true)}${B('b', b, false)}</div>${t === 'h1' ? '<p>Turn the block, or drag it</p>' : ''}</div>` : ''}`; };
  const go = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M0 12H20"/><path d="M12 4l8 8-8 8"/></svg>', flow = (i1, t1, i2, t2, a, b) => `<div class="flow" aria-hidden="true"><span class="bl">${icon(i1)}${t1}</span>${go}<span class="bl">${icon(i2)}${t2}</span>${go}<span class="ans"><div><i>${a}</i><i>${b}</i></div></span></div>`, kick = (n, t) => icon(n) + t;
  // three solid steps, drawn as blocks: front, top and side
  const step = (x, h, t) => `<g class="st"><path class="t" d="M${x} ${168 - h}l18-18h132l-18 18Z"/><path class="sd" d="M${x + 132} ${168 - h}l18-18v${h}l-18 18Z"/><path class="fr" d="M${x} ${168 - h}h132v${h}H${x}Z"/><text x="${x + 66}" y="${168 - h + 25}" text-anchor="middle">${t}</text></g>`;
  const stair = `<svg class="stair" viewBox="0 0 440 176" role="img" aria-label="Trainee in August 2026, the capstone project, then a permanent role in December 2026">${step(288, 110, 'Permanent')}${step(144, 74, 'Capstone')}${step(0, 38, 'Trainee')}<g class="walk"><path class="t" d="M58 92l9-9h22l-9 9Z"/><path class="sd" d="M80 92l9-9v24l-9 9Z"/><path d="M58 92h22v24H58Z" fill="${Y}"/><path d="M64 101v4M74 101v4" stroke="${K}" stroke-width="3.4" stroke-linecap="round"/></g></svg>`;
  const M = m => (m / 53 * 100).toFixed(1) + '%', years = `<div class="years" aria-hidden="true"><span class="y0" style="left:0;width:${M(47)};bottom:0">UPES, Dehradun</span><span style="left:${M(48.2)};right:0;bottom:0;justify-content:flex-start;padding-left:0"></span><span class="y1" style="left:${M(33.6)};width:${M(3.8)};bottom:44px"></span><u style="left:${M(33.6)};bottom:94px;">IBM</u><u style="right:0;bottom:50px">Infosys</u><em style="left:0">2022</em><em style="left:${M(17)}">2024</em><em style="left:${M(29)}">2025</em><em style="left:${M(41)}">2026</em></div>`;
  const tags = l => `<span class="tags">${l.map(t => `<b>${t}</b>`).join('')}</span>`;
  const pages = [
    page('', 'Everything has two sides.', 'Press a side to turn the block. Scroll to meet the next one.', ['Shivanshu', '', `${me.role} at ${me.at}.`], ['Kaushik', '', 'I build AI agents and computer vision systems.'], '<p class="cue"><i aria-hidden="true"><span></span><span></span><span></span><span></span><span></span></i>Seven more blocks below</p>', 'h1'),
    page(kick('invoice', invoice.where), invoice.title, 'It reads the order and the invoice, in several languages, and flags what doesn’t match. I co-developed the workflow and built the review dashboard.', ['Agreed', '₹2,000', 'What the order says.'], ['Billed', '₹2,500', 'What the invoice says. That’s ₹500 too much.'], '', 'h2', flow('invoice', 'Invoice', 'agents', 'Agents', '₹2,000<br>as agreed', '₹500<br>over')),
    page(kick('xray', xray.where), xray.title, 'I trained a DenseNet121 model to tell two kinds of chest X-\u2060ray apart, and put it in an app.', ['Clear', 'A clear chest', 'Both lungs show up whole.'], ['Cloudy', 'A cloudy chest', 'Part of one lung is lost. That’s what the model looks for.'], code(xray.code), 'h2', flow('xray', 'X-ray', 'eye', 'DenseNet', 'Clear', 'Cloudy')),
    page(kick('parcel', belt.where), belt.title, 'A ResNet34 system that spots damage as products move past, even when the picture is blurred or badly lit.', ['Sound', 'A good box', 'All its corners are square.'], ['Crushed', 'A damaged box', 'One corner is gone. This is what the model spots.'], code(belt.code), 'h2', flow('parcel', 'Parcel', 'eye', 'ResNet34', 'Sound', 'Damaged')),
    page(kick('route', 'Infosys'), 'One title, two cities.', `${jobs.now.title}, first as a trainee and now in a permanent role.`, ['Mysuru', 'Training', `${jobs.trainee.when}. ${jobs.trainee.note}`], ['Noida', 'Permanent', 'Since December 2026, at the Noida Development Centre.'], '', 'h2', stair),
    page(kick('study', 'Before Infosys'), 'Where I learned it.', `Also the ${awards[1].title} programme on Forage, and a ${awards[0].title} from Sarvpriye Foundation.`, ['UPES', 'Degree', `${school.title}, Dehradun. 2022 to 2026, CGPA 8.0.`], ['IBM', 'Internship', `${jobs.ibm.title}, ${jobs.ibm.when}. ${jobs.ibm.note}`], '', 'h2', years),
    page(kick('skills', 'Skills'), 'Two kinds of work.', `${skills.both.join(' and ')} on both sides. Also SQL, C++, data structures and algorithms.`, ['Vision', 'It sees', tags(skills.vision)], ['Agents', 'It acts', tags(skills.agents.slice(0, 11))]),
    page(kick('letter', 'Contact'), 'Reach me.', 'Working on an AI agent or a computer vision problem? I’d like to hear about it.', null, null, `<div><p style="margin-top:20px"><a class="mail" href="mailto:${me.email}">${me.email}</a></p><div class="row"><button type="button" class="lk" data-do="copy">Copy address</button><button type="button" class="lk" data-do="cv">${icon('cv')}Résumé</button><a class="lk" href="${me.linkedin}" target="_blank" rel="noopener">LinkedIn</a><a class="lk" href="${me.github}" target="_blank" rel="noopener">GitHub</a></div></div>`),
  ];
  const chev = d => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;
  scroller.innerHTML = `<div class="stage"><canvas class="gl" aria-hidden="true"></canvas><div class="me"><b>${me.name}</b><span>${me.role}<i> at ${me.at}</i></span></div>
    <nav class="nav" aria-label="Subjects">${NAMES.map((n, i) => `<button type="button" data-go="${i}"><span class="cube"><span class="p">${icon(ICONS[i])}${n}</span><span class="q" aria-hidden="true">${icon(ICONS[i])}${n}</span></span></button>`).join('')}</nav>
    ${pages.map((h, i) => `<section class="ch" data-c="${i}" aria-label="${NAMES[i]}">${h}</section>`).join('')}
    <div class="step"><button type="button" data-do="prev" aria-label="Previous subject">${chev('M15 4L7 12L15 20')}</button><button type="button" class="where" aria-controls="all"><span></span><b aria-hidden="true"></b></button><button type="button" data-do="next" aria-label="Next subject">${chev('M9 4L17 12L9 20')}</button></div><nav class="all" id="all" aria-label="All subjects" hidden>${NAMES.map((n, i) => `<button type="button" data-go="${i}" style="--a:${GROUND[i][0]};--b:${GROUND[i][2]};--i:${i}">${icon(ICONS[i])}${n}</button>`).join('')}</nav></div><div class="road"></div>`;

  const $ = s => scroller.querySelector(s), $$ = s => [...scroller.querySelectorAll(s)], stage = $('.stage'), cv = $('canvas.gl'), chs = $$('.ch'), glide = makeGlide(scroller), SUN = coarse ? 1024 : 2048;
  const track = makeTrack(CH, i => i === CH - 1 ? .5 : .75, () => 1.35); let W0 = 0, H0 = 0, dpr = 1, narrow = false, fits = [], fitF = [], live = false, raf = 0, then = 0, pos = null, dirty = true, sig = '', chNow = 0;
  let pose = 0, turn = null, drag = null, tilt = 0, tiltTo = 0, side = 0, touched = false;   // pose: 0 looks at the first side, 1 at the second

  // ---------- WebGL ----------
  let gl = cv.getContext('webgl2', { antialias: true, alpha: false, powerPreference: 'high-performance' }), P, hulls = new Map(), sun;
  function boot() {
    P = { hull: program(gl, VS, FS), floor: program(gl, FLOOR_VS, FLOOR), depth: program(gl, DEPTH, 'void main(){}') };
    sun = depthMap(gl, SUN, true); hulls.clear(); gl.enable(gl.DEPTH_TEST); gl.enable(gl.CULL_FACE);
  }
  const box = k => { const [, a, h] = IMG[k], [, b, h2] = IMG[k + 1]; return { a, b, h, h2 }; };
  function hull(k) {
    let m = hulls.get(k); if (m) { m.used = performance.now(); return m; }
    const g = meshes[k] ||= carve(k), vao = gl.createVertexArray(), vb = gl.createBuffer(), ib = gl.createBuffer(); gl.bindVertexArray(vao);
    gl.bindBuffer(gl.ARRAY_BUFFER, vb); gl.bufferData(gl.ARRAY_BUFFER, g.v, gl.STATIC_DRAW); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, ib); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, g.idx, gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 3, gl.SHORT, true, 12, 0); gl.enableVertexAttribArray(1); gl.vertexAttribPointer(1, 4, gl.BYTE, true, 12, 8);
    const top = depthMap(gl, 512, false), q = box(k), s = [q.a, (q.h + q.h2) / 2, q.b]; m = { vao, vb, ib, n: g.n, top, used: performance.now() };
    const hx = s[0] * .625, hz = s[2] * .625, E = view([0, s[1] * 1.02, 0], [0, 0, 0], [0, 0, -1]);
    top.bind(); gl.useProgram(P.depth.p); gl.uniform3fv(P.depth.u.size, s); gl.uniformMatrix4fv(P.depth.u.lvp, false, mul(ortho(-hx, hx, hz, -hz, 0, s[1] * 1.02), E)); gl.disable(gl.CULL_FACE); gl.drawElements(gl.TRIANGLES, m.n, gl.UNSIGNED_INT, 0); gl.enable(gl.CULL_FACE); gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    hulls.set(k, m);
    if (hulls.size > 7) { const [old, o] = [...hulls].sort((x, y) => x[1].used - y[1].used)[0]; gl.deleteBuffer(o.vb); gl.deleteBuffer(o.ib); gl.deleteVertexArray(o.vao); o.top.free(); hulls.delete(old); }
    return m;
  }
  const meshes = {};
  const elev = y => 25 * Math.max(0, Math.sin(2 * y * Math.PI / 180));   // level at each flat side, looking down at the corner
  function render(s) {
    const { k, yaw, el, sx, cx, cy } = s, q = box(k), f = yaw / 90, size = [q.a, lerp(q.h, q.h2, f), q.b], m = hull(k), a = yaw * Math.PI / 180, e = el * Math.PI / 180;
    const back = [Math.sin(a) * Math.cos(e), Math.sin(e), Math.cos(a) * Math.cos(e)], ri = [Math.cos(a), 0, -Math.sin(a)], fw = back.map(v => -v), up = cross(ri, fw), mid = [0, size[1] / 2, 0];
    const S0 = norm([ri[0] * -.2 + Math.sin(a) * .62, .8, ri[2] * -.2 + Math.cos(a) * .62]), rad = Math.hypot(size[0], size[1], size[2]) / 2 + .1;
    const hw = W0 / 2 / sx, hh = H0 / 2 / sx, ox = (W0 / 2 - cx) / sx, oy = (cy - H0 / 2) / sx, eye = mid.map((v, i) => v + back[i] * 40);
    const vp = mul(ortho(ox - hw, ox + hw, oy - hh, oy + hh, 1, 90), view(eye, mid)), lvp = mul(ortho(-rad, rad, -rad, rad, 1, 60), view(mid.map((v, i) => v + S0[i] * 30), mid)), lit = clamp(el / 9);
    gl.bindVertexArray(m.vao);
    if (lit > 0) { sun.bind(); gl.enable(gl.POLYGON_OFFSET_FILL); gl.polygonOffset(1.5, 2); gl.useProgram(P.depth.p); gl.uniform3fv(P.depth.u.size, size); gl.uniformMatrix4fv(P.depth.u.lvp, false, lvp); gl.drawElements(gl.TRIANGLES, m.n, gl.UNSIGNED_INT, 0); gl.disable(gl.POLYGON_OFFSET_FILL); gl.bindFramebuffer(gl.FRAMEBUFFER, null); }
    gl.viewport(0, 0, cv.width, cv.height); gl.clear(gl.DEPTH_BUFFER_BIT);
    const c = k >> 1, odd = k & 1, g0 = GROUND[c], g1 = GROUND[Math.min(CH - 1, c + odd)], tp = lin(g0[1]).map((v, i) => lerp(v, lin(g1[1])[i], odd ? smooth(f) : 0));
    for (const [pr, n] of [[P.hull, m.n], [P.floor, 3]]) {
      const u = pr.u; gl.useProgram(pr.p); tex(gl, 0, sun.t, u.sh); tex(gl, 1, m.top.t, u.top); gl.uniform3fv(u.size, size); gl.uniform3fv(u.sun, S0); gl.uniform1f(u.texel, 1 / SUN); gl.uniformMatrix4fv(u.lvp, false, lvp); gl.uniform1f(u.lit, lit);
      if (pr === P.hull) { gl.uniformMatrix4fv(u.vp, false, vp); gl.uniform3fv(u.ca, lin(IMG[k][3])); gl.uniform3fv(u.cb, lin(IMG[k + 1][3])); gl.uniform3fv(u.ct, tp); gl.drawElements(gl.TRIANGLES, n, gl.UNSIGNED_INT, 0); }
      else { gl.uniform3fv(u.g0, lin(g0[0])); gl.uniform3fv(u.g1, lin(g1[0])); gl.uniform3fv(u.ri, ri); gl.uniform3fv(u.upv, up); gl.uniform3fv(u.fw, fw); gl.uniform3fv(u.mid, mid); gl.uniform4f(u.fr, hw, hh, ox, oy); gl.uniform1f(u.sweep, odd ? f : 0); gl.uniform1f(u.far, Math.hypot(size[0], size[2]) * .62 + size[1] * 1.1); gl.depthFunc(gl.LEQUAL); gl.drawArrays(gl.TRIANGLES, 0, 3); }
    }
  }
  // without WebGL: the same two faces, drawn as the corner of a flat box
  let c2; const faces = {};
  function flat(s) {
    c2 ||= cv.getContext('2d'); if (!c2) return; const c = Math.round((s.k - (s.yaw < 45 ? .5 : 0)) / 2 - .01), g = GROUND[clamp(c, 0, CH - 1)], i = clamp(c, 0, CH - 1) * 2; c2.setTransform(1, 0, 0, 1, 0, 0); c2.fillStyle = g[0]; c2.fillRect(0, 0, cv.width, cv.height);
    [0, 1].forEach(n => { const [d, w, h, col] = IMG[i + n], F = faces[i + n] ||= (() => { const o = new OffscreenCanvas(900, 480), x = o.getContext('2d'); x.fillStyle = x.strokeStyle = col; d(x); return o; })(); const z = s.sx * dpr * .707; c2.setTransform(z, (n ? -.4 : .4) * z, 0, z * 1.3, s.cx * dpr + (n ? .06 * z : -w * z - .06 * z), s.cy * dpr - (n ? 0 : w * .4 * z)); c2.drawImage(F, 0, -h * .35, w, h); });
  }

  // ---------- the block gets the space the words leave ----------
  // if the device can't keep up, draw fewer pixels rather than fewer frames, and sharpen again the moment it rests
  let q = 1, slow = 0, drawn = 0, still = false, lull = 0, warm = 0, was = 0;
  const size = () => { dpr = Math.min(devicePixelRatio || 1, 2, Math.sqrt((coarse ? 1.9e6 : 4e6) / (W0 * H0))) * (still ? 1 : q); cv.width = Math.round(W0 * dpr); cv.height = Math.round(H0 * dpr); dirty = true; };
  const pace = ms => { if (warm < 24) { warm++; drawn = 0; return; } const y = scroller.scrollTop; if (y !== was) { was = y; lull = 0; } if (!drawn) { lull += ms; if (q < 1 && !still && lull > 240) { still = true; size(); } return; } lull = 0; drawn = 0; if (still || ms > 400) return; slow = ms > 30 ? slow + 1 : Math.max(0, slow - 2); if (slow > 7 && q > .62) { q *= .82; slow = 0; size(); } };
  const fitTo = (k, yaws, R, fill) => {   // the largest block that stays inside R at every one of these angles
    const b = box(k), h = Math.max(b.h, b.h2); let s = 1e9;
    for (const y of yaws) { const a = y * Math.PI / 180, e = elev(y) * Math.PI / 180, w = b.a * Math.cos(a) + b.b * Math.sin(a), t = h * Math.cos(e) + (b.a * Math.sin(a) + b.b * Math.cos(a)) * Math.sin(e); s = Math.min(s, (R.r - R.l) / w, (R.b - R.t) / t); }
    return { s: s * fill, cx: (R.l + R.r) / 2, cy: (R.t + R.b) / 2 };
  };
  function plan() {
    if (H0 && W0 === scroller.clientWidth && H0 === scroller.clientHeight) return; const wasH = H0; W0 = scroller.clientWidth; H0 = scroller.clientHeight; if (!W0 || !H0) return;
    size(); const short = H0 < 480; narrow = W0 / H0 < 1.12 || W0 < 1000 || short; stage.classList.toggle('narrow', narrow); stage.classList.toggle('short', short); stage.style.setProperty('--m', (narrow ? 20 : clamp(W0 * .033, 24, 60)) + 'px');
    const st = stage.getBoundingClientRect(), at = e => { const r = e.getBoundingClientRect(); return { l: r.left - st.left, r: r.right - st.left, t: r.top - st.top, b: r.bottom - st.top }; };
    fits = chs.map((c, i) => {
      const dock = c.querySelector('.dock'), d = dock && at(dock), g = at(c.querySelector('.gap')), t = at(c.querySelector('.tx')); let R;
      if (narrow && !short) R = { l: 12, r: W0 - 12, t: g.t + 12, b: g.b - 16 };
      else R = { l: t.r + (short ? 16 : 36), r: W0 - (short ? 14 : 34), t: short ? 60 : 84, b: (d ? d.t : H0 - (short ? 62 : 40)) - (short ? 8 : 22) };
      if (R.b - R.t < 70) R.t = R.b - 70; return fitTo(i * 2, i === CH - 1 ? [45] : [REST, 45, 90 - REST], R, i === CH - 1 ? .96 : 1);
    });
    fitF = IMG.map(([, w, h]) => ({ s: Math.min(W0 * (narrow ? .84 : .62) / w, H0 * .5 / h), cx: W0 / 2, cy: H0 * .52 }));
    $('.road').style.height = track.total * H0 + 'px'; if (wasH && pos !== null) scroller.scrollTop = pos * H0; dirty = true;
  }

  // ---------- one frame ----------
  const yawOf = p => REST + p * (90 - 2 * REST), rest = c => c === CH - 1 ? 45 : REST;
  const mix = (a, b, f) => ({ s: Math.exp(lerp(Math.log(a.s), Math.log(b.s), f)), cx: lerp(a.cx, b.cx, f), cy: lerp(a.cy, b.cy, f) });
  function state() {
    const r = track.read(pos), hop = calm(), go = hop ? 0 : r.t, c = hop && r.t > .5 ? r.i + 1 : r.i, now = go > .5 ? c + 1 : c; let k = c * 2, yaw, fit;
    if (now !== chNow) { chNow = now; pose = 0; turn = null; if (!drag) setSide(0, true); }
    const own = go > .5 ? rest(c) : c === CH - 1 ? 45 + clamp(drag?.d || 0, -.5, .5) * 60 : yawOf(clamp(pose + (drag?.d || 0), -.12, 1.12));
    if (!go) { yaw = clamp(own + tilt, 0, 90); fit = { ...fits[c] }; fit.s *= 1 - .07 * Math.sin(Math.PI * clamp((yaw - REST) / (90 - 2 * REST))) * (c === CH - 1 ? 0 : 1); }
    else {   // one steady turn: past the second side, round to the next subject's first side
      const y0 = clamp(own + tilt, 0, 90), y2 = clamp(rest(c + 1) + tilt, 0, 90), total = 90 - y0 + 90 + y2, e = smooth(go), d = e * total, n = c * 2 + 1, in1 = 90 - y0;
      const F0 = fits[c], F1 = fits[c + 1], lift = Math.sin(Math.PI * e);
      if (d < in1) yaw = y0 + d; else if (d < in1 + 90) { k = n; yaw = d - in1; } else { k = n + 1; yaw = d - in1 - 90; }
      const mid = mix(fitF[n], fitF[n + 1], clamp((d - in1) / 90)); fit = mix(mix(F0, F1, e), mid, lift * lift);
    }
    return { r, go, c, k, yaw, el: elev(yaw), sx: fit.s, cx: fit.cx, cy: fit.cy };
  }
  let last = {};
  function draw() {
    const s = state(), key = [s.k, s.yaw.toFixed(2), s.sx.toFixed(3), s.cx.toFixed(1), s.cy.toFixed(1)].join();
    if (key !== sig || dirty) { if (still && key !== sig) { still = false; size(); } sig = key; dirty = false; drawn = 1; if (gl) { if (!gl.isContextLost()) render(s); } else flat(s); }
    const on = s.go > .5 ? s.c + 1 : s.c, o = !s.go ? 1 : s.go < .5 ? clamp(1 - s.go * 6) : clamp(1 - (1 - s.go) * 6);
    if (last.on !== on || last.o !== o) {
      chs.forEach((c, i) => { const v = i === on ? o : 0; c.style.visibility = v > 0 ? 'visible' : 'hidden'; if (i === on) { c.style.opacity = v; c.style.transform = `translateY(${(1 - v) * (s.go < .5 ? -34 : 34)}px)`; } });
      if (last.on !== on) { const ink = GROUND[on]; stage.style.setProperty('--ink', ink[2]); stage.style.setProperty('--gr', ink[0]); stage.style.setProperty('--tp', ink[1]); $$('[data-go]').forEach(b => +b.dataset.go === on ? b.setAttribute('aria-current', 'true') : b.removeAttribute('aria-current')); $('.where span').textContent = `${NAMES[on]}, ${on + 1} of ${CH}`; chs.forEach((c, i) => c.classList.toggle('live', i === on)); $('[data-do=prev]').disabled = !on; $('[data-do=next]').disabled = on === CH - 1; }
      last = { on, o };
    }
  }
  const ease = t => t < .5 ? 4 * t * t * t : 1 - (2 - 2 * t) ** 3 / 2;
  function frame(now) {
    if (!live) return; raf = requestAnimationFrame(frame); pace(now - then); const dt = Math.min(.05, (now - then) / 1000 || .016); then = now;
    const goal = scroller.scrollTop / H0, d = goal - pos; pos = Math.abs(d) < .0004 || calm() ? goal : pos + d * (1 - Math.exp(-dt * 9));
    if (turn) { turn.t = Math.min(1, turn.t + dt / turn.s); pose = turn.f ? turn.f(turn.t) : lerp(turn.a, turn.b, ease(turn.t)); if (turn.t === 1) turn = null; }
    const w = calm() ? 0 : tiltTo; tilt = Math.abs(w - tilt) < .002 ? w : tilt + (w - tilt) * (1 - Math.exp(-dt * 5)); draw();
  }

  // ---------- turning it ----------
  function setSide(p, now) {   // say which side we're on, in the switch and in the words
    side = p; chs.forEach((c, i) => { const v = i === chNow ? p : 0; c.querySelector('.flip')?.classList.toggle('b', v === 1); c.classList.toggle('b', v === 1); c.querySelectorAll('[data-pose]').forEach(b => b.setAttribute('aria-pressed', (b.dataset.pose === 'b') === (v === 1))); c.querySelectorAll('.side').forEach(e => { const on = (e.dataset.side === 'b') === (v === 1); e.classList.toggle('on', on); e.inert = !on; }); });
  }
  function face(p) { if (chNow === CH - 1) return; touched = true; const a = pose, gap = Math.abs(p - a); setSide(p); if (calm()) { pose = p; turn = null; dirty = true; } else turn = { a, b: p, t: 0, s: clamp(.95 * Math.sqrt(gap), .35, .95) }; }
  const goto = i => glide.to(track.mid(clamp(i, 0, CH - 1)) * H0, clamp(700 + Math.abs(i - chNow) * 260, 900, 2000));
  cv.addEventListener('pointerdown', e => { if (track.read(pos).t) return; touched = true; if (turn) turn = null; drag = { x: e.clientX, d: 0, moved: 0 }; cv.setPointerCapture(e.pointerId); cv.classList.add('held'); });
  cv.addEventListener('pointermove', e => { if (drag) { drag.d = (drag.x - e.clientX) / Math.min(W0 * .62, 560); drag.moved = Math.max(drag.moved, Math.abs(e.clientX - drag.x)); } else if (e.pointerType === 'mouse') tiltTo = (e.clientX / W0 - .5) * -7; });
  const drop = e => { if (!drag) return; const g = drag; pose = clamp(pose + g.d, -.12, 1.12); drag = null; cv.classList.remove('held'); face(e.type === 'pointerup' && g.moved < 6 ? 1 - side : Math.abs(g.d) > .16 ? (g.d > 0 ? 1 : 0) : side); };
  cv.addEventListener('pointerup', drop); cv.addEventListener('pointercancel', drop); cv.addEventListener('pointerleave', () => { tiltTo = 0; });
  scroller.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return; if (b.dataset.go) return goto(+b.dataset.go); if (b.dataset.pose) return face(b.dataset.pose === 'b' ? 1 : 0);
    ({ copy: () => copyText(b, me.email), cv: resume, prev: () => goto(chNow - 1), next: () => goto(chNow + 1) })[b.dataset.do]?.();
  });
  disclose(root, $('.where'), $('.all')); root.addEventListener('keydown', e => { const t = { ArrowRight: 1, ArrowLeft: 0 }[e.key], p = { PageDown: 1, PageUp: -1 }[e.key]; if (t === undefined && !p) return; e.preventDefault(); p ? goto(chNow + p) : face(t); });
  cv.addEventListener('webglcontextlost', e => e.preventDefault()); cv.addEventListener('webglcontextrestored', () => { boot(); dirty = true; });
  if (gl) try { boot(); } catch (e) { console.warn(e); gl = null; cv.replaceWith(cv.cloneNode()); }
  setSide(0, true);
  // carve the next blocks while nothing else is going on
  let ahead = 1; const soon = () => { if (!gl || ahead > 14) return; if (live && !drawn) { meshes[ahead] ||= carve(ahead); ahead++; } setTimeout(() => quiet(soon), live ? 60 : 800); };
  if (gl) meshes[0] = carve(0);
  // the block shows that it turns, once, unless you got there first
  const nod = () => { if (touched || calm() || chNow || !live || pos > .1) return; turn = { t: 0, s: 1.9, f: t => .3 * Math.sin(Math.PI * t) ** 2 }; };
  const ro = new ResizeObserver(() => { if (live) { plan(); draw(); } });
  return {
    start() { live = true; plan(); if (pos === null) pos = scroller.scrollTop / H0; then = performance.now(); warm = 0; draw(); ro.observe(scroller); cancelAnimationFrame(raf); raf = requestAnimationFrame(frame); if (ahead === 1) { setTimeout(() => quiet(soon), 700); setTimeout(nod, 1700); } },
    stop() { live = false; cancelAnimationFrame(raf); glide.stop(); ro.disconnect(); drag = null; },
    goto: i => { scroller.scrollTop = track.mid(i) * H0; }, face, stops: () => track.at.map((_, i) => track.mid(i)), meshes,
  };
}
