import * as data from './data.js';
import { calm, quiet } from './util.js';

// The first one is the front page. Everyone starts there.
const WORLDS = [
  { id: 'fold', load: () => import('./world-fold.js'), name: 'One sheet', say: 'A piece of paper that folds into each project.', bg: '#E8391F', fg: '#FFFFFF', tint: '#B5D0E4', door: ['#B5D0E4', '#17203A'], font: "400 1em 'Young Serif'", faces: ["400 20px 'Young Serif'", "500 20px 'Hanken Grotesk'"] },
  { id: 'thread', load: () => import('./world-thread.js'), name: 'Follow the thread', say: 'A stitched kingfisher pulls one thread through my work.', bg: '#E3460A', fg: '#FFFFFF', tint: '#FAF4EB', door: ['#F3EBDF', '#100D1A'], font: "400 1.06em 'Bodoni 72','SK Bodoni',Baskerville", faces: ["400 20px 'SK Bodoni'", "italic 400 20px 'SK Bodoni'"] },
  { id: 'turn', load: () => import('./world-turn.js'), name: 'Two sides', say: 'Turn a solid block and it reads differently.', bg: '#14141F', fg: '#FFFFFF', tint: '#F6B93B', door: ['#F6B93B', '#14141F'], font: "800 1em 'Anybody'", stretch: '85%', faces: ["800 20px 'Anybody'", "900 20px 'Anybody'", "500 20px 'Archivo'"] },
  { id: 'walk', load: () => import('./world-walk.js'), name: 'The long way round', say: 'Walk through my name, one giant letter at a time.', bg: '#FFD24A', fg: '#16213E', tint: '#16213E', door: ['#FF5A36', '#16213E'], font: "700 1em 'Familjen Grotesk'", faces: ["700 20px 'Familjen Grotesk'", "500 20px 'Familjen Grotesk'"] },
  { id: 'find', load: () => import('./world-find.js'), name: 'Spot the mistake', say: 'A puzzle. Each mistake hides a project.', bg: '#022F26', fg: '#FFFFFF', tint: '#FF9CC2', door: ['#FF9CC2', '#022F26'], font: "800 1em 'Anek Latin'", stretch: '125%', faces: ["800 20px 'Anek Latin'", "500 20px 'Anek Latin'"] },
];
const $ = s => document.querySelector(s);
const by = id => WORLDS.find(w => w.id === id);
const box = $('#worlds'), sw = $('#switch'), picker = $('#picker'), doors = $('#doors'), cover = $('#cover'), cv = $('#cv'), poster = $('#poster'), theme = $('meta[name=theme-color]');
const wait = ms => new Promise(r => setTimeout(r, ms)), frames = () => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)));
let now = null, busy = false, back = null;

