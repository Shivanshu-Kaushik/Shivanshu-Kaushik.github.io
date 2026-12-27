import * as data from './data.js';
import { calm } from './util.js';

const WORLDS = [
  { id: 'find', name: 'Spot the mistake', say: 'A puzzle. Each mistake hides a project.', bg: '#022F26', fg: '#FFFFFF', door: ['#FF9CC2', '#022F26'], font: "800 1em 'Anek Latin'", stretch: '125%', faces: ["800 20px 'Anek Latin'", "500 20px 'Anek Latin'"] },
  { id: 'walk', name: 'The long way round', say: 'A road that turns out to be something else.', bg: '#FFD24A', fg: '#16213E', door: ['#FF5A36', '#16213E'], font: "700 1em 'Familjen Grotesk'", faces: ["700 20px 'Familjen Grotesk'", "500 20px 'Familjen Grotesk'"] },
  { id: 'turn', name: 'Two sides', say: 'One solid block that never reads the same twice.', bg: '#14141F', fg: '#FFFFFF', door: ['#F6B93B', '#14141F'], font: "800 1em 'Anybody'", stretch: '85%', faces: ["800 20px 'Anybody'", "900 20px 'Anybody'", "500 20px 'Archivo'"] },
  { id: 'fold', name: 'One sheet', say: 'A piece of paper that becomes each project.', bg: '#E8391F', fg: '#FFFFFF', door: ['#B5D0E4', '#17203A'], font: "400 1em 'Young Serif'", faces: ["400 20px 'Young Serif'", "500 20px 'Hanken Grotesk'"] },
];
const $ = s => document.querySelector(s);
const by = id => WORLDS.find(w => w.id === id);
const box = $('#worlds'), sw = $('#switch'), picker = $('#picker'), doors = $('#doors'), cover = $('#cover'), cv = $('#cv');
let now = null, busy = false, back = null;

// ---------- one world at a time, each in its own shadow root ----------
async function open(w) {
  if (!w.host) {
    const mod = await import(`./world-${w.id}.js`);
    await Promise.all(w.faces.map(f => document.fonts.load(f, 'Aa₹').catch(() => {})));
    w.host = document.createElement('section');
    w.host.className = 'world';
    w.host.setAttribute('aria-label', `${data.me.name}: ${w.name}`);
    box.append(w.host);
    w.host.classList.add('on');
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
    w.live = await mod.mount({ root, scroller: root.querySelector('.scroller'), data, resume: showResume });
  }
  return w;
}
function show(w) {
  for (const o of WORLDS) if (o.host && o !== w) { o.live?.stop(); o.host.classList.remove('on'); o.host.inert = true; }
  w.host.classList.add('on'); w.host.inert = false;
  w.live.start();
  now = w; clearBar();
  sw.style.setProperty('--b', w.bg); sw.style.setProperty('--f', w.fg);
  sw.setAttribute('aria-label', `Change world. You are in ${w.name}.`);
  sw.querySelectorAll('.four i').forEach((d, i) => d.classList.toggle('on', WORLDS[i] === w));
  doors.querySelectorAll('.door').forEach(d => {
    const on = d.dataset.id === w.id;
    d.querySelector('.here').hidden = !on; d.toggleAttribute('aria-current', on); if (on) d.setAttribute('aria-current', 'true');
  });
  try { localStorage.setItem('sk-world', w.id); } catch {}
  try { history.replaceState(null, '', '#' + w.id); } catch {}
}

