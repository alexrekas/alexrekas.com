/* Live Shaftland drawings on the case study page.
   Uses the same line-graphics engine as the prototype (shaftland-lines.js).
   Each drawing plays once when it scrolls into view; reduced motion shows the finished frame. */
(function () {
  if (!window.ShaftlandLines) return;
  const L = window.ShaftlandLines;
  const onView = (el, fn) => {
    if (!('IntersectionObserver' in window)) { fn(); return; }
    const io = new IntersectionObserver(es => { if (es.some(e => e.isIntersecting)) { io.disconnect(); fn(); } }, { threshold: 0.35 });
    io.observe(el);
  };

  // Strike: tap the face or the 3x3 buttons; pick as many zones as apply.
  document.querySelectorAll('[data-live="strike"]').forEach(root => {
    const face = root.querySelector('.live-face'), buttons = [...root.querySelectorAll('[data-zone]')];
    let picked = buttons.filter(b => b.getAttribute('aria-pressed') === 'true').map(b => b.dataset.zone);
    const h = L.mount(face, 'strike', { strike: picked, once: true, play: false });
    const sync = () => { buttons.forEach(b => b.setAttribute('aria-pressed', picked.includes(b.dataset.zone))); h.set({ strike: picked }); h.play(true); };
    const toggle = z => { picked = picked.includes(z) ? picked.filter(x => x !== z) : picked.concat(z); sync(); };
    buttons.forEach(b => b.addEventListener('click', () => toggle(b.dataset.zone)));
    face.addEventListener('click', e => { const z = h.zoneAt(e.clientX, e.clientY); if (z) toggle(z); });
    onView(root, () => h.play(true));
  });

  // Miss: five answer tiles, each drawing its own ball flight; the big view redraws for the one you pick.
  document.querySelectorAll('[data-live="miss"]').forEach(root => {
    const tiles = [...root.querySelectorAll('[data-miss]')], big = root.querySelector('.live-flight');
    const minis = tiles.map(b => L.mount(b.querySelector('.live-mini'), 'miss', { miss: b.dataset.miss, mini: true, once: true, play: false }));
    let sel = (tiles.find(b => b.getAttribute('aria-pressed') === 'true') || tiles[0]).dataset.miss;
    const h = L.mount(big, 'miss', { miss: sel, once: true, play: false });
    tiles.forEach((b, i) => b.addEventListener('click', () => {
      sel = b.dataset.miss; tiles.forEach(t => t.setAttribute('aria-pressed', t === b));
      h.set({ miss: sel }); h.play(true); minis[i].play(true);
    }));
    onView(root, () => { minis.forEach(m => m.play(true)); h.play(true); });
  });

  const HOLD = { slow: 0.4 + 35 / 30 + 0.25, smooth: 0.4 + 36 / 30 + 0.25, rushed: 0.4 + 27 / 30 + 0.25 };   // just after impact, once the trail has faded
  // Tempo: three swings that start together, so the timing difference shows (frames at 30 fps).
  document.querySelectorAll('[data-live="tempo"]').forEach(root => {
    const hs = [...root.querySelectorAll('[data-tempo]')].map(el => L.mount(el, 'tempo', { tempo: el.dataset.tempo, once: true, play: false, hold: HOLD[el.dataset.tempo] }));
    const play = () => hs.forEach(h => h.play(true));
    const btn = root.querySelector('.live-replay'); if (btn) btn.addEventListener('click', play);
    onView(root, play);
  });

  // Transition: three tiles that play together, with a replay button.
  document.querySelectorAll('[data-live="transition"]').forEach(root => {
    const hs = [...root.querySelectorAll('[data-transition]')].map(el => L.mount(el, 'load', { transition: el.dataset.transition, mini: true, once: true, play: false }));
    const play = () => hs.forEach(h => h.play(true));
    const btn = root.querySelector('.live-replay'); if (btn) btn.addEventListener('click', play);
    onView(root, play);
  });
})();