// ---------- one world at a time, each in its own shadow root ----------
const warm = w => w.warm ||= Promise.all([w.load(), ...w.faces.map(f => document.fonts.load(f, 'Aa').catch(() => {}))]).then(l => l[0]).catch(e => { w.warm = null; throw e; });   // code and lettering
async function open(w) {
  if (!w.host) {
    const mod = await warm(w);
    const host = document.createElement('section'); w.host = host;
    w.host.className = 'world';
    w.host.setAttribute('aria-label', `${data.me.name}: ${w.name}`);
    if (now) { host.style.zIndex = -1; host.inert = true; }   // built behind the one you're in, and brought forward once the cover is closed
    box.append(host); host.classList.add('on');
    const root = w.host.attachShadow({ mode: 'open' });
    root.innerHTML = `<style>
      :host{color:initial;font:initial;letter-spacing:initial;text-align:initial;cursor:initial}
      *,*::before,*::after{box-sizing:border-box}
      .scroller{position:absolute;inset:0;overflow:hidden auto;scrollbar-width:thin;scrollbar-color:currentColor transparent;outline:none;overscroll-behavior:contain;-webkit-overflow-scrolling:touch}
      button{font:inherit;color:inherit;cursor:pointer;-webkit-tap-highlight-color:transparent}
      a{-webkit-tap-highlight-color:transparent}
      h1,h2,h3,p,ul,ol,dl,dd,figure{margin:0;padding:0}ul,ol{list-style:none}
      .sr{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
      @media(prefers-reduced-motion:reduce){*,*::before,*::after{animation:none!important;transition-duration:.01ms!important}}
      ${mod.css}</style><div class="scroller" tabindex="-1"></div>`;
    try { w.live = await mod.mount({ root, scroller: root.querySelector('.scroller'), data, resume: showResume }); } catch (e) { host.remove(); w.host = null; throw e; }
  }
  return w;
}
function show(w) {
  for (const o of WORLDS) if (o.host && o !== w) { o.live?.stop(); o.host.classList.remove('on'); o.host.inert = true; }
  w.host.classList.add('on'); w.host.style.zIndex = ''; w.host.inert = false;
  w.live.start();
  now = w; clearBar();
  sw.style.setProperty('--b', w.bg); sw.style.setProperty('--f', w.fg);
  sw.setAttribute('aria-label', `Change world. You are in ${w.name}.`);
  if (w.id !== 'thread') theme.content = w.tint;   // that one changes it as you scroll
  sw.querySelectorAll('.pips i').forEach((d, i) => d.classList.toggle('on', WORLDS[i] === w));
  doors.querySelectorAll('.door').forEach(d => {
    const on = d.dataset.id === w.id;
    d.querySelector('.here').hidden = !on; d.toggleAttribute('aria-current', on); if (on) d.setAttribute('aria-current', 'true');
  });
}

