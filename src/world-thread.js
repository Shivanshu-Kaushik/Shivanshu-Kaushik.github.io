// World 5: Follow the thread. A stitched kingfisher pulls one orange thread through the whole page.
// Shivanshu's own design: its look, words and interactions are kept. Only the plumbing changed, so it can live beside the others.
import { css } from './thread-css.js';
import { page, fill } from './thread-page.js';
import { DAYS } from './fold-scene.js';
export { css };

export async function mount({ root, scroller }) {
  const pdf = document.querySelector('meta[name=resume-pdf]')?.content, html = page(pdf ? `href="${pdf}" download` : 'href="#cv"');
  const box = document.createElement('div'); box.className = 'thread'; scroller.replaceWith(box);
  box.innerHTML = html.defs + html.head; box.append(scroller); scroller.innerHTML = `<div class="flow">${html.flow}</div>`;

  const $ = s => box.querySelector(s), $$ = s => [...box.querySelectorAll(s)], clamp = (a, lo = 0, hi = 1) => Math.max(lo, Math.min(hi, a));
  const topbar = $('#topbar'), links = $$('.head nav a'), sections = $$('[data-nav]'), nights = $$('.night');
  const home = $('#home'), bird = $('.wings'), lead = $('#lead'), knot = $('#unravel .knot');
  const buttons = $$('.skillsList button'), art = $$('.weave img'), fiber = $('#fiber'), loom = $('.loom');
  const scene = $('.scene'), train = $('.train'), curl = $('#curl'), bow = $('.bow'), teaEl = $('.tea');
  const reduce = matchMedia('(prefers-reduced-motion:reduce)'), narrow = matchMedia('(max-width:600px)'), theme = document.querySelector('meta[name=theme-color]');
  let still = reduce.matches, head = 0, hero, frame = 0, current = '', dark = false, live = false;
  let aimX = 0, aimY = 0, dx = 0, dy = 0, selected = 1, skillY = 0, targetY = 0, origin = 0, end = 0, ey = 0;
  try { const state = localStorage.getItem('thread-motion'); if (state) still = state === 'pause'; } catch {}
  const wake = () => { if (!frame && live) frame = requestAnimationFrame(paint); };
  const path = (el, value) => { if (el.getAttribute('d') !== value) el.setAttribute('d', value); };

  // ---------- the rail: one stitch for every place, sewn as far as you've read ----------
  const rail = $('.rail'), stops = $$('.rail a'), places = stops.map(a => $(a.hash)), sewn = $('.rail .sewn'), sheen = $('.rail .sheen'), needle = $('.needle'), hemline = $('.hemline'), days = $('.days'), stages = $$('.stops li'); let knots = [], at = -1, told = '';
  const wave = (a, b) => { let d = `M22 ${a}`; for (let y = a, i = 0; y < b - .5; i++) { const n = Math.min(b, y + 13); d += `Q${i % 2 ? 19 : 25} ${(y + n) / 2} 22 ${n}`; y = n; } return d; };
  function layRail() { knots = stops.map(a => a.offsetTop + a.offsetHeight / 2); path($('.rail .holes'), wave(knots[0], knots.at(-1))); }
  function sew(tops, vh) {
    const line = head + (vh - head) * .42; let i = 0; tops.forEach((t, n) => { if (t <= line) i = n; }); const next = tops[i + 1], f = next === undefined ? 0 : clamp((line - tops[i]) / (next - tops[i])), done = scroller.scrollTop + vh >= scroller.scrollHeight - 4; if (done) i = stops.length - 1;
    if (i !== at) { at = i; stops.forEach((a, n) => { n === i ? a.setAttribute('aria-current', 'location') : a.removeAttribute('aria-current'); a.classList.toggle('past', n < i); }); }
    const y = done ? knots.at(-1) : knots[i] + ((knots[i + 1] ?? knots[i]) - knots[i]) * f, d = wave(knots[0], Math.max(knots[0] + .6, y)); path(sewn, d); path(sheen, d); needle.style.transform = `translate(22px,${y.toFixed(1)}px)`;
  }
  // the journey is sewn while the train runs: 136 days of training, then the first day in Noida
  function travel(t) { const x = 12 + clamp(t * 1.12) * 76; scene.style.setProperty('--sewn', x + '%'); stages.forEach(li => li.classList.toggle('on', x >= parseFloat(li.style.left) - .5)); const u = clamp((x - 15) / 67), home = x > 83.5, w = home ? 'Day 1' : `Day ${Math.max(1, Math.min(DAYS, Math.ceil(u * DAYS)))}`, k = home ? 'of my permanent role at Noida DC' : 'of training at Mysore DC'; if (w + k === told) return; told = w + k; days.firstChild.textContent = w; if (days.lastChild.textContent !== k) days.lastChild.textContent = k; days.classList.toggle('home', home); }

  // ---------- pictures: fetched a screen or so before you reach them ----------
  const bring = i => { const n = i.dataset.pic; if (!n) return; delete i.dataset.pic; i.onload = () => { i.style.opacity = ''; }; if (!i.closest('.weave')) { i.style.opacity = 0; i.classList.add('in'); } fill(i.parentNode, n, i.dataset.w.split(',')); };
  const near = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { near.unobserve(e.target); (e.target.closest('.weave') ? art : [e.target]).forEach(bring); } }), { root: scroller, rootMargin: '120% 0px' });
  $$('img[data-pic]').forEach(i => near.observe(i));

  // ---------- pause and play ----------
  const motion = $('#motion');
  function setMotion(value) {
    still = value; box.classList.toggle('still', still); box.classList.toggle('play', !still);
    motion.setAttribute('aria-pressed', String(still)); motion.querySelector('span').textContent = still ? 'Play motion' : 'Pause motion'; motion.querySelector('use').setAttribute('href', still ? '#play' : '#pause');
    aimX = aimY = dx = dy = 0; skillY = targetY; wake();
  }
  motion.addEventListener('click', () => { setMotion(!still); try { localStorage.setItem('thread-motion', still ? 'pause' : 'play'); } catch {} });
  reduce.addEventListener('change', e => setMotion(e.matches));

  // ---------- where the thread has to go ----------
  function measureSkill(jump = false) {
    const rect = loom.getBoundingClientRect(), tab = buttons[selected].querySelector('span').getBoundingClientRect(), graphic = $('.weave').getBoundingClientRect();
    targetY = tab.bottom - rect.top + 2; if (!skillY || jump || still) skillY = targetY; origin = tab.left - rect.left;
    end = graphic.left - rect.left + graphic.width * [.095, .036, .24, .13][selected]; ey = graphic.top - rect.top + graphic.height * [.6, .649, .48, .51][selected]; wake();
  }
  function measure() {
    if (!live || !scroller.clientWidth) return;
    const nextHeight = Math.ceil(topbar.getBoundingClientRect().height); if (head !== nextHeight) { head = nextHeight; box.style.setProperty('--head', head + 'px'); }
    const base = home.getBoundingClientRect(), wings = $('.composition').getBoundingClientRect(), pull = knot.getBoundingClientRect();
    hero = { w: base.width, h: base.height, x: wings.left - base.left + bird.offsetLeft + bird.offsetWidth * .68, y: wings.top - base.top + bird.offsetTop + bird.offsetHeight * .7, k: pull.left - base.left + pull.width / 2, l: pull.top - base.top + pull.height / 2, right: wings.right - base.left, width: wings.width, bottom: $('.last').getBoundingClientRect().bottom - base.top };
    const goal = $('#work .knot').getBoundingClientRect(), join = narrow.matches ? hero.w * .51 : hero.k - hero.width * .11, gx = goal.left - base.left + goal.width * .5, gy = goal.top + goal.height * .5 - base.bottom;
    path($('#seam'), `M${join} -.5 C${join - 12} ${gy * .38} ${gx + 58} ${gy * .24} ${gx} ${gy}`);
    const pad = $('.receipts').getBoundingClientRect(); $$('.order .row').forEach((row, i) => { const r = row.getBoundingClientRect(); $$('.bridge')[i].style.top = (r.top + r.height * .5 - pad.top) / pad.height * 100 - 4.7 + '%'; });
    layRail(); measureSkill(true);
  }
  function drawThread(p) {
    const { w, h, x, y, k, l, right, width, bottom } = hero, a = x + dx, b = y + dy - p * 12, tail = k - width * .11; let d;
    if (narrow.matches) { const edge = w * .953; d = `M${a} ${b} C${w * .96} ${b} ${edge - 4 + p * 5} ${.43 * h} ${edge} ${.57 * h} S${w * .92} ${l - 48} ${k + w * .35} ${l - 33} Q${k + 12} ${l - 45} ${k} ${l} C${k - 18} ${l + 26} ${w * .53} ${h - 70} ${w * .51} ${h}`; }
    else { const edge = right - width * .026 + p * width * .008, wave = bottom + (l - bottom) * .46; d = `M${a} ${b} C${edge - width * .032} ${b + width * .022} ${edge + width * .08} ${wave - width * .20} ${edge - width * .046} ${wave - width * .073} S${k + width * .26} ${wave + width * .014} ${k + width * .20} ${wave} C${k + width * .12} ${wave - width * .018 + p * 16} ${k + width * .036} ${wave - width * .013} ${k} ${l} C${k - width * .01} ${l + 21} ${tail + 20} ${h - 39} ${tail} ${h}`; }
    path(lead, d);
  }
  // all motion follows the visitor's own scrolling. Positions are read before anything is written.
  function paint() {
    frame = 0; if (!live) return;
    const vh = scroller.clientHeight, sy = scroller.scrollTop, rect = scene.getBoundingClientRect(), tea = teaEl.getBoundingClientRect(), bowRect = bow.getBoundingClientRect();
    const active = sections.reduce((prev, el) => el.getBoundingClientRect().top <= head + (vh - head) * .30 ? el.dataset.nav : prev, 'home'), onNight = nights.some(el => { const r = el.getBoundingClientRect(); return r.top < head + 8 && r.bottom > head + 8; }), next = sy + vh >= scroller.scrollHeight - 4 ? 'contact' : active;
    if (current !== next) { current = next; for (const a of links) a.hash === '#' + current ? a.setAttribute('aria-current', 'location') : a.removeAttribute('aria-current'); }
    const tops = places.map(e => e.getBoundingClientRect().top); rail.classList.toggle('out', sy > vh * .55); sew(tops, vh); hemline.style.transform = `scaleX(${clamp(sy / Math.max(1, scroller.scrollHeight - vh))})`;
    topbar.classList.toggle('solid', sy > 8);
    if (onNight !== dark) { dark = onNight; topbar.classList.toggle('dark', dark); if (theme) theme.content = dark ? '#060f32' : '#faf4eb'; }
    if (hero && sy <= hero.h + 4) {
      const p = still ? 0 : clamp(sy / hero.h); dx += (aimX - dx) * .12; dy += (aimY - dy) * .12;
      bird.style.transform = `translate3d(${dx}px,${dy - p * 12}px,0) rotate(${-p * 3}deg)`; drawThread(p); if (Math.abs(aimX - dx) + Math.abs(aimY - dy) > .24) wake();
    }
    if (bowRect.top < vh + 150 && bowRect.bottom > -80) { const tied = still ? 1 : clamp((vh - bowRect.top + 70) / Math.max(105, vh * .27)); bow.style.setProperty('--unwind', 1 - tied); bow.style.setProperty('--tied', clamp((tied - .86) / .14)); }
    if (scroller.clientWidth > 720) {
      skillY += (targetY - skillY) * .17; const y = skillY, mid = origin + (end - origin) * .68;
      path(fiber, `M${origin} ${y} C${mid * .69} ${y} ${mid} ${y - 4} ${mid + 15} ${y + 3} S${end - 34} ${ey} ${end} ${ey}`); if (Math.abs(targetY - skillY) > .3) wake();
    }
    if (rect.top < vh + 100 && rect.bottom > -200) { const t = still ? .53 : clamp((vh - rect.top - rect.height * .5) / Math.max(200, vh - head)); train.style.transform = `translate3d(${t * 105}%,-97%,0)`; travel(still ? 1 : t); }
    if (tea.top < vh + 80 && tea.bottom > 0) { const delta = still ? 0 : (clamp((vh - tea.top) / vh) - .6) * 135; path(curl, `M432 343 C418 247 ${694 - delta} 267 585 135 C${532 + delta} 58 691 -38 587 -161 C529 -232 569 -302 648 -346`); }
  }
  home.addEventListener('pointermove', e => { if (still || e.pointerType !== 'mouse') return; aimX = (e.clientX / innerWidth - .5) * 13; aimY = (e.clientY / innerHeight - .5) * 14; wake(); });
  home.addEventListener('pointerleave', () => { aimX = aimY = 0; wake(); });
  scroller.addEventListener('scroll', wake, { passive: true });
  const sizes = new ResizeObserver(measure);

  // ---------- links inside the page ----------
  box.addEventListener('click', e => {
    const a = e.target.closest('a[href^="#"]'); if (!a) return; e.preventDefault(); const to = root.getElementById(a.getAttribute('href').slice(1)); if (!to) return;
    if (to === home) scroller.scrollTo({ top: 0 }); else to.scrollIntoView({ block: 'start' }); if (a.classList.contains('skip')) { to.tabIndex = -1; to.focus({ preventScroll: true }); }
  });

  // ---------- skills ----------
  function choose(index) {
    selected = index; buttons.forEach((b, i) => { b.setAttribute('aria-pressed', String(i === selected)); art[i].classList.toggle('visible', i === selected); });
    const d = buttons[index].dataset; $('#stack').replaceChildren(...d.stack.split(', ').map(name => { const item = document.createElement('li'); item.textContent = name; return item; }));
    $('#skillLink').setAttribute('href', '#' + d.project); $('#skillLink').textContent = d.title; measureSkill();
  }
  buttons.forEach((b, i) => {
    b.onclick = () => choose(i);
    b.onkeydown = e => { const step = { ArrowLeft: -1, ArrowUp: -1, ArrowDown: 1, ArrowRight: 1 }[e.key]; if (!step) return; e.preventDefault(); const j = (i + step + buttons.length) % buttons.length; buttons[j].focus(); choose(j); };
  });

  // ---------- the invoice: a hands-on sample of the four audit stages ----------
  const bill = $$('.bill button'), steps = $$('.steps button'), result = $('#auditResult'), fix = $('#fix'), bridges = $$('.bridge'); let fixed = false, found = false;
  function audit(stage = -1, line = -1) {
    if (!fixed && (line === 2 || stage >= 2)) found = true;
    const names = ['Sensor', 'Lens', 'Mount'], amounts = ['₹6,000', '₹4,000', '₹2,000'];
    const messages = ['The agents read the sensor, lens and mount prices from the invoice.', fixed ? 'The two totals match at ₹12,000.' : 'The invoice total exceeds the purchase order by ₹500.', fixed ? 'The mount price now matches the ₹2,000 order.' : 'The order lists the mount at ₹2,000. The supplier billed ₹2,500.', fixed ? 'Audit complete. Both documents total ₹12,000.' : 'The mount is ₹500 over the agreed price.'];
    const message = line < 0 ? messages[stage] || 'Choose a line on the sample invoice to check its price.' : line === 2 && !fixed ? messages[3] : `${names[line]} matches at ${amounts[line]}.${fixed || found ? '' : ' Check another line.'}`;
    $('.invoiceDemo .sampleLine strong').textContent = fixed ? 'Both totals match.' : 'Can you spot the ₹500 difference?';
    bill.forEach((b, i) => {
      b.classList.toggle('checked', line === i && !fixed || (i === 2 && found && !fixed)); bridges[i].classList.toggle('active', fixed || (i !== 2 && (line === i || stage >= 1 || found)));
      b.classList.toggle('error', i === 2 && found && !fixed); b.setAttribute('aria-label', `Check ${names[i]} at ${i === 2 && !fixed ? '₹2,500' : amounts[i]}`);
    });
    steps.forEach((b, i) => b.setAttribute('aria-pressed', String(stage === i))); $('.invoiceDemo').classList.toggle('fixed', fixed);
    $('#charge').textContent = fixed ? '₹2,000' : '₹2,500'; $('#total').textContent = fixed ? '₹12,000' : '₹12,500'; fix.textContent = fixed ? 'Reset sample' : found ? 'Correct amount' : 'Show me'; result.textContent = message;
  }
  bill.forEach((b, i) => { b.onclick = () => audit(-1, i); }); steps.forEach((b, i) => { b.onclick = () => audit(i); });
  fix.onclick = () => { if (fixed) { fixed = found = false; audit(); } else if (!found) audit(2); else { fixed = true; audit(3); } };

  // ---------- the X-ray and the parcel ----------
  const split = $('#split'), blurInput = $('#blur'), light = $('#light'), marker = $('.target'), reveal = $('#reveal');
  const compare = () => { $('.scan').style.setProperty('--split', split.value + '%'); split.setAttribute('aria-valuetext', `${split.value}% original, ${100 - split.value}% processed`); };
  split.oninput = compare; $('#resetSplit').onclick = () => { split.value = '48'; compare(); };
  const inspect = () => { const b = $('.boxArt'); b.style.setProperty('--blur', blurInput.value + 'px'); b.style.setProperty('--light', light.value / 100); $('#blurValue').value = blurInput.value + ' px'; $('#lightValue').value = light.value + '%'; };
  const damage = on => { marker.hidden = !on; reveal.setAttribute('aria-pressed', String(on)); reveal.textContent = on ? 'Hide damage' : 'Show damage'; $('.boxArt img').alt = on ? 'The upper corner of the parcel is crushed, inside the orange circle.' : 'A parcel on a conveyor belt'; };
  reveal.onclick = () => damage(marker.hidden); blurInput.oninput = light.oninput = inspect; $('#resetParcel').onclick = () => { damage(false); blurInput.value = 0; light.value = 100; inspect(); };
  const samples = [[['xray', [360, 716]], ['xray-photo', [480, 900]]], [['parcel', [360, 724]], ['parcel-photo', [480, 900]]]];
  $$('.view').forEach((button, i) => {
    const figure = button.closest('figure'), caption = button.textContent;
    button.onclick = async () => {
      const show = !figure.classList.contains('sample'), [n, ws] = samples[i][Number(show)], pics = [...figure.querySelectorAll('picture')]; button.disabled = true;
      try { const next = pics.map(p => { const c = p.cloneNode(true), im = c.querySelector('img'); im.classList.remove('in'); im.style.opacity = ''; delete im.dataset.pic; fill(c, n, ws); return c; }); await Promise.all(next.map(c => c.querySelector('img').decode())); pics.forEach((p, k) => p.replaceWith(next[k])); figure.classList.toggle('sample', show); button.textContent = show ? 'Show embroidery' : caption; button.setAttribute('aria-pressed', String(show)); }
      catch { button.textContent = 'Retry image'; } finally { button.disabled = false; }
    };
  });

  // ---------- the email address ----------
  const copied = $('#copied'); let clearMessage;
  $('#copy').onclick = async () => {
    const address = $('#address'); clearTimeout(clearMessage);
    try { await navigator.clipboard.writeText(address.getAttribute('href').slice(7)); copied.textContent = 'Email copied'; $('#copy use').setAttribute('href', '#check'); }
    catch { const sel = getSelection(), range = document.createRange(); range.selectNodeContents(address); sel.removeAllRanges(); sel.addRange(range); copied.textContent = 'Address selected. Choose Copy to save it.'; }
    clearMessage = setTimeout(() => { copied.textContent = ''; $('#copy use').setAttribute('href', '#clipboard'); }, 3200);
  };
  setMotion(still); audit(); compare(); inspect();
  // the first picture is ready before the world is shown
  await Promise.race([$('#king').decode().catch(() => {}), new Promise(r => setTimeout(r, 2500))]);
  return {
    start() { live = true; if (theme) theme.content = dark ? '#060f32' : '#faf4eb'; measure(); [home, topbar, loom, scroller].forEach(el => sizes.observe(el)); wake(); },
    stop() { live = false; cancelAnimationFrame(frame); frame = 0; sizes.disconnect(); },
    goto: i => { scroller.scrollTo({ top: i ? sections[i].offsetTop - head : 0, behavior: 'instant' }); }, stops: () => sections.map(s => s.offsetTop / scroller.clientHeight),
  };
}
