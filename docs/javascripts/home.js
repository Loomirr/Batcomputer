// The console itself: power lever, latching keys, lamps, and the channels on the glass.
(() => {
  'use strict';
  const { $, $$, calm, play } = BC, root = document.documentElement, glass = $('.glass'), lever = $('[data-lever]'), say = $('#say');
  // Bookmarks to sections of the old documentation home page still land in the right place.
  const old = ['#batcomputer', '#start-here', '#what-batcomputer-builds', '#new-and-updated-guides', '#what-it-does-not-include', '#basic-steps'];
  if (old.includes(location.hash)) { location.replace('docs/' + location.search + location.hash); return; }

  const off = () => root.classList.contains('is-off'); let frame = 0, timer, drag, rush = 0;

  // --- Channels
  const names = $$('.ch').map(c => c.dataset.ch); let live = 'home';
  function press(id) { for (const p of $$('.press')) p.classList.toggle('is-down', p.dataset.for === id && id !== 'home'); for (const h of $$('.hot[data-key]')) h.dataset.key === id ? h.setAttribute('aria-current', 'true') : h.removeAttribute('aria-current'); }
  function show(id, focus) {
    if (!names.includes(id)) id = 'home'; const same = id === live; live = BC.live = id;
    for (const c of $$('.ch')) { const on = c.dataset.ch === id; c.hidden = !on; c.classList.toggle('is-live', on); if (on && !same) { c.scrollTop = 0; c.classList.remove('is-new'); void c.offsetWidth; c.classList.add('is-new'); } }
    press(id); flash(); spinning();
    if (focus === 'search' || id === 'search' && focus) $('#find').focus(); 
  }
  const route = id => { const h = id === 'home' ? location.pathname + location.search : '#' + id; if ((location.hash.slice(1) || 'home') !== id) history.pushState(null, '', h); };
  addEventListener('popstate', () => show(location.hash.slice(1) || 'home')); addEventListener('hashchange', () => { if (old.includes(location.hash)) location.replace('docs/' + location.hash); else show(location.hash.slice(1) || 'home'); });
  for (const h of $$('.hot[data-key]')) {
    const id = h.dataset.key, p = $(`.press[data-for="${id}"]`);
    h.addEventListener('pointerdown', () => p.classList.add('is-down')); for (const t of ['pointerup', 'pointerleave', 'pointercancel']) h.addEventListener(t, () => { if (live !== id || id === 'home') p.classList.remove('is-down'); });
    h.addEventListener('click', e => { if (e.ctrlKey || e.metaKey || e.shiftKey) return; e.preventDefault(); if (!e.detail) { play('down'); p.classList.add('is-down'); setTimeout(() => live !== id || id === 'home' ? p.classList.remove('is-down') : 0, 130); } if (off()) { power(true); } const go = id === live && id !== 'home' ? 'home' : id; route(go); show(go, true); });
  }
  BC.openSearch = () => { if (off()) power(true); play('down'); route('search'); show('search', 'search'); };
  BC.back = () => { route('home'); show('home'); $('.menu-list a').focus(); };
  addEventListener('keydown', e => { if (e.key === 'Escape' && live !== 'home') BC.back(); });

  // --- The stand beside the menu
  const views = $$('.view'), rows = $$('.menu-list a'); let view = 'brick';
  function look(v) { view = v; for (const e of views) e.classList.toggle('is-live', e.classList.contains('v-' + v)); for (const r of rows) r.classList.toggle('is-on', r.dataset.view === v); spinning(); }
  for (const r of rows) for (const t of ['pointerenter', 'focus']) r.addEventListener(t, () => look(r.dataset.view)); look('brick');
  const spin = $('.spin');
  const draw = () => spin.style.backgroundPositionX = ((frame % 24 + 24) % 24) * 100 / 23 + '%';
  function spinning() { clearInterval(timer); if (live === 'home' && view === 'brick' && !calm.matches && !document.hidden && !off()) timer = setInterval(() => { if (!drag) { frame++; draw(); } }, 130); }
  spin.addEventListener('pointerdown', e => { drag = [e.clientX, frame]; spin.setPointerCapture(e.pointerId); }); spin.addEventListener('pointermove', e => { if (drag) { const f = drag[1] + Math.round((drag[0] - e.clientX) / 14); if (f !== frame) { frame = f; draw(); } } }); for (const t of ['pointerup', 'pointercancel']) spin.addEventListener(t, () => drag = null);

  // --- Lamps: a runner along the top, slow blinkers between the keys. Fades only, nothing heavy.
  const run = $$('.lamp').slice(0, 8), slow = $$('.lamp').slice(8); let beat, n = 0; rush = 0;
  function flash() { rush = 6; } document.addEventListener('bc:type', () => { rush = 3; });
  function tick() { n++; const at = n % 14, p = at < 8 ? at : 14 - at; if (rush > 0) { rush--; run.forEach((l, i) => l.classList.toggle('is-dim', (i + n) % 2 === 0)); } else run.forEach((l, i) => l.classList.toggle('is-dim', Math.abs(i - p) > 1)); if (n % 7 === 0) slow[Math.random() * slow.length | 0].classList.toggle('is-dim'); }
  function lamps() { clearInterval(beat); if (!off() && !document.hidden && !calm.matches) beat = setInterval(tick, 170); }
  document.addEventListener('visibilitychange', () => { lamps(); spinning(); });

  // --- Power. The lever is a set of renders of the real part at different angles.
  const steps = $$('.throw i'); let busy;
  const angle = i => steps.forEach((s, k) => s.style.opacity = k === i ? 1 : 0);   // 0 = up, 3 = nearly down, -1 = down
  const wait = ms => new Promise(r => setTimeout(r, calm.matches ? 0 : ms));
  async function power(on) {
    if (busy || on !== off()) return; busy = true; root.classList.remove('is-idle-off'); lever.setAttribute('aria-pressed', String(on)); play('lever');
    if (on) { for (const i of [3, 2, 1, 0]) { angle(i); await wait(38); } await wait(150); play('boot'); root.classList.add('is-waking', 'is-moving'); root.classList.remove('is-off'); document.dispatchEvent(new Event('bc:power')); setTimeout(() => root.classList.remove('is-moving'), 60); lamps(); flash(); spinning(); say.textContent = 'Console on'; try { sessionStorage.setItem('bc:on', '1'); } catch {} setTimeout(() => root.classList.remove('is-waking'), 600); }
    else { angle(0); play('off'); root.classList.add('is-off'); document.dispatchEvent(new Event('bc:power')); lamps(); spinning(); await wait(420); for (const i of [1, 2, 3, -1]) { angle(i); await wait(38); } root.classList.add('is-idle-off'); say.textContent = 'Console off'; }
    busy = false;
  }
  lever.addEventListener('click', () => power(off())); BC.lever = () => power(off());
  addEventListener('keydown', e => { if (off() && !busy && ['Enter', ' '].includes(e.key) && document.activeElement !== lever) { e.preventDefault(); power(true); } });
  if (off()) { lever.setAttribute('aria-pressed', 'false'); angle(-1); const pics = ['off', 'on'].map(k => { const i = new Image; i.src = getComputedStyle($('.shot.' + k)).backgroundImage.slice(5, -2); return i.decode().catch(() => {}); }); Promise.race([Promise.all(pics), wait(4000)]).then(() => wait(650)).then(() => power(true)); }
  else { angle(0); try { sessionStorage.setItem('bc:on', '1'); } catch {} lamps(); spinning(); }
  if (location.hash) show(location.hash.slice(1), true); 
})();