// ---------- the trip between worlds: each one is made of the place you're going to ----------
// `in` covers the screen while the next world gets ready underneath. `out` turns the cover into that world's first scene.
// Only transforms and opacity move, so the picture stays smooth even while the next world is being built.
const run = (el, f, o) => el.animate(f, { fill: 'both', ...o }).finished.catch(() => {});
const range = n => Array.from({ length: n }, (_, i) => i), all = (l, f) => Promise.all([...l].map(f));
const IN = 'cubic-bezier(.65,0,.2,1)', OUT = 'cubic-bezier(.7,0,.25,1)', SOFT = 'cubic-bezier(.3,.7,.15,1)';
// the transform that lays a w x h rectangle onto any four corners
function onto(w, h, [[x0, y0], [x1, y1], [x2, y2], [x3, y3]]) {
  const a = x1 - x2, b = x3 - x2, c = x0 - x1 + x2 - x3, d = y1 - y2, e = y3 - y2, f = y0 - y1 + y2 - y3, k = a * e - b * d, g = (c * e - b * f) / k, i = (a * f - c * d) / k;
  return `matrix3d(${[(x1 - x0 + g * x1) / w, (y1 - y0 + g * y1) / w, 0, g / w, (x3 - x0 + i * x3) / h, (y3 - y0 + i * y3) / h, 0, i / h, 0, 0, 1, 0, x0, y0, 0, 1].map(v => +v.toFixed(8))})`;
}
const TRIPS = {
  // a sheet of paper unfolds over everything, then lies down on the table as the sheet you'll be folding
  fold(c) {
    const n = 5; c.innerHTML = range(n).map(i => `<div class="p" style="top:calc(${i} * 100% / ${n} - 1px);height:calc(100% / ${n} + 2px);background:linear-gradient(${i % 2 ? '#F1F3F5,#FFFFFF' : '#FFFFFF,#E9EDF1'})"></div>`).join(''); const p = [...c.children];
    return {
      in: () => all(p, (e, i) => run(e, [{ transform: 'rotateX(-91deg)' }, { transform: 'rotateX(0deg)' }], { duration: 300, delay: p.indexOf(e) * 110, easing: 'cubic-bezier(.4,0,.3,1.15)' })),
      out: async w => {
        const s = w.live.sheet?.(); if (!s) return all(p, e => run(e, [{ transform: 'rotateX(0deg)' }, { transform: 'rotateX(91deg)' }], { duration: 340, delay: (n - 1 - p.indexOf(e)) * 80, easing: OUT }));
        const W = innerWidth, H = innerHeight, page = document.createElement('div'); page.className = 'page'; const ink = document.createElement('canvas'), k = Math.min(1, 1000 / s.art.width); ink.width = s.art.width * k; ink.height = s.art.height * k; ink.getContext('2d').drawImage(s.art, 0, 0, ink.width, ink.height); page.append(ink); c.append(page); await frames(); p.forEach(e => e.remove());
        run(ink, [{ opacity: 0 }, { opacity: 0, offset: .15 }, { opacity: 1, offset: .55 }, { opacity: 1 }], { duration: 900 });
        const land = run(page, [{ transform: onto(W, H, [[0, 0], [W, 0], [W, H], [0, H]]) }, { transform: onto(W, H, s.quad) }], { duration: 900, easing: 'cubic-bezier(.6,0,.12,1)' });
        await land; await run(page, [{ opacity: 1 }, { opacity: 0 }], { duration: 260, easing: 'linear' });
      },
    };
  },
  // the kingfisher flies across, pulling linen behind it on the orange thread
  thread(c) {
    const H = innerHeight, W = innerWidth, y = H * .42, edge = 'M16 0' + range(8).map(i => `C${i % 2 ? 4 : 28} ${i * 12.5 + 3} ${i % 2 ? 4 : 28} ${i * 12.5 + 9.5} 16 ${(i + 1) * 12.5}`).join('');
    c.innerHTML = `<div class="linen"><svg class="hem" viewBox="0 0 32 100" preserveAspectRatio="none" aria-hidden="true"><path d="${edge}"/><path d="${edge}"/></svg></div><div class="flight" style="top:${y}px"><img src="img/thread/king-480.webp" alt=""></div>`;
    const [l, f] = c.children, bw = f.offsetWidth || 200;
    return {
      in: () => Promise.all([run(l, [{ transform: 'translateX(102%)' }, { transform: 'translateX(-26px)' }], { duration: 820, delay: 90, easing: 'cubic-bezier(.5,.05,.3,1)' }), run(f, [{ transform: `translate(${W + 60}px,-30%) rotate(5deg)` }, { transform: `translate(${W * .45}px,-62%) rotate(-3deg)`, offset: .5 }, { transform: `translate(${-bw - 60}px,-44%) rotate(3deg)` }], { duration: 960, easing: 'cubic-bezier(.45,.05,.4,1)' })]),
      out: w => { w.live.enter?.(); return run(l, [{ opacity: 1 }, { opacity: 0 }], { duration: 260, easing: 'linear' }); },
    };
  },
  // slats, painted on both sides, turn like an old billboard
  turn(c) {
    const n = innerWidth < 700 ? 5 : 8, col = ['#E8391F', '#2536C9', '#E8391F', '#F6B93B', '#2536C9', '#E8391F', '#2536C9', '#F6B93B'];
    c.innerHTML = range(n).map(i => `<div class="p" style="left:calc(${i} * 100% / ${n} - 1px);width:calc(100% / ${n} + 2px)"><i style="background:${col[i]}"></i><i class="bk" style="background:#F6B93B"></i></div>`).join(''); const p = [...c.children];
    return {
      in: () => all(p, e => run(e, [{ transform: 'rotateY(90deg)' }, { transform: 'rotateY(0deg)' }], { duration: 480, delay: p.indexOf(e) * 40, easing: IN })),
      out: async () => { await all(p, e => run(e, [{ transform: 'rotateY(0deg)' }, { transform: 'rotateY(-180deg)' }], { duration: 560, delay: p.indexOf(e) * 40, easing: 'cubic-bezier(.5,0,.3,1)' })); await run(c, [{ opacity: 1 }, { opacity: 0 }], { duration: 260, easing: 'linear' }); },
    };
  },
  // nine coloured strips drop, and the letters built on them rise
  walk(c) {
    const col = ['#FF5A36', '#16213E', '#8CCBFF', '#FFD24A', '#C9F0D3', '#0F5C46', '#CDB8FF', '#FFB3C4', '#FFFFFF'];
    c.innerHTML = col.map((b, i) => `<div class="p" style="left:calc(${i} * 100% / 9);width:calc(100% / 9 + 1px);background:${b}"></div>`).join(''); const p = [...c.children];
    return {
      in: () => all(p, e => run(e, [{ transform: 'translateY(-101%)' }, { transform: 'none' }], { duration: 480, delay: p.indexOf(e) * 38, easing: IN })),
      out: w => { w.live.enter?.(); return all(p, e => run(e, [{ transform: 'none' }, { transform: 'translateY(101%)' }], { duration: 560, delay: p.indexOf(e) * 38, easing: OUT })); },
    };
  },
  // two inks slide over each other. Where they agree, they print dark
  find(c) {
    c.innerHTML = '<div class="p" style="background:#FF9CC2"></div><div class="p" style="background:#00B069"></div>'; const [a, b] = c.children, off = 'calc(-130vmax - 50vw)', on = 'calc(130vmax + 50vw)', go = (f, t, e) => Promise.all([run(a, [{ transform: f[0] }, { transform: t[0] }], { duration: 680, easing: e }), run(b, [{ transform: f[1] }, { transform: t[1] }], { duration: 680, easing: e })]);
    return { in: () => go([`translateX(${off})`, `translateX(${on})`], ['none', 'none'], IN), out: () => go(['none', 'none'], [`translateX(${on})`, `translateX(${off})`], OUT) };
  },
};
const note = t => { $('#say').textContent = t; const p = document.createElement('p'); p.className = 'note'; p.setAttribute('aria-hidden', 'true'); p.textContent = t; document.body.append(p); setTimeout(() => p.remove(), 6000); };
async function travel(id) {
  const w = by(id); if (busy || !w || w === now) { closePicker(); return; }
  busy = true; document.documentElement.dataset.trip = id; cover.className = 'on ' + id; cover.style.opacity = 1;
  const soft = calm(), trip = soft ? null : TRIPS[id](cover); let slow;
  if (!trip) cover.innerHTML = `<div style="position:absolute;inset:0;background:${w.door[0]}"></div>`;
  const covered = trip ? trip.in() : run(cover, [{ opacity: 0 }, { opacity: 1 }], { duration: 160 });
  try {
    await frames(); const ready = open(w); ready.catch(() => {}); await covered; closePicker(true);
    slow = setTimeout(() => { const s = document.createElement('p'); s.className = 'soon'; s.textContent = `Opening ${w.name}`; cover.append(s); }, 700);
    await ready; show(w); await wait(20); await frames();   // its first frame is drawn before we uncover it
  } catch (e) { console.error(e); if (now) show(now); note(`${w.name} didn’t load. Check your connection, then refresh the page.`); }
  clearTimeout(slow); cover.querySelector('.soon')?.remove();
  if (trip && now === w) await Promise.race([trip.out(w), wait(2600)]); else await run(cover, [{ opacity: 1 }, { opacity: 0 }], { duration: 200 });
  cover.getAnimations({ subtree: true }).forEach(a => a.cancel()); cover.className = ''; cover.innerHTML = ''; delete document.documentElement.dataset.trip; busy = false;
  now.host.shadowRoot.querySelector('.scroller').focus({ preventScroll: true }); if (now === w) $('#say').textContent = `Now in ${now.name}`;
}