// ---------- the trip between worlds: cover, swap out of sight, uncover ----------
const run = (el, frames, o) => el.animate(frames, { fill: 'both', ...o }).finished;
const range = n => Array.from({ length: n }, (_, i) => i);
const IN = 'cubic-bezier(.65,0,.2,1)', OUT = 'cubic-bezier(.7,0,.3,1)';
const TRIPS = {
  find(c) {
    c.innerHTML = '<div class="p" style="background:#FF9CC2"></div><div class="p" style="background:#00B069"></div>';
    const [a, b] = c.children, off = 'calc(-130vmax - 50vw)', on = 'calc(130vmax + 50vw)';
    return {
      in: () => Promise.all([run(a, [{ transform: `translateX(${off})` }, { transform: 'none' }], { duration: 760, easing: IN }), run(b, [{ transform: `translateX(${on})` }, { transform: 'none' }], { duration: 760, easing: IN })]),
      out: () => Promise.all([run(a, [{ transform: 'none' }, { transform: `translateX(${on})` }], { duration: 760, easing: OUT }), run(b, [{ transform: 'none' }, { transform: `translateX(${off})` }], { duration: 760, easing: OUT })]),
    };
  },
  walk(c) {
    const col = ['#FF5A36', '#16213E', '#8CCBFF', '#FFD24A', '#C9F0D3', '#0F5C46', '#CDB8FF', '#FFB3C4', '#FFFFFF'], ink = ['#16213E', '#CFE3FF', '#fff', '#16213E', '#FF5A36', '#FFD24A', '#16213E', '#FF5A36', '#FF5A36'];
    c.innerHTML = [...'SHIVANSHU'].map((l, i) => `<div class="p" style="left:calc(${i} * 100% / 9);width:calc(100% / 9 + 1px);background:${col[i]};color:${ink[i]}">${l}</div>`).join('');
    const p = [...c.children];
    return {
      in: () => Promise.all(p.map((e, i) => run(e, [{ transform: 'translateY(-101%)' }, { transform: 'none' }], { duration: 520, delay: i * 42, easing: IN }))),
      out: () => Promise.all(p.map((e, i) => run(e, [{ transform: 'none' }, { transform: 'translateY(101%)' }], { duration: 520, delay: i * 42, easing: OUT }))),
    };
  },
  turn(c) {
    const n = innerWidth < 700 ? 5 : 8, col = ['#E8391F', '#2536C9', '#E8391F', '#F6B93B', '#2536C9', '#E8391F', '#2536C9', '#F6B93B'];
    c.innerHTML = range(n).map(i => `<div class="p" style="left:calc(${i} * 100% / ${n} - 1px);width:calc(100% / ${n} + 2px);background:${col[i]}"></div>`).join('');
    const p = [...c.children];
    return {
      in: () => Promise.all(p.map((e, i) => run(e, [{ transform: 'rotateY(90deg)' }, { transform: 'rotateY(0deg)' }], { duration: 560, delay: i * 48, easing: IN }))),
      out: () => Promise.all(p.map((e, i) => run(e, [{ transform: 'rotateY(0deg)' }, { transform: 'rotateY(-90deg)' }], { duration: 560, delay: i * 48, easing: OUT }))),
    };
  },
  fold(c) {
    const n = 5;
    c.innerHTML = range(n).map(i => `<div class="p" style="top:calc(${i} * 100% / ${n} - 1px);height:calc(100% / ${n} + 2px);background:linear-gradient(${i % 2 ? '#F1F3F5,#FFFFFF' : '#FFFFFF,#E9EDF1'})"></div>`).join('');
    const p = [...c.children];
    return {
      in: () => Promise.all(p.map((e, i) => run(e, [{ transform: 'rotateX(-91deg)' }, { transform: 'rotateX(0deg)' }], { duration: 330, delay: i * 125, easing: 'cubic-bezier(.4,0,.3,1.2)' }))),
      out: () => Promise.all(p.map((e, i) => run(e, [{ transform: 'rotateX(0deg)' }, { transform: 'rotateX(91deg)' }], { duration: 360, delay: (n - 1 - i) * 95, easing: OUT }))),
    };
  },
};
async function travel(id) {
  const w = by(id); if (busy || !w || w === now) { closePicker(); return; }
  busy = true;
  cover.className = 'on ' + id; cover.style.opacity = 1;
  const trip = calm() ? null : TRIPS[id](cover);
  if (!trip) { cover.innerHTML = `<div style="position:absolute;inset:0;background:${w.door[0]}"></div>`; await run(cover, [{ opacity: 0 }, { opacity: 1 }], { duration: 160 }); }
  else await trip.in();
  closePicker(true);
  try { await open(w); show(w); } catch (e) { console.error(e); if (now) { now.host.inert = false; now.live.start(); } }   // if it can't load, stay where you were
  await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)));   // first frame is drawn before we uncover it
  if (trip) await trip.out(); else await run(cover, [{ opacity: 1 }, { opacity: 0 }], { duration: 160 });
  cover.getAnimations().forEach(a => a.cancel()); cover.className = ''; cover.innerHTML = '';
  busy = false;
  now.host.shadowRoot.querySelector('.scroller').focus({ preventScroll: true });
  $('#say').textContent = `Now in ${now.name}`;
}

// ---------- the picker ----------
doors.innerHTML = WORLDS.map(w => `<button type="button" class="door" data-id="${w.id}" style="--b:${w.door[0]};--f:${w.door[1]};--art:url(img/${w.id}.jpg)">
  <span class="art"></span><span class="txt"><span class="here" hidden>You’re here</span><strong style="font:${w.font},sans-serif;${w.stretch ? `font-stretch:${w.stretch};` : ''}font-size:clamp(23px,2.25vw,35px);line-height:1.08;letter-spacing:-.02em">${w.name}</strong><em>${w.say}</em></span></button>`).join('');
const trap = (el, e) => {
  if (e.key !== 'Tab') return;
  const f = [...el.querySelectorAll('button,a[href]')].filter(x => x.offsetParent), i = f.indexOf(document.activeElement);
  if (e.shiftKey ? i <= 0 : i === f.length - 1) { e.preventDefault(); f[e.shiftKey ? f.length - 1 : 0].focus(); }
};
function openPicker() {
  if (busy) return;
  picker.hidden = false; sw.setAttribute('aria-expanded', 'true'); if (now) now.host.inert = true;
  now?.live.stop();
  if (!calm()) {
    run(picker, [{ clipPath: 'inset(0 0 100% 0)' }, { clipPath: 'inset(0 0 0% 0)' }], { duration: 480, easing: 'cubic-bezier(.2,.8,.2,1)' });
    [...doors.children].forEach((d, i) => run(d, [{ transform: 'translateY(60px)' }, { transform: 'none' }], { duration: 700, delay: 60 + i * 60, easing: 'cubic-bezier(.2,.8,.2,1)' }).then(() => d.getAnimations().forEach(a => a.cancel())));
  }
  (doors.querySelector('[aria-current]') || doors.firstChild).focus({ preventScroll: true });
}
function closePicker(quiet) {
  if (picker.hidden) return;
  picker.getAnimations().forEach(a => a.cancel());
  picker.hidden = true; sw.setAttribute('aria-expanded', 'false');
  if (!quiet && now) { now.host.inert = false; now.live.start(); sw.focus({ preventScroll: true }); }
}
sw.onclick = openPicker;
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
addEventListener('hashchange', () => { const w = by(location.hash.slice(1)); if (w && w !== now) travel(w.id); });
let first = by(location.hash.slice(1));
if (!first) try { first = by(localStorage.getItem('sk-world')); } catch {}
first ||= by('walk');
document.body.style.background = first.door[0];
await open(first); show(first);
// fetch the other worlds while nothing is happening, so the first trip to each is instant
(window.requestIdleCallback || (f => setTimeout(f, 1200)))(() => WORLDS.forEach(w => { if (w !== first) { import(`./world-${w.id}.js`); new Image().src = `img/${w.id}.jpg`; } }));
