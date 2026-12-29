// The small music player: The Cave, played live by music.js. Keeps its place from page to page.
(() => {
  'use strict';
  const M = window.LoomirrMusic, box = document.querySelector('.tune'); if (!M || !box) return;
  const root = document.documentElement, go = box.querySelector('[data-go]'), end = box.querySelector('[data-end]'), slide = box.querySelector('input');
  const read = (s, k) => { try { return s().getItem(k); } catch { return null; } }, save = (s, k, v) => { try { s().setItem(k, v); } catch {} }, local = () => localStorage, visit = () => sessionStorage;
  let wants = read(local, 'loomirr:bat-music') !== 'off';
  // Quiet while the console is powered down, the tab is hidden or all sound is off.
  const may = () => wants && !BC.muted && !document.hidden && !root.classList.contains('is-off');
  const music = () => { if (!may()) M.stop(); else if (!M.playing) M.start().then(() => { if (!may()) M.stop(); }, () => {}); };
  const set = on => { wants = on; save(local, 'loomirr:bat-music', on ? 'on' : 'off'); if (on) BC.mute(false); music(); };
  const loud = () => { M.volume(slide.value / 100); slide.style.setProperty('--v', slide.value + '%'); };
  M.select('cave'); M.place((n => n - n % 32)(+read(visit, 'bc:tune') || 0));   // back to the start of the chord it was on
  const kept = read(local, 'loomirr:bat-volume'); if (kept !== null) slide.value = kept; loud();
  M.on(() => { const on = M.playing; box.toggleAttribute('data-on', on); go.setAttribute('aria-label', on ? 'Pause music' : 'Play music'); });
  go.addEventListener('click', () => set(!M.playing));
  end.addEventListener('click', () => { set(false); M.select('cave'); save(visit, 'bc:tune', 0); });
  slide.addEventListener('input', () => { loud(); save(local, 'loomirr:bat-volume', slide.value); });
  box.hidden = false; music();
  // Browsers that wait for a first click or key press get the music then.
  for (const t of ['pointerdown', 'pointerup', 'click', 'keydown']) addEventListener(t, e => { if (!M.playing && !e.target.closest?.('.tune,[data-sound],[data-lever]')) music(); }, true);
  for (const t of ['bc:power', 'bc:mute', 'visibilitychange']) document.addEventListener(t, music);
  addEventListener('pagehide', () => { save(visit, 'bc:tune', M.step); M.stop(); }); addEventListener('pageshow', e => { if (e.persisted) music(); });
})();