// ---------- the picker ----------
const pics = (id, f) => [320, 640].map(w => `img/door-${id}-${w}.${f} ${w}w`).join(', '), SIZE = '(max-width:899px) 44vw, (max-width:1500px) 40vw, 600px';
doors.innerHTML = WORLDS.map(w => `<button type="button" class="door" data-id="${w.id}" style="--b:${w.door[0]};--f:${w.door[1]}">
  <picture class="art"><source type="image/avif" sizes="${SIZE}" data-s="${pics(w.id, 'avif')}"><img alt="" width="640" height="758" sizes="${SIZE}" data-s="${pics(w.id, 'webp')}" decoding="async"></picture><span class="txt"><span class="here" hidden>You’re here</span><strong style="font:${w.font},serif;${w.stretch ? `font-stretch:${w.stretch};` : ''}">${w.name}</strong><em>${w.say}</em></span></button>`).join('');
// the pictures on the doors: fetched once the page you came for has finished, or when you reach for the button
const paintDoors = () => { doors.querySelectorAll('[data-s]').forEach(e => { e.srcset = e.dataset.s; delete e.dataset.s; }); };
const trap = (el, e) => {
  if (e.key !== 'Tab') return;
  const f = [...el.querySelectorAll('button,a[href]')].filter(x => x.offsetParent), i = f.indexOf(document.activeElement);
  if (e.shiftKey ? i <= 0 : i === f.length - 1) { e.preventDefault(); f[e.shiftKey ? f.length - 1 : 0].focus(); }
};
function openPicker() {
  if (busy) return;
  paintDoors(); picker.hidden = false; sw.setAttribute('aria-expanded', 'true'); if (now) now.host.inert = true;
  now?.live.stop();
  if (!calm()) {
    run(picker, [{ transform: 'translateY(-100%)' }, { transform: 'none' }], { duration: 460, easing: SOFT }).then(() => picker.getAnimations().forEach(a => a.cancel()));
    [...doors.children].forEach((d, i) => run(d.querySelector('.txt'), [{ transform: 'translateY(40px)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 480, delay: 120 + i * 45, easing: SOFT }).then(() => d.querySelector('.txt').getAnimations().forEach(a => a.cancel())));
  }
  (doors.querySelector('[aria-current]') || doors.firstChild).focus({ preventScroll: true });
}
function closePicker(quiet) {
  if (picker.hidden) return;
  picker.getAnimations().forEach(a => a.cancel());
  picker.hidden = true; sw.setAttribute('aria-expanded', 'false');
  if (!quiet && now) { now.host.inert = false; now.live.start(); sw.focus({ preventScroll: true }); }
}
sw.onclick = openPicker; sw.addEventListener('pointerenter', paintDoors, { once: true });
for (const ev of ['pointerover', 'pointerdown', 'focusin']) doors.addEventListener(ev, e => { const d = e.target.closest?.('.door'); if (d) warm(by(d.dataset.id)).catch(() => {}); }, { passive: true });   // start fetching as soon as you reach for a door
$('#picker-close').onclick = () => closePicker();
doors.onclick = e => { const d = e.target.closest('.door'); if (d) travel(d.dataset.id); };
picker.onkeydown = e => {
  trap(picker, e);
  if (e.key === 'Escape') closePicker();
  const k = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
  if (k) { const l = [...doors.children], i = l.indexOf(document.activeElement); e.preventDefault(); l[(i + k + l.length) % l.length].focus(); }
};

// ---------- the résumé, a plain sheet that any world can ask for ----------
const pdf = document.querySelector('meta[name=resume-pdf]')?.content;
function showResume() {
  const { me, jobs, school, invoice, xray, belt, awards, skills } = data;
  const job = j => `<h4>${j.title}${j.kind === 'Trainee' ? ', trainee' : ''}, ${j.org}<span>${j.when}</span></h4><p>${j.city}. ${j.note}</p>`;
  const proj = p => `<h4>${p.title}<span>${p.where}</span></h4><p>${p.what} ${p.part || ''}</p><p>${p.tools.join(', ')}${p.code ? `. <a href="${p.code}" target="_blank" rel="noopener">Code on GitHub</a>` : ''}</p>`;
  cv.innerHTML = `<div class="sheet"><div class="top"><div><h2 id="cv-title">${me.name}</h2><p>${me.role}, ${me.at}</p><p><a href="mailto:${me.email}">${me.email}</a></p><p><a href="${me.linkedin}" target="_blank" rel="noopener">LinkedIn</a>, <a href="${me.github}" target="_blank" rel="noopener">GitHub</a></p></div><div class="do">${pdf ? `<a class="dl" href="${pdf}" download>Download PDF</a>` : ''}<button type="button">Close</button></div></div>
  <h3>Experience</h3>${job(jobs.now)}${job(jobs.trainee)}${job(jobs.ibm)}
  <h3>Projects</h3>${proj(invoice)}${proj(xray)}${proj(belt)}
  <h3>Education</h3><h4>${school.title}, ${school.org}<span>${school.when}</span></h4><p>${school.note}</p>
  <h3>Skills</h3><p><b>AI agents:</b> ${skills.agents.join(', ')}</p><p><b>Computer vision:</b> ${skills.vision.join(', ')}</p><p><b>Both:</b> ${skills.both.join(', ')}</p><p><b>Also:</b> ${skills.also.join(', ')}</p>
  <h3>Certificate and award</h3>${awards.map(a => `<h4>${a.title}</h4><p>${a.note}</p>`).join('')}</div>`;
  back = now.host.shadowRoot.activeElement; cv.hidden = false; now.host.inert = true; cv.scrollTop = 0; now.live.stop();
  if (!calm()) run(cv.firstChild, [{ transform: 'translateY(50px)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 420, easing: 'cubic-bezier(.2,.8,.2,1)' });
  cv.querySelector('button').onclick = hideResume; cv.querySelector('button').focus({ preventScroll: true });
}
function hideResume() { cv.hidden = true; now.host.inert = false; now.live.start(); back?.focus({ preventScroll: true }); }
cv.onclick = e => { if (e.target === cv) hideResume(); };
cv.onkeydown = e => { trap(cv, e); if (e.key === 'Escape') hideResume(); };

// keep the button clear of a scrollbar, where the system shows one
const clearBar = () => { const s = now?.host.shadowRoot.querySelector('.scroller'); if (s) document.documentElement.style.setProperty('--sbw', s.offsetWidth - s.clientWidth + 'px'); };
addEventListener('resize', clearBar);

self.portfolio = { WORLDS, travel };   // handy in the console

// ---------- start ----------
document.addEventListener('visibilitychange', () => { if (!now || !picker.hidden || !cv.hidden) return; document.hidden ? now.live.stop() : now.live.start(); });
// Always the front page, whatever was open last time. (A link ending in ?theme=turn, thread, walk or find still opens that one.)
const asked = by(new URLSearchParams(location.search).get('theme')), first = asked || WORLDS[0];
if (location.hash) try { history.replaceState(null, '', location.pathname + location.search); } catch {}
document.body.style.background = first.door[0];
try { await open(first); } catch (e) { console.error(e); await wait(900); await open(first); }   // one more try on a shaky line
show(first);
if (poster) { await frames(); await run(poster, [{ opacity: 1 }, { opacity: 0 }], { duration: 260, easing: 'linear' }); poster.remove(); }
document.documentElement.classList.add('ready');
// once everything here has settled, and unless the visitor is saving data, fetch what the other doors need
const line = navigator.connection, thrifty = line?.saveData || /2g/.test(line?.effectiveType || '');
setTimeout(() => quiet(async () => { if (thrifty) return; paintDoors(); for (const w of WORLDS) if (w !== first) { await warm(w).catch(() => {}); await wait(250); } }), 2200);
