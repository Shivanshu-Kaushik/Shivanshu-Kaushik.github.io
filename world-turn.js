// World 3: Two sides. One solid block with a different reading on each face. Scrolling walks you round it.
import { clamp, lerp, smooth, calm, makeGlide, makeTrack, copyText } from './util.js';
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
const NAMES = ['Start', 'AI Invoice Auditor', 'Pneumonia Detection', 'Conveyor Belt Inspection', 'Infosys', 'Study and training', 'Skills', 'Contact'], CH = NAMES.length;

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
float sky(vec3 p){float o=0.,z=ign();for(int i=0;i<12;i++){float a=float(i)*2.399+z*6.2832,r=.1+(float(i)+z)*.13;float h=roof(p.xz+vec2(cos(a),sin(a))*r)-p.y;o+=clamp(h/(r*1.5+.12),0.,1.);}return 1.-o/12.;}
vec3 out3(vec3 c){c=clamp(c,0.,1.);return mix(c*12.92,1.055*pow(c,vec3(1./2.4))-.055,step(.0031308,c));}`;
const FS = COMMON + `in vec3 w,nn;in vec4 l;flat in int kind;uniform vec3 ca,cb,ct;uniform float lit;out vec4 o;
void main(){vec3 n=normalize(nn);float up=smoothstep(.45,.85,n.y)*lit;vec3 c=kind==0?ca:kind==1?cb:ct;c=mix(c,ct,kind==2?1.:up);
float d=max(dot(n,sun),0.);float s=d>0.?shade(l,.0016+.003*(1.-d)):0.;float a=sky(w+n*.09);
vec3 day=c*(vec3(1.,.985,.95)*d*s*1.02+vec3(.94,.97,1.05)*(.4+.24*max(n.y,0.)-.1*max(-n.y,0.))*(.3+.7*a));o=vec4(out3(mix(c,day,lit)),1);}`;
const FLOOR_VS = `layout(location=0) in vec3 p;out vec2 u;void main(){u=vec2(p.x>0.?1.:-1.,p.y>.5?1.:-1.);u=vec2(gl_VertexID==1?3.:-1.,gl_VertexID==2?3.:-1.);gl_Position=vec4(u,.9999,1);}`;
const FLOOR = COMMON + `in vec2 u;uniform vec3 g0,g1,ri,upv,fw,mid;uniform vec4 fr;uniform mat4 lvp;uniform float lit,sweep;out vec4 o;
void main(){vec2 q=vec2(u.x*fr.x+fr.z,u.y*fr.y+fr.w);vec2 z=vec2(q.x,(q.y+size.y*.38)*2.1);float a=abs(atan(z.x,z.y))/3.14159265;float e=fwidth(a)+1e-4;
vec3 g=mix(g0,g1,smoothstep(a-e,a+e,sweep*(1.+2.*e)-e));if(sweep<=0.)g=g0;if(sweep>=1.)g=g1;
if(lit>.01){vec3 p=mid+ri*q.x+upv*q.y;float t=-p.y/min(fw.y,-.02);p+=fw*t;float s=shade(lvp*vec4(p,1),.002);float k=sky(p+vec3(0,.02,0));vec2 b=abs(p.xz)-size.xz*.62;if(max(b.x,b.y)>.0)k=1.;g*=mix(vec3(1),mix(vec3(.52,.5,.56),vec3(1),s)*(.62+.38*k),lit);}
o=vec4(out3(g),1);}`;
const DEPTH = `layout(location=0) in vec3 p;uniform mat4 lvp;uniform vec3 size;void main(){gl_Position=lvp*vec4(vec3(p.x*.5,p.y,p.z*.5)*size,1);}`;

export const css = `
.scroller{background:${Y};color:${K};font:500 20px/1.4 Archivo,sans-serif}
.stage{position:sticky;top:0;height:100%;overflow:hidden;--ink:${K};--gr:${Y};color:var(--ink)}
canvas.gl{position:absolute;inset:0;width:100%;height:100%;display:block;touch-action:pan-y;cursor:grab}canvas.gl.held{cursor:grabbing}
:focus-visible{outline:3px solid var(--ink);outline-offset:4px}
h1,h2,h3,.big{font-family:Anybody,Archivo,sans-serif;font-weight:800;font-stretch:85%;line-height:.98;letter-spacing:-.005em}
.me i{font-style:normal}.me{position:absolute;left:var(--m);top:22px;z-index:3;pointer-events:none}.me b{display:block;font-size:22px;line-height:1.2;font-weight:700}.me span{display:block;font-size:18px;line-height:1.3}
.ch{position:absolute;inset:0;visibility:hidden;pointer-events:none}
.ch>div{position:absolute}.ch p{line-height:1.38}.ch button,.ch a{pointer-events:auto}.ch>div p,.ch h1,.ch h2{pointer-events:none}
.tt{left:var(--m);top:calc(var(--u)*34px + 66px);width:clamp(236px,calc(var(--u)*320px),420px)}
.tt h1{font-size:max(40px,calc(var(--u)*64px))}.tt h2{font-size:max(32px,calc(var(--u)*46px))}
.tt p{margin-top:12px;font-size:max(17px,calc(var(--u)*19px))}
.a,.b{bottom:max(18px,calc(var(--u)*36px));font-size:max(17px,calc(var(--u)*20px))}
.a{left:var(--m);width:clamp(230px,calc(var(--u)*336px),440px)}.b{right:var(--m);width:clamp(230px,calc(var(--u)*336px),440px);text-align:right}
.a.wide{width:auto;max-width:calc(100% - 2*var(--m))}
.see{border:0;background:none;color:inherit;font:inherit;text-align:inherit;display:block;width:100%;padding:0}
.see .big{display:inline-block;font-size:max(29px,calc(var(--u)*42px));background:linear-gradient(currentColor,currentColor) 0 100%/0 4px no-repeat;transition:background-size .35s cubic-bezier(.2,.8,.2,1);padding-bottom:5px}
.see:hover .big,.see[aria-pressed=true] .big{background-size:100% 4px}
.see canvas{display:block;width:max(64px,calc(var(--u)*104px));height:auto;margin-bottom:12px;transition:transform .35s cubic-bezier(.3,1.8,.5,1)}.b .see canvas{margin-left:auto}.see:hover canvas{transform:translateY(-5px)}
.a p,.b p{margin-top:6px}
.lk{display:inline-flex;align-items:center;min-height:46px;padding:2px 18px 0;margin:12px 0 0;background:var(--ink);color:var(--gr);border:0;font:800 18px/1 Anybody,Archivo,sans-serif;font-stretch:85%;text-decoration:none;transition:transform .3s cubic-bezier(.3,1.8,.5,1)}
.lk:hover{transform:translateY(-3px)}.lk:active{transform:scale(.97)}
.row{display:flex;gap:8px;flex-wrap:wrap}
.mail{color:inherit;font-weight:700;font-size:max(18px,calc(var(--u)*23px));text-underline-offset:5px;text-decoration-thickness:2px;overflow-wrap:anywhere}
.dial{position:absolute;z-index:4;right:calc(var(--m) - 8px);top:72px;width:120px;height:120px}
.dial svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible;pointer-events:none}
.dial button{position:absolute;width:32px;height:32px;margin:-16px;border:0;background:none;border-radius:50%}
.dial button i{position:absolute;inset:11px;border-radius:50%;background:var(--ink);transition:transform .3s cubic-bezier(.3,1.8,.5,1)}.dial button:hover i{transform:scale(1.8)}
.dial button.mid{left:50%;top:50%;width:48px;height:48px;margin:-24px}
.dial button::after{content:attr(aria-label);position:absolute;right:38px;top:0;background:var(--ink);color:var(--gr);font:700 16px/1 Archivo,sans-serif;padding:8px 11px;white-space:nowrap;visibility:hidden}.dial button:hover::after,.dial button:focus-visible::after{visibility:visible}
.idx{position:absolute;inset:0;z-index:6;background:${K};color:${W};padding:84px var(--m) 30px;overflow:auto;visibility:hidden;clip-path:circle(0 at calc(100% - 92px) 132px);transition:clip-path .55s cubic-bezier(.7,0,.2,1),visibility 0s .55s}
.idx.on{visibility:visible;clip-path:circle(150% at calc(100% - 92px) 132px);transition-delay:0s}
.idx button{display:block;border:0;background:none;color:inherit;font:800 clamp(28px,min(6.4vw,7.4vh),66px)/1.18 Anybody,Archivo,sans-serif;font-stretch:85%;padding:2px 0;text-align:left;transition:color .15s,transform .3s cubic-bezier(.2,.8,.2,1)}
.idx button:hover,.idx button[aria-current]{color:${Y};transform:translateX(14px)}.idx :focus-visible{outline-color:${Y}}
.idx .x{position:absolute;right:var(--m);bottom:24px;font-size:22px;font-weight:800;border:3px solid;padding:12px 16px 10px;line-height:1}.idx .x:hover{transform:none}
.tip{position:absolute;z-index:2;left:50%;bottom:max(18px,calc(var(--u)*30px));transform:translateX(-50%);font-weight:700;font-size:18px;line-height:1.3;text-align:center;pointer-events:none;transition:opacity .3s}
.narrow .me b{font-size:19px}.narrow .me{top:14px}.narrow .me span{font-size:16px}
.narrow .dial{width:84px;height:84px;top:66px;right:14px}.narrow .dial button{display:none}.narrow .dial button.mid{display:block;width:84px;height:84px;margin:-42px}
.narrow .tt{top:80px;width:calc(100% - 2*var(--m) - 96px)}.narrow .tt h1,.narrow .tt h2{font-size:clamp(33px,9vw,56px)}.narrow .tt p{font-size:17px;margin-top:8px}
.narrow .a,.narrow .b{bottom:18px;width:calc(50% - var(--m) - 9px);font-size:clamp(17px,2.4vw,20px);line-height:1.34;top:auto}
.narrow .see .big{font-size:clamp(25px,6.6vw,42px)}.narrow .see canvas{width:56px;margin-bottom:8px}
.narrow .ch.solo .a{width:calc(100% - 2*var(--m));bottom:var(--b2,120px)}.narrow .ch.solo .b{width:calc(100% - 2*var(--m));text-align:left}
.narrow .tip{display:none}@media(max-width:599px){.me i{display:none}}.narrow .lk{padding-inline:14px;font-size:17px;min-height:44px}
.short .me{top:12px}.short .me b{font-size:18px}.short .me span{font-size:16px;line-height:1.2}.short .tt{top:60px;width:31vw}.short .tt h1,.short .tt h2{font-size:25px}.short .tt p{font-size:16px;line-height:1.26;margin-top:7px}.short .dial{width:84px;height:84px;top:62px}.short .dial button{display:none}.short .dial .mid{display:block;width:84px;height:84px;margin:-42px}
.short .a,.short .b{bottom:12px;width:30vw;font-size:16px;line-height:1.26}.short .a.wide{width:auto}.short .see .big{font-size:23px}.short .see canvas{display:none}.short .lk{min-height:44px;margin-top:8px;font-size:16px;padding-inline:13px}
`;

export async function mount({ root, scroller, data, resume }) {
  const { me, invoice, xray, belt, jobs, school, awards, skills } = data;
  await document.fonts.load("900 condensed 60px Anybody", 'SHIVANSHU').catch(() => {});
  const T = (h, p, t = 'h2') => `<div class="tt"><${t}>${h}</${t}>${p ? `<p>${p}</p>` : ''}</div>`;
  const S = (s, h, p, more = '', icon = '') => `<div class="${s}">${h ? `<button type="button" class="see" data-pose="${s}" aria-pressed="false" aria-label="${h}. Turn the block to this side">${icon ? `<canvas width="208" height="208" data-i="${icon}" aria-hidden="true"></canvas>` : ''}<span class="big">${h}</span></button>` : ''}${p ? `<p>${p}</p>` : ''}${more}</div>`;
  const code = (u, t) => `<a class="lk" href="${u}" target="_blank" rel="noopener">${t}</a>`;
  const pages = [
    ['solo', T('Walk around it.', '', 'h1') + S('b', '', 'One solid block, two readings. Everything here has another side, and each scroll walks you round to it.')],
    ['', T(invoice.title, 'It reads both, in several languages, and flags the difference. I co-developed the LangGraph workflow and built the review dashboard.') + S('a', '₹2,000', 'What the order says, from this side.') + S('b', '₹2,500', `What the invoice says, from that side. ${invoice.where}.`)],
    ['', T(xray.title, 'I trained a DenseNet121 model to tell the two apart, and put it in an app. Upload a scan and it shows its prediction.') + S('a', 'Clear', 'A healthy chest, from this side.', '', '4') + S('b', 'Cloudy', `Part of the lung is lost, from that side. ${xray.where}.`, code(xray.code, 'Code'), '5')],
    ['', T(belt.title, 'A ResNet34 system spots the difference as products move past, even when the picture is blurred or badly lit.') + S('a', 'Sound', 'A good box, from this side.', '', '6') + S('b', 'Crushed', `A lost corner, from that side. ${belt.where}.`, code(belt.code, 'Code'), '7')],
    ['', T('Same title, new city') + S('a', jobs.trainee.kind, `${jobs.trainee.title}, ${jobs.trainee.org}. ${jobs.trainee.when}. ${jobs.trainee.note}`) + S('b', 'Permanent', `${jobs.now.title}, ${jobs.now.org}. Since Dec 2026, at the Noida Development Centre.`)],
    ['', T('Where I learned it', `${awards[0].title}, ${awards[0].note.replace(/\.$/, '')}. ${awards[1].title} programme on Forage, 2025.`) + S('a', 'Degree', `${school.title}, ${school.org}. 2022 to 2026, CGPA 8.0.`) + S('b', 'Internship', `${jobs.ibm.title}, remote, ${jobs.ibm.when}. ${jobs.ibm.note}`)],
    ['', T('Two kinds of work', `${skills.both.join(' and ')} on both sides. Also SQL, C++, data structures and algorithms.`) + S('a', 'It sees', skills.vision.join(', ')) + S('b', 'It acts', skills.agents.slice(0, 11).join(', '))],
    ['solo', T('Full circle') + `<div class="a wide"><a class="mail" href="mailto:${me.email}">${me.email}</a><div class="row"><button type="button" class="lk" data-do="copy">Copy address</button><button type="button" class="lk" data-do="cv">Résumé</button>${code(me.linkedin, 'LinkedIn')}${code(me.github, 'GitHub')}</div></div>` + S('b', '', 'Working on an AI agent or a computer vision problem? I’d like to hear about it.', '<button type="button" class="lk" data-do="top">Walk round again</button>')],
  ];
  const DOT = i => { const a = (90 + i * 360 / CH) * Math.PI / 180; return [50 + 40 * Math.cos(a), 50 + 40 * Math.sin(a)]; };
  scroller.innerHTML = `<div class="stage"><canvas class="gl" aria-hidden="true"></canvas><div class="me"><b>${me.name}</b><span>${me.role}<i> at ${me.at}</i></span></div>
    ${pages.map(([c, h], i) => `<section class="ch ${c}" data-c="${i}" aria-label="${NAMES[i]}">${h}</section>`).join('')}
    <nav class="dial" aria-label="Where you are standing"><svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="40" fill="none" stroke="var(--ink)" stroke-width="2"/>${NAMES.map((_, i) => `<circle cx="${DOT(i)[0]}" cy="${DOT(i)[1]}" r="3.6" fill="var(--ink)"/>`).join('')}<line class="ray" stroke="var(--ink)" stroke-width="2" stroke-dasharray="3 4"/><rect class="blk" x="38" y="38" width="24" height="24" fill="var(--ink)"/><circle class="you" r="8" fill="var(--ink)"/></svg>${NAMES.map((n, i) => `<button type="button" data-go="${i}" aria-label="${n}" style="left:${DOT(i)[0]}%;top:${DOT(i)[1]}%"></button>`).join('')}<button type="button" class="mid" data-do="index" aria-label="All sides" aria-expanded="false"></button></nav>
    <p class="tip">Scroll to walk round.<br>Drag to turn the block.</p>
    <div class="idx" role="dialog" aria-label="All sides">${NAMES.map((n, i) => `<button type="button" data-go="${i}">${n}</button>`).join('')}<button type="button" class="x" data-do="index">Close</button></div></div><div class="road"></div>`;

  const $ = s => scroller.querySelector(s), $$ = s => [...scroller.querySelectorAll(s)], stage = $('.stage'), cv = $('canvas.gl'), chs = $$('.ch'), idx = $('.idx'), glide = makeGlide(scroller);
  const track = makeTrack(CH, i => i === CH - 1 ? .8 : 1.1, () => 1.9); let W0 = 0, H0 = 0, dpr = 1, narrow = false, fitC = [], fitF = [], live = false, raf = 0, then = 0, pos = null, dirty = true, sig = '';
  let pose = 0, poseTo = 0, drag = null, tilt = 0, tiltTo = 0, intro = 0, chNow = 0;   // pose: -1 one flat side, 0 the corner, 1 the other

  // little flat icons for the two pictures that aren't words
  $$('.see canvas').forEach(c => { const i = +c.dataset.i, x = c.getContext('2d'); x.fillStyle = x.strokeStyle = IMG[i][3]; IMG[i][0](x); });

  // ---------- WebGL ----------
  let gl = cv.getContext('webgl2', { antialias: true, alpha: false, powerPreference: 'high-performance' }), P, hulls = new Map(), sun;
  function boot() {
    P = { hull: program(gl, VS, FS), floor: program(gl, FLOOR_VS, FLOOR), depth: program(gl, DEPTH, 'void main(){}') };
    sun = depthMap(gl, 2048, true); hulls.clear(); gl.enable(gl.DEPTH_TEST); gl.enable(gl.CULL_FACE);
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
  const elev = y => 24 * Math.max(0, Math.sin(2 * y * Math.PI / 180)) ** .8;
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
      const u = pr.u; gl.useProgram(pr.p); tex(gl, 0, sun.t, u.sh); tex(gl, 1, m.top.t, u.top); gl.uniform3fv(u.size, size); gl.uniform3fv(u.sun, S0); gl.uniform1f(u.texel, 1 / 2048); gl.uniformMatrix4fv(u.lvp, false, lvp); gl.uniform1f(u.lit, lit);
      if (pr === P.hull) { gl.uniformMatrix4fv(u.vp, false, vp); gl.uniform3fv(u.ca, lin(IMG[k][3])); gl.uniform3fv(u.cb, lin(IMG[k + 1][3])); gl.uniform3fv(u.ct, tp); gl.drawElements(gl.TRIANGLES, n, gl.UNSIGNED_INT, 0); }
      else { gl.uniform3fv(u.g0, lin(g0[0])); gl.uniform3fv(u.g1, lin(g1[0])); gl.uniform3fv(u.ri, ri); gl.uniform3fv(u.upv, up); gl.uniform3fv(u.fw, fw); gl.uniform3fv(u.mid, mid); gl.uniform4f(u.fr, hw, hh, ox, oy); gl.uniform1f(u.sweep, odd ? f : 0); gl.depthFunc(gl.LEQUAL); gl.drawArrays(gl.TRIANGLES, 0, 3); }
    }
  }
  // without WebGL: the same two faces, drawn as the corner of a flat box
  let c2; const faces = {};
  function flat(s) {
    c2 ||= cv.getContext('2d'); if (!c2) return; const c = Math.round((s.k - (s.yaw < 45 ? .5 : 0)) / 2 - .01), g = GROUND[clamp(c, 0, CH - 1)], i = clamp(c, 0, CH - 1) * 2; c2.setTransform(1, 0, 0, 1, 0, 0); c2.fillStyle = g[0]; c2.fillRect(0, 0, cv.width, cv.height);
    [0, 1].forEach(n => { const [d, w, h, col] = IMG[i + n], F = faces[i + n] ||= (() => { const o = new OffscreenCanvas(900, 480), x = o.getContext('2d'); x.fillStyle = x.strokeStyle = col; d(x); return o; })(); const z = s.sx * dpr * .707; c2.setTransform(z, (n ? -.4 : .4) * z, 0, z * 1.3, s.cx * dpr + (n ? .06 * z : -w * z - .06 * z), s.cy * dpr - (n ? 0 : w * .4 * z)); c2.drawImage(F, 0, -h * .35, w, h); });
  }

  // ---------- fit the block between the words ----------
  const hullOf = p => { p = [...p].sort((a, b) => a[0] - b[0] || a[1] - b[1]); const h = q => { const o = []; for (const v of q) { while (o.length > 1 && (o.at(-1)[0] - o.at(-2)[0]) * (v[1] - o.at(-2)[1]) <= (o.at(-1)[1] - o.at(-2)[1]) * (v[0] - o.at(-2)[0])) o.pop(); o.push(v); } o.pop(); return o; }; return [...h(p), ...h(p.reverse())]; };
  const apart = (P1, [l, t, r, b]) => { const q = [[l, t], [r, t], [r, b], [l, b]], ax = [[1, 0], [0, 1], ...P1.map((v, i) => { const w = P1[(i + 1) % P1.length]; return [v[1] - w[1], w[0] - v[0]]; })]; return ax.some(([x, y]) => { const f = s => s.map(v => v[0] * x + v[1] * y), a = f(P1), c = f(q); return Math.max(...a) <= Math.min(...c) || Math.max(...c) <= Math.min(...a); }); };
  function best(k, yaw, rects) {
    const q = box(k), h = lerp(q.h, q.h2, yaw / 90), a = yaw * Math.PI / 180, e = elev(yaw) * Math.PI / 180, pts = [];
    for (const x of [-.5, .5]) for (const z of [-.5, .5]) for (const y of [-.5, .5]) pts.push([x * q.a * Math.cos(a) - z * q.b * Math.sin(a), -(y * h * Math.cos(e) - (x * q.a * Math.sin(a) + z * q.b * Math.cos(a)) * Math.sin(e))]);
    const H1 = hullOf(pts), ex = Math.max(...pts.map(p => p[0])), ey = Math.max(...pts.map(p => p[1])); let top = { s: 0, cx: W0 / 2, cy: H0 * .52 }; const all = [];
    for (let c = .3; c <= .72; c += .03) for (const dx of narrow ? [0] : [0, .02, -.02, .045, -.045]) { let lo = 0, hi = Math.min((W0 / 2 - 14) / ex, (Math.min(c, 1 - c) * H0 - 14) / ey, 100 * W0 / 1440 + 20); const cx = W0 * (.5 + dx), cy = H0 * c, ok = s => rects.every(r => apart(H1.map(p => [cx + p[0] * s, cy + p[1] * s]), r)); if (!ok(hi)) for (let i = 0; i < 11; i++) { const m = (lo + hi) / 2; ok(m) ? lo = m : hi = m; } else lo = hi; lo -= Math.abs(dx) * 8; all.push({ s: lo, cx, cy }); if (lo > top.s) top = all.at(-1); }
    if (top.s < Math.min(W0, H0) / 60) return { s: Math.min(W0, H0) / 40, cx: W0 / 2, cy: H0 * .52 };
    const ok = all.filter(p => p.s > top.s * .97 && p.cx === top.cx).sort((p, q) => p.cy - q.cy), z = ok[ok.length >> 1]; return { s: top.s * .97, cx: top.cx, cy: z.cy };
  }
  // if the device can't keep up, draw fewer pixels rather than fewer frames
  let q = 1, slow = 0, drawn = 0, still = false, lull = 0;   // still: nothing has moved for a moment, so draw it once at full sharpness
  const size = () => { dpr = Math.min(devicePixelRatio || 1, 2, Math.sqrt(4e6 / (W0 * H0))) * (still ? 1 : q); cv.width = Math.round(W0 * dpr); cv.height = Math.round(H0 * dpr); dirty = true; };
  const pace = ms => { if (!drawn) { lull += ms; if (q < 1 && !still && lull > 320) { still = true; size(); } return; } lull = 0; if (still || ms > 400) { drawn = 0; return; } drawn = 0; slow = ms > 30 ? slow + 1 : Math.max(0, slow - 2); if (slow > 9 && q > .45) { q *= .78; slow = 0; size(); } };
  function plan() {
    if (H0 && W0 === scroller.clientWidth && H0 === scroller.clientHeight) return; const wasH = H0; W0 = scroller.clientWidth; H0 = scroller.clientHeight; if (!W0 || !H0) return;
    size();
    narrow = W0 / H0 < 1.12 || W0 < 600; stage.classList.toggle('narrow', narrow); stage.classList.toggle('short', H0 < 480); stage.style.setProperty('--u', clamp(Math.min(W0 / 1440, H0 / 900), .6, 1.5)); stage.style.setProperty('--m', (narrow ? 20 : clamp(W0 * .033, 24, 60)) + 'px');
    const pad = narrow ? 10 : 18, r = (e, p = pad) => [e.offsetLeft - p, e.offsetTop - p, e.offsetLeft + e.offsetWidth + p, e.offsetTop + e.offsetHeight + p];
    chs.forEach(c => { const q = [c.querySelector('.a'), c.querySelector('.b')]; q.forEach(e => { if (e) e.style.minHeight = ''; }); if (!c.classList.contains('solo')) { const m = Math.max(...q.map(e => e.offsetHeight)); q.forEach(e => { e.style.minHeight = m + 'px'; }); } });
    fitC = chs.map((c, i) => { if (narrow && c.classList.contains('solo')) c.style.setProperty('--b2', c.querySelector('.b').offsetHeight + 40 + 'px'); const rs = [r($('.me'), 8), r($('.dial'), 8), ...[...c.children].map(x => r(x))]; return [best(i * 2, 0, rs), best(i * 2, 45, rs), best(i * 2, 90, rs)]; });
    fitF = IMG.map(([, w, h]) => ({ s: Math.min(W0 * .8 / w, H0 * .56 / h), cx: W0 / 2, cy: H0 * .52 }));
    $('.road').style.height = track.total * H0 + 'px'; if (wasH && pos !== null) scroller.scrollTop = pos * H0; dirty = true;
  }

  // ---------- one frame ----------
  function state() {
    const r = track.read(pos), hop = calm(), t = hop ? (r.t > .5 ? 1 : 0) : r.t, c = hop && t ? r.i + 1 : r.i, go = hop ? 0 : t; let k = c * 2, yaw, fit; chNow = go > .5 ? c + 1 : c;
    const mix = (a, b, f) => ({ s: Math.exp(lerp(Math.log(a.s), Math.log(b.s), f)), cx: lerp(a.cx, b.cx, f), cy: lerp(a.cy, b.cy, f) });
    if (!go) {
      const p = clamp(pose + (drag?.d || 0), -1, 1); yaw = 45 + p * 45; const ends = Math.abs(p); if (ends < 1) yaw += tilt * (1 - ends) + (hop ? 0 : (r.hold - .5) * 9 * (1 - ends)) ; yaw = clamp(yaw, 0, 90); yaw = lerp(0, yaw, intro);
      const F3 = fitC[c], w = Math.abs(yaw - 45) / 45; fit = mix(F3[1], F3[yaw < 45 ? 0 : 2], smooth(w));
    } else {
      // corner, then a flat side, then the next flat side, then the next corner, lingering at each flat side
      const e = f => lerp(f, f * f * (3 - 2 * f), .75), y0 = clamp(45 + tilt + 4.5, 0, 90), y2 = clamp(45 + tilt - 4.5, 0, 90), n = c * 2 + 1;
      const from = mix(fitC[c][1], fitC[c][2], smooth((y0 - 45) / 45)), to = mix(fitC[c + 1][1], fitC[c + 1][0], smooth((45 - y2) / 45));
      if (go < .3) { const f = e(go / .3); yaw = lerp(y0, 90, f); fit = mix(from, fitF[n], f); }
      else if (go < .7) { const f = e((go - .3) / .4); k = n; yaw = f * 90; fit = mix(fitF[n], fitF[n + 1], f); const dip = Math.sin(f * Math.PI); fit.s *= 1 - dip * .22; }
      else { const f = e((go - .7) / .3); k = n + 1; yaw = lerp(0, y2, f); fit = mix(fitF[n + 1], to, f); }
    }
    return { r, go, c, k, yaw, el: elev(yaw), sx: fit.s, cx: fit.cx, cy: fit.cy };
  }
  const dialSq = $('.blk'), you = $('.you'), ray = $('.ray'), tip = $('.tip'); let last = {};
  function draw() {
    const s = state(), key = [s.k, s.yaw.toFixed(2), s.sx.toFixed(3), s.cx.toFixed(1), s.cy.toFixed(1)].join();
    if (key !== sig || dirty) { if (still && key !== sig) { still = false; size(); } sig = key; dirty = false; drawn = 1; if (gl) { if (!gl.isContextLost()) render(s); } else flat(s); }
    const a = (90 + (s.c + smooth(s.go)) * 360 / CH) * Math.PI / 180, x = 50 + 40 * Math.cos(a), y = 50 + 40 * Math.sin(a);
    you.setAttribute('cx', x); you.setAttribute('cy', y); ray.setAttribute('x1', x); ray.setAttribute('y1', y); ray.setAttribute('x2', 50); ray.setAttribute('y2', 50); dialSq.setAttribute('transform', `rotate(${-(s.k * 90 + s.yaw - 45)} 50 50)`);
    const show = intro < .55 ? 0 : s.go ? 0 : 1, out = s.go < .5 ? clamp(1 - s.go * 7) : clamp(1 - (1 - s.go) * 7), on = s.go > .5 ? s.c + 1 : s.c, o = show || (intro < .55 ? 0 : out);
    if (last.on !== on || last.o !== o) {
      chs.forEach((c, i) => { const v = i === on ? o : 0; c.style.visibility = v > 0 ? 'visible' : 'hidden'; if (i === on) { c.style.opacity = v; const d = (1 - v) * 60; for (const e of c.children) e.style.transform = `translateX(${e.className === 'b' ? d : -d}px)`; } });
      const ink = GROUND[on]; stage.style.setProperty('--ink', ink[2]); stage.style.setProperty('--gr', ink[0]); last = { on, o };
      $$('[data-go]').forEach(b => +b.dataset.go === on ? b.setAttribute('aria-current', 'true') : b.removeAttribute('aria-current'));
    }
    tip.style.opacity = on === 0 && o === 1 && pos < .5 && pose === 0 ? 1 : 0;
  }
  function frame(now) {
    if (!live) return; raf = requestAnimationFrame(frame); pace(now - then); const dt = Math.min(.05, (now - then) / 1000 || .016); then = now;
    const goal = scroller.scrollTop / H0, d = goal - pos; pos = Math.abs(d) < .0004 || calm() ? goal : pos + d * (1 - Math.exp(-dt * 8));
    const to = (v, w, k) => Math.abs(w - v) < .0015 ? w : v + (w - v) * (1 - Math.exp(-dt * k)); pose = to(pose, poseTo, calm() ? 1e3 : 6); tilt = to(tilt, calm() ? 0 : tiltTo, 5); intro = calm() ? 1 : Math.min(1, intro + dt / 1.5 * (1.15 - intro));
    if (poseTo && Math.abs(goal - faceAt) > .15) face(0); draw();
  }
  let faceAt = 0; const face = p => { poseTo = p; faceAt = scroller.scrollTop / H0; $$('.see').forEach(b => b.setAttribute('aria-pressed', p !== 0 && b.dataset.pose === (p < 0 ? 'a' : 'b') && +b.closest('.ch').dataset.c === chNow)); };
  const goto = i => { face(0); glide.to(track.mid(i) * H0); };

  // ---------- turning it by hand ----------
  cv.addEventListener('pointerdown', e => { drag = { x: e.clientX, d: 0, moved: 0 }; cv.setPointerCapture(e.pointerId); cv.classList.add('held'); });
  cv.addEventListener('pointermove', e => { if (drag) { drag.d = clamp(pose + (drag.x - e.clientX) / Math.min(W0 * .32, 420), -1, 1) - pose; drag.moved = Math.max(drag.moved, Math.abs(e.clientX - drag.x)); } else if (e.pointerType === 'mouse') tiltTo = (e.clientX / W0 - .5) * -9; });
  const drop = e => { if (!drag) return; const g = drag; pose = clamp(pose + g.d, -1, 1); drag = null; cv.classList.remove('held'); if (e.type === 'pointerup' && g.moved < 6) { face(poseTo ? 0 : e.clientX < W0 / 2 ? -1 : 1); } else face(Math.abs(pose) > .55 ? Math.sign(pose) : 0); };
  cv.addEventListener('pointerup', drop); cv.addEventListener('pointercancel', drop); cv.addEventListener('pointerleave', () => { tiltTo = 0; });
  const index = on => { idx.classList.toggle('on', on); $('.mid').setAttribute('aria-expanded', on); chs.forEach(c => { c.inert = on; }); if (on) idx.querySelector('[aria-current]')?.focus({ preventScroll: true }); else if (root.activeElement?.closest('.idx')) $('.mid').focus({ preventScroll: true }); };
  scroller.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.go) { index(false); return goto(+b.dataset.go); }
    if (b.dataset.pose) { const p = b.dataset.pose === 'a' ? -1 : 1; return face(poseTo === p ? 0 : p); }
    ({ copy: () => copyText(b, me.email), cv: resume, top: () => goto(0), index: () => index(!idx.classList.contains('on')) })[b.dataset.do]?.();
  });
  root.addEventListener('keydown', e => {
    if (e.key === 'Escape') return index(false); const d = { ArrowRight: 1, PageDown: 1, ArrowLeft: -1, PageUp: -1 }[e.key]; if (!d || idx.classList.contains('on')) return; e.preventDefault();
    if (e.key.startsWith('Page')) goto(clamp(chNow + d, 0, CH - 1)); else face(clamp(poseTo + d, -1, 1));
  });
  cv.addEventListener('webglcontextlost', e => e.preventDefault()); cv.addEventListener('webglcontextrestored', () => { boot(); dirty = true; });
  if (gl) try { boot(); } catch (e) { console.warn(e); gl = null; cv.replaceWith(cv.cloneNode()); }
  // carve the next blocks while nothing else is going on
  let ahead = 2; const quiet = f => (self.requestIdleCallback || (g => setTimeout(g, 60)))(f); const soon = () => { if (!gl || ahead > 14) return; if (live) { meshes[ahead] ||= carve(ahead); ahead++; } setTimeout(() => quiet(soon), live ? 40 : 600); };
  if (gl) { meshes[0] = carve(0); }
  const ro = new ResizeObserver(() => { if (live) { plan(); draw(); } });
  return {
    start() { live = true; plan(); if (pos === null) pos = scroller.scrollTop / H0; if (pos > .3) intro = 1; then = performance.now(); draw(); ro.observe(scroller); cancelAnimationFrame(raf); raf = requestAnimationFrame(frame); if (ahead === 2) setTimeout(() => quiet(soon), 1500); },
    stop() { live = false; cancelAnimationFrame(raf); glide.stop(); ro.disconnect(); drag = null; },
    goto, face, stops: () => track.at.map((_, i) => track.mid(i)), meshes,
  };
}
