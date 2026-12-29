// Shared by every page: sounds, key press, search, keyboard and controller, and the guide reader.
window.BC = (() => {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  const store = { get(k) { try { return localStorage.getItem(k); } catch { return null; } }, set(k, v) { try { localStorage.setItem(k, v); } catch {} } };

  // --- Sound: short synthesised clicks. The audio engine sleeps when nothing plays.
  let ctx, rest, muted = store.get('loomirr:sfx') === 'off';
  function play(name) {
    if (muted || !navigator.userActivation?.hasBeenActive) return;
    try {
      ctx ||= new AudioContext(); ctx.resume(); clearTimeout(rest); rest = setTimeout(() => ctx.suspend(), 2600);
      const t = ctx.currentTime + .005;
      const tone = (at, from, to, len, vol, type = 'sine') => { const o = ctx.createOscillator(), g = ctx.createGain(); o.type = type; o.frequency.setValueAtTime(from, t + at); o.frequency.exponentialRampToValueAtTime(to, t + at + len); g.gain.setValueAtTime(.0001, t + at); g.gain.exponentialRampToValueAtTime(vol, t + at + .004); g.gain.exponentialRampToValueAtTime(.0001, t + at + len); o.connect(g).connect(ctx.destination); o.start(t + at); o.stop(t + at + len + .02); };
      const snap = (at, freq, len, vol, q = 1.4) => { const n = ctx.sampleRate * len | 0, b = ctx.createBuffer(1, n, ctx.sampleRate), d = b.getChannelData(0); for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / n) ** 2; const s = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain(); s.buffer = b; f.type = 'bandpass'; f.frequency.value = freq; f.Q.value = q; g.gain.value = vol; s.connect(f).connect(g).connect(ctx.destination); s.start(t + at); };
      // Plastic on plastic: a hard tick, then the hollow brick under it.
      if (name === 'down') { snap(0, 3400, .02, .5); tone(0, 210, 120, .05, .16); }
      if (name === 'up') { snap(0, 4600, .014, .28); tone(0, 320, 240, .03, .05); }
      if (name === 'move') snap(0, 5200, .01, .13);
      if (name === 'lever') { snap(0, 1500, .05, .4, .8); snap(.11, 2400, .03, .5); tone(.11, 130, 62, .16, .3); }
      if (name === 'boot') { tone(.05, 58, 116, .9, .1, 'triangle'); [0, .13, .26, .39].forEach((d, i) => tone(.42 + d, [523, 659, 784, 1047][i], [523, 659, 784, 1047][i], .12, .05)); snap(.3, 7000, .25, .05); }
      if (name === 'off') { tone(0, 300, 40, .35, .12, 'triangle'); snap(0, 2200, .03, .4); }
    } catch {}
  }
  const switches = $$('[data-sound]'), show = () => { for (const b of switches) { b.hidden = false; b.textContent = muted ? 'Sound off' : 'Sound on'; b.setAttribute('aria-pressed', String(!muted)); } };
  function mute(on) { if (on === muted) return; muted = on; store.set('loomirr:sfx', on ? 'off' : 'on'); show(); play('down'); document.dispatchEvent(new Event('bc:mute')); }
  show(); for (const b of switches) b.addEventListener('click', () => mute(!muted));
  addEventListener('pointerdown', e => { if (e.target.closest('.cap,.hot[data-key]')) play('down'); });
  addEventListener('pointerup', e => { if (e.target.closest('.cap,.hot[data-key]')) play('up'); });

  // --- Search over the index MkDocs builds. Loaded the first time it is needed.
  let index;
  const plain = s => s.toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f’']/g, '');
  function load(box) {
    return index ||= fetch(box.dataset.index).then(r => { if (!r.ok) throw r; return r.json(); }).then(j => {
      const pages = {};
      return j.docs.filter(d => d.location && !/^docs\/[a-z-]+\//.test(d.location)).map(d => {
        const page = d.location.split('#')[0], el = new DOMParser().parseFromString(d.text, 'text/html').body.textContent.replace(/\s+/g, ' ').trim(), title = new DOMParser().parseFromString(d.title, 'text/html').body.textContent;
        if (!d.location.includes('#')) pages[page] = title;
        return { url: d.location, title, text: el, page, T: plain(title), X: plain(el), get from() { return pages[page]; } };
      });
    }).catch(e => { index = null; throw e; });
  }
  function rank(docs, q) {
    const words = plain(q).split(/[^a-z0-9.]+/).filter(Boolean); if (!words.length) return [];
    const out = [];
    for (const d of docs) {
      let n = 0;
      for (const w of words) { const t = d.T.indexOf(w), x = d.X.indexOf(w); if (t < 0 && x < 0) { n = 0; break; } n += t === 0 ? 14 : t > 0 ? 9 : 0; if (x >= 0) n += 2; }
      if (!n) continue; if (d.T === plain(q)) n += 20; if (!d.url.includes('#')) n += 4; if (/^(releases|reference\/changelog)/.test(d.url)) n -= 7;
      out.push([n, d]);
    }
    const per = {}; return out.sort((a, b) => b[0] - a[0]).map(o => o[1]).filter(d => (per[d.page] = (per[d.page] || 0) + 1) <= 3);
  }
  function mark(el, text, words) {
    const low = plain(text); if (low.length !== text.length) { el.textContent = text; return; }
    let i = 0; while (i < text.length) { let b = -1, l = 0; for (const w of words) { const p = low.indexOf(w, i); if (p >= 0 && (b < 0 || p < b)) { b = p; l = w.length; } } if (b < 0) break; el.append(text.slice(i, b)); const m = document.createElement('mark'); m.textContent = text.slice(b, b + l); el.append(m); i = b + l; } el.append(text.slice(i));
  }
  for (const box of $$('.finder')) {
    const input = $('input', box), list = $('.hits', box), count = $('.count', box), hint = count.textContent; let turn = 0;
    const run = async () => {
      const q = input.value.trim(), me = ++turn; if (!q) { list.replaceChildren(); count.textContent = hint; return; }
      let docs; try { docs = await load(box); } catch { count.textContent = 'Search could not load. Check your connection and try again.'; return; }
      if (me !== turn) return;
      const hits = rank(docs, q), words = plain(q).split(/[^a-z0-9.]+/).filter(Boolean);
      count.textContent = hits.length ? `${hits.length} ${hits.length === 1 ? 'result' : 'results'}` : `Nothing found for “${q}”. Try one shorter word.`;
      list.replaceChildren(...hits.slice(0, 24).map(d => {
        const li = document.createElement('li'), a = document.createElement('a'), b = document.createElement('b'), s = document.createElement('span');
        a.className = 'file'; a.href = box.dataset.base.replace(/\/?$/, '/') + d.url; mark(b, d.title, words);
        const at = Math.max(0, ...words.map(w => d.X.indexOf(w))), start = Math.max(0, at - 30); let snip = d.text.slice(start, start + 96); if (start) snip = snip.replace(/^\S*\s/, ''); if (d.text.length > start + 96) snip = snip.replace(/\s\S*$/, '');
        mark(s, (d.from && d.from !== d.title ? d.from + ': ' : '') + snip, words); a.append(b, s); li.append(a); return li;
      }));
      document.dispatchEvent(new CustomEvent('bc:type'));
    };
    input.addEventListener('input', run); input.addEventListener('focus', () => load(box).catch(() => {}), { once: true });
    input.addEventListener('keydown', e => { if (e.key === 'Enter') { const a = $('a', list); if (a) a.click(); } if (e.key === 'ArrowDown') { const a = $('a', list); if (a) { e.preventDefault(); e.stopPropagation(); a.focus(); } } });
  }
  const dialog = $('dialog.find');
  let openSearch = () => { if (dialog && !dialog.open) { dialog.showModal(); $('input', dialog).select(); } };
  if (dialog) {
    $('input', dialog).addEventListener('keydown', e => { if (e.key === 'Escape') { e.preventDefault(); dialog.close(); } });
    $('.shut', dialog).addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', e => { if (e.target === dialog) dialog.close(); });
    $('.cap[data-key=search]').addEventListener('click', e => { if (e.ctrlKey || e.metaKey || e.shiftKey) return; e.preventDefault(); openSearch(); });
  }

  // --- Move focus by direction, for arrow keys on the console and for a controller anywhere.
  const able = 'a[href],button:not([disabled]),input,summary,[data-key]';
  const near = () => { const root = dialog?.open ? dialog : document; return $$(able, root).filter(e => e.checkVisibility?.({ visibilityProperty: true, opacityProperty: true }) ?? e.offsetParent).filter(e => !e.matches('.skip') && !e.closest('[inert]')); };
  function step(dir) {
    const all = near(), cur = document.activeElement; if (cur?.type === 'range' && /left|right/.test(dir)) { cur.value = +cur.value + (dir === 'right' ? 5 : -5); cur.dispatchEvent(new Event('input')); return; }
    if (!all.includes(cur)) { const f = $('.menu-list a,.ch.is-live a,.paper a,.files a[aria-current]') || all[0]; f?.focus(); return; }
    const c = cur.getBoundingClientRect(), cx = c.x + c.width / 2, cy = c.y + c.height / 2, [dx, dy] = { left: [-1, 0], right: [1, 0], up: [0, -1], down: [0, 1] }[dir]; let best, score = 1e9;
    for (const e of all) {
      if (e === cur) continue; const r = e.getBoundingClientRect(); if (!r.width) continue;
      const gx = dx ? dx > 0 ? r.left - c.right : c.left - r.right : 0, gy = dy ? dy > 0 ? r.top - c.bottom : c.top - r.bottom : 0, along = dx ? gx : gy; if (along < -6) continue;
      const off = dx ? Math.max(0, r.top - c.bottom, c.top - r.bottom) * 3 + Math.abs(r.y + r.height / 2 - cy) * .3 : Math.max(0, r.left - c.right, c.left - r.right) * 3 + Math.abs(r.x + r.width / 2 - cx) * .3, s = Math.max(0, along) + off;
      if (s < score) { score = s; best = e; }
    }
    if (best) { best.focus(); best.scrollIntoView({ block: 'nearest' }); play('move'); }
  }
  const typing = e => e.target.matches?.('input,textarea,select,[contenteditable]');
  addEventListener('keydown', e => {
    if (e.ctrlKey || e.metaKey || e.altKey || e.defaultPrevented) return;
    if (e.key === '/' && !typing(e)) { e.preventDefault(); openSearch(); return; }
    const d = { ArrowLeft: 'left', ArrowRight: 'right', ArrowUp: 'up', ArrowDown: 'down' }[e.key];
    if (d && document.body.classList.contains('home') && !(typing(e) && d !== 'down')) { e.preventDefault(); step(d); }
  });

  // --- Controller. Polled only while one is connected and the page is in view.
  let was = [], held = {}, raf;
  const back = () => { if (dialog?.open) dialog.close(); else if (BC.back) BC.back(); else { const up = $('.files-top:not([aria-current])') || $('.logo'); up?.click(); } };
  function shoulder(n) { const caps = $$('.cap,.hot[data-key]:not(.m-bat)'), at = caps.findIndex(c => c.matches('.is-down') || c.dataset.key === BC.live); let i = at < 0 ? (n > 0 ? 0 : caps.length - 1) : (at + n + caps.length) % caps.length; play('down'); caps[i].click(); }
  function poll(now) {
    raf = 0; const pad = [...navigator.getGamepads()].find(p => p?.connected); if (!pad || document.hidden) return;
    const b = pad.buttons.map(x => x.pressed), hit = i => b[i] && !was[i], [x = 0, y = 0, , ry = 0] = pad.axes;
    for (const [k, on] of Object.entries({ up: b[12] || y < -.55, down: b[13] || y > .55, left: b[14] || x < -.55, right: b[15] || x > .55 })) { if (!on) held[k] = 0; else if (!held[k] || now > held[k]) { step(k); held[k] = now + (held[k] ? 110 : 340); } }
    if (hit(0)) { const f = document.activeElement; if (f && f !== document.body) { play('down'); f.click(); } else step('down'); }
    if (hit(1)) { play('up'); back(); } if (hit(3)) openSearch(); if (hit(4)) shoulder(-1); if (hit(5)) shoulder(1); if (hit(9)) BC.lever?.();
    if (Math.abs(ry) > .2) { const s = $('.ch.is-live') || $('.paper'); (s && s.scrollHeight > s.clientHeight + 2 && getComputedStyle(s).overflowY !== 'visible' ? s : document.scrollingElement).scrollTop += ry * 17; }
    was = b; raf = requestAnimationFrame(poll);
  }
  const wake = () => { if (!raf && [...(navigator.getGamepads?.() || [])].some(Boolean)) { was = navigator.getGamepads().find(Boolean).buttons.map(b => b.pressed); raf = requestAnimationFrame(poll); } for (const h of $$('.pad-hint')) h.hidden = ![...(navigator.getGamepads?.() || [])].some(Boolean); };
  addEventListener('gamepadconnected', wake); addEventListener('gamepaddisconnected', wake); document.addEventListener('visibilitychange', wake);

  // --- Guide reader
  const paper = $('.reader .paper');
  if (paper) {
    const files = $('.files'), now = files && $('[aria-current]:not(.files-top)', files); if (now) files.scrollTop = now.offsetTop - files.clientHeight / 2;
    const text = $('.text'), links = $$('.steps nav a');
    for (const h of $$(':scope > h2', text)) { const m = h.firstChild?.nodeType === 3 && h.firstChild.data.match(/^(\d+)\.\s+/); if (m) { h.firstChild.deleteData(0, m[0].length); const i = document.createElement('i'); i.textContent = m[1]; const s = document.createElement('span'); s.append(...h.childNodes); h.append(i, s); h.classList.add('step'); } }
    const heads = links.map(a => [a, document.getElementById(decodeURIComponent(a.hash.slice(1)))]).filter(x => x[1]); let due, live;
    const follow = () => { due = 0; const box = paper.getBoundingClientRect(), end = paper.scrollTop + paper.clientHeight >= paper.scrollHeight - 4; let cur = heads[0]; for (const h of heads) if (h[1].getBoundingClientRect().top < box.top + 120) cur = h; if (end && paper.scrollTop) cur = heads.at(-1); if (cur && cur[0] !== live) { live?.removeAttribute('aria-current'); live = cur[0]; live.setAttribute('aria-current', 'location'); live.scrollIntoView?.({ block: 'nearest' }); } };
    if (heads.length) { paper.addEventListener('scroll', () => due ||= requestAnimationFrame(follow), { passive: true }); follow(); }
    const clip = (btn, get, label) => btn.addEventListener('click', async () => { try { await navigator.clipboard.writeText(get()); btn.textContent = 'Copied'; } catch { btn.textContent = 'Copy failed'; } setTimeout(() => btn.textContent = label, 1600); });
    const copy = $('.steps .copy'); if (copy && navigator.clipboard) { copy.hidden = false; clip(copy, () => location.href, 'Copy link'); }
    if (navigator.clipboard) for (const pre of $$('.text pre')) { const b = document.createElement('button'); b.type = 'button'; b.className = 'quiet'; b.textContent = 'Copy'; clip(b, () => pre.querySelector('code').textContent, 'Copy'); pre.append(b); }
    for (const img of $$('img.bc-doc-shot')) { const a = document.createElement('a'); a.href = img.src; a.setAttribute('aria-label', 'Open full size: ' + img.alt); img.replaceWith(a); a.append(img); }
    if (!location.hash && innerWidth > 820) paper.focus({ preventScroll: true });
  }
  const api = { $, $$, calm, play, step, near, mute, get muted() { return muted; }, set openSearch(f) { openSearch = f; } };
  setTimeout(wake); return api;
})();
