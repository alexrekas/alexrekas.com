/* Shaftland line graphics: one-color technical line drawings (SVG) with mono labels and leader lines.
   Usage: const h = ShaftlandLines.mount(containerElement, 'sceneName', {options});
          h.set({...}) · h.at(t) · h.zoneAt(clientX, clientY) (strike only) · h.destroy()
   Colors come from CSS on the container: color = line/label color, --accent = blue, --current = the golfer's
   current shaft (neon yellow). Each scene loops in a few seconds, pauses off screen, and shows a still
   frame with reduced motion. The ASCII hero stays separate (ascii-graphics.js). */
(function (root) {
  const NS = 'http://www.w3.org/2000/svg';
  const ss = x => x <= 0 ? 0 : x >= 1 ? 1 : x * x * (3 - 2 * x);
  const cl = (x, a = 0, b = 1) => x < a ? a : x > b ? b : x;
  const lerp = (a, b, t) => a + (b - a) * t;
  const hash = n => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
  const el = (tag, attrs, parent) => { const e = document.createElementNS(NS, tag); for (const k in attrs) e.setAttribute(k, attrs[k]); if (parent) parent.appendChild(e); return e; };
  const txt = (parent, x, y, s, cls = 'lbl', anchor = 'start') => { const t = el('text', { x, y, class: cls, 'text-anchor': anchor }, parent); t.textContent = s; return t; };
  const STYLE = `
    .ln{fill:none;stroke:currentColor;stroke-width:1.4;stroke-linecap:round;stroke-linejoin:round;vector-effect:non-scaling-stroke}
    .ln.thin{stroke-width:1;opacity:.45}.ln.faint{stroke-width:1;opacity:.22}.ln.dash{stroke-dasharray:4 4}
    .ln.bold{stroke-width:2.2}
    .ac{stroke:var(--accent,#7089FF)}.cu{stroke:var(--current,#E6FF4A)}
    .fa{fill:var(--accent,#7089FF);stroke:none}.fc{fill:currentColor;stroke:none}.fcu{fill:var(--current,#E6FF4A);stroke:none}
    .soft{fill:var(--accent,#7089FF);fill-opacity:.18;stroke:none}.face{fill:currentColor;fill-opacity:.07;stroke:none}
    .lbl{font:500 11px 'JetBrains Mono',ui-monospace,monospace;letter-spacing:.06em;fill:currentColor;opacity:.62}
    .lbl.a{fill:var(--accent,#7089FF);opacity:1}.lbl.big{font-size:22px;letter-spacing:0;opacity:1;font-weight:500}
    .lbl.cu{fill:var(--current,#E6FF4A);opacity:1}.lbl.xl{font-size:22px}`;

  // smooth closed path through points (Catmull-Rom -> cubic Bezier)
  function smooth(P, closed = true, k = 0.5) {
    const n = P.length, pt = i => P[closed ? (i + n) % n : Math.max(0, Math.min(n - 1, i))];
    let d = `M${P[0][0]},${P[0][1]}`;
    for (let i = 0; i < (closed ? n : n - 1); i++) {
      const p0 = pt(i - 1), p1 = pt(i), p2 = pt(i + 1), p3 = pt(i + 2);
      const c1 = [p1[0] + (p2[0] - p0[0]) * k / 3, p1[1] + (p2[1] - p0[1]) * k / 3], c2 = [p2[0] - (p3[0] - p1[0]) * k / 3, p2[1] - (p3[1] - p1[1]) * k / 3];
      d += ` C${c1[0].toFixed(1)},${c1[1].toFixed(1)} ${c2[0].toFixed(1)},${c2[1].toFixed(1)} ${p2[0].toFixed(1)},${p2[1].toFixed(1)}`;
    }
    return d + (closed ? 'Z' : '');
  }
  const inPoly = (P, x, y) => { let c = false; for (let i = 0, j = P.length - 1; i < P.length; j = i++) { const [xi, yi] = P[i], [xj, yj] = P[j]; if (((yi > y) !== (yj > y)) && (x < (xj - xi) * (y - yi) / (yj - yi) + xi)) c = !c; } return c; };
  const leader = (g, x, y, lx, ly, label, cls = 'a') => { el('circle', { cx: x, cy: y, r: 2.5, class: cls === 'a' ? 'fa' : 'fc' }, g); el('path', { d: `M${x},${y} L${lx},${ly} L${lx + 14},${ly}`, class: 'ln thin' + (cls === 'a' ? ' ac' : '') }, g); return txt(g, lx + 18, ly + 4, label, 'lbl' + (cls === 'a' ? ' a' : '')); };
  const pathLen = p => { try { return p.getTotalLength(); } catch (e) { return 1000; } };
  // Lines keep a constant width (non-scaling stroke), so dashes are measured in screen pixels:
  // scale the path length by the current on-screen scale, and drop the dash entirely once fully drawn.
  const draw = (p, f) => {
    f = cl(f); if (f >= 1) { p.removeAttribute('stroke-dasharray'); p.removeAttribute('stroke-dashoffset'); return; }
    const m = p.getScreenCTM ? p.getScreenCTM() : null, k = m ? Math.hypot(m.a, m.b) || 1 : 1;
    const L = (p._len || (p._len = pathLen(p))) * k + 2;
    p.setAttribute('stroke-dasharray', `${L} ${L}`); p.setAttribute('stroke-dashoffset', L * (1 - f));
  };

  // ---------- driver face-on, drawn by Alex (three SVG shapes: head, face, hosel), shared by strike and measure ----------
  // HEAD_D and HOSEL_D are in his own units (765x627; hosel end squared off); HEAD_T maps them into scene units.
  const HEAD_D = 'M455.41,390.19c15.82,3.11,31.04,1.45,44.88-4.81,4.02-1.82,8-3.88,11.82-6.14,6.08-3.59,11.54-8.14,16.26-13.4,9.61-10.73,26.09-29.37,30.64-27.73,5.32,1.91,21.39,7.85,28.56,10.17,9.53,3-12.14,48.86-12.46,50.02-4.5,11.16-13.78,27.02-20.49,38.5-22.08,37.15-45.03,74.6-75.17,106.25-35.38,36.67-80.96,64.06-131.14,75.18-64.59,15.09-160.73,12.25-220.56-17.25-19.6-9.68-37.13-22.95-53.35-37.5-30.23-27.18-56.1-59.23-68.28-98.18-7-20.7-10.42-46.45,3.29-64.6,9.5-13.45,27.77-21.28,44.16-25.82,23.87-6.77,48.39-11.8,72.82-16.33,17.08-3.1,33.65-5.4,50.83-7.28,29.84-3.28,60.51-4.49,90.39-2.7,51.11,3.15,100.31,14.72,148.78,30.63,12.73,4.13,25.73,8.61,38.83,10.96L455.41,390.19Z';
  const HOSEL_D = 'M537.91,351.12l24.51-35.19c5.17-7.44,11.29-17.64,18.62-18.58l57.95-93.92L763.84,1.62L800.9,24.6L615.49,319.83l.54,5.78-29.91,56.17L537.91,351.12Z';
  const HEAD_T = { x: 144, y: 10, s: 1 };
  // Face: his face shape, sampled into scene units.
  const FACE = [[439.4,615.9],[421.5,617.7],[403.4,618.5],[385.4,618.2],[367.4,616.7],[349.5,614.1],[331.8,610.3],[314.5,605.3],[297.5,599.1],[281.1,591.7],[265.1,583.2],[249.9,573.5],[235.5,562.6],[222.0,550.5],[209.7,537.4],[198.6,523.1],[188.7,508.0],[180.1,492.1],[173.2,475.4],[169.1,457.9],[169.7,439.9],[177.0,423.6],[190.4,411.5],[206.6,403.5],[223.8,398.1],[241.3,393.9],[259.1,390.3],[276.8,387.1],[294.7,384.4],[312.6,382.2],[330.6,380.4],[348.6,379.1],[366.6,378.3],[384.7,378.0],[402.8,378.3],[420.8,379.1],[438.8,380.6],[456.8,382.7],[474.6,385.4],[492.4,388.7],[510,392.8],[527.4,397.5],[544.7,402.9],[561.6,409.1],[578.6,415.3],[595.3,422.1],[611.6,430.0],[626.9,439.6],[639.9,452.0],[647.0,468.4],[645.3,486.3],[637.9,502.7],[627.3,517.3],[615.1,530.6],[602,543.0],[588.0,554.5],[573.4,565.1],[558.1,574.8],[542.4,583.5],[526.1,591.4],[509.4,598.2],[492.3,604.1],[474.9,609.1],[457.3,613.0]];
  const FX0 = 169, FX1 = 647, FY0 = 378, FY1 = 618;
  // Hosel end (scene units) and the shaft axis running up and out of it (about a 58° lie).
  const HOSEL = { x: 144 + 782.37, y: 10 + 13.11, ux: 0.526, uy: -0.851 };
  function drawDriver(g, opt = {}) {
    const { x: ax, y: ay, ux, uy } = HOSEL, fl = opt.shaftLen || 200, perp = [-uy, ux];
    const seg = (w, a, b) => `M${ax + ux * a + perp[0] * w},${ay + uy * a + perp[1] * w} L${ax + ux * b + perp[0] * w},${ay + uy * b + perp[1] * w}`;
    const cap = (w, a) => `M${ax + ux * a + perp[0] * w},${ay + uy * a + perp[1] * w} L${ax + ux * a - perp[0] * w},${ay + uy * a - perp[1] * w}`;
    // head and face first, then hosel, ferrule and shaft drawn over them
    const tf = `translate(${HEAD_T.x},${HEAD_T.y}) scale(${HEAD_T.s})`;
    el('path', { d: HEAD_D, transform: tf, class: 'ln bold', fill: 'var(--page,#0B0B0C)', style: 'fill:var(--page,#0B0B0C)' }, g);
    el('path', { d: smooth(FACE), class: 'face' }, g);
    el('path', { d: smooth(FACE), class: 'ln thin' }, g);
    el('path', { d: HOSEL_D, transform: tf, class: 'ln bold', fill: 'var(--page,#0B0B0C)', style: 'fill:var(--page,#0B0B0C)' }, g);
    el('path', { d: seg(13, 0, 22) + seg(-13, 0, 22) + cap(13, 22), class: 'ln' }, g);
    el('path', { d: seg(9, 22, fl) + seg(-9, 22, fl), class: 'ln' }, g);
  }

  const SCENES = {};

  // ---------- strike: tap one or more of 9 zones ----------
  const ZX = { toe: 0, center: 1, heel: 2 }, ZY = { high: 0, mid: 1, low: 2 };
  const LEGACY = { center: 'mid-center', high: 'high-center', low: 'low-center', toe: 'mid-toe', heel: 'mid-heel' };
  const zoneOf = n => { n = LEGACY[n] || n; const [v, h] = String(n).split('-'); return (v in ZY && h in ZX) ? [ZX[h], ZY[v]] : null; };
  const zoneRect = (c, r) => [FX0 + (FX1 - FX0) * c / 3, FY0 + (FY1 - FY0) * r / 3, FX0 + (FX1 - FX0) * (c + 1) / 3, FY0 + (FY1 - FY0) * (r + 1) / 3];
  const zoneName = (c, r) => ['high', 'mid', 'low'][r] + '-' + ['toe', 'center', 'heel'][c];
  SCENES.strike = { view: [125, 240, 720, 460], L: 4, still: 3.8, build(svg, o) {
    // narrow panels (phones): crop the shaft shorter so the head and its tap zones get bigger
    const cw = svg.parentNode && svg.parentNode.clientWidth;
    if (o.compact || (o.compact !== false && cw && cw < 520)) svg.setAttribute('viewBox', '130 300 680 400');
    const g = el('g', {}, svg); drawDriver(g, { shaftLen: 120 });
    const clip = el('clipPath', { id: 'fc' + Math.random().toString(36).slice(2) }, svg); el('path', { d: smooth(FACE) }, clip);
    const zg = el('g', { 'clip-path': `url(#${clip.id})` }, g);
    const zones = []; for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) { const R = zoneRect(c, r); zones.push(el('rect', { x: R[0], y: R[1], width: R[2] - R[0], height: R[3] - R[1], class: 'soft', opacity: 0 }, zg)); }
    if (o.grid !== false && !o.mini) for (const k of [1, 2]) { const gx = FX0 + (FX1 - FX0) * k / 3, gy = FY0 + (FY1 - FY0) * k / 3; el('path', { d: `M${gx},${FY0} L${gx},${FY1} M${FX0},${gy} L${FX1},${gy}`, class: 'ln thin dash' }, zg); }
    if (!o.mini) { txt(g, 150, 672, 'TOE', 'lbl xl'); txt(g, 744, 672, 'HEEL', 'lbl xl', 'end'); }
    const dots = []; for (let k = 0; k < 8; k++) dots.push([el('circle', { r: 16, class: 'ln ac', opacity: 0 }, zg), el('circle', { r: 7, class: 'fa', opacity: 0 }, zg)]);
    return t => {
      const list = [].concat(o.strike == null ? [] : o.strike), all = list.includes('all');
      const picked = list.map(zoneOf).filter(Boolean), keys = new Set(picked.map(z => z[1] * 3 + z[0]));
      const hz = o.hover ? zoneOf(o.hover) : null;
      zones.forEach((z, i) => z.setAttribute('opacity', all ? 0 : keys.has(i) ? 1 : (hz && hz[1] * 3 + hz[0] === i ? 0.45 : 0)));
      const targets = all ? [[FX0 + 70, FY0 + 35, FX1 - 70, FY1 - 35]] : picked.map(z => zoneRect(z[0], z[1]));
      dots.forEach(([ring, dot], k) => {
        const tk = 0.3 + k * 0.42; if (o.impacts === false || !targets.length || t < tk) { ring.setAttribute('opacity', 0); dot.setAttribute('opacity', 0); return; }
        const R = targets[k % targets.length], cx = (R[0] + R[2]) / 2, cy = (R[1] + R[3]) / 2, sx = all ? (R[2] - R[0]) / 2 : (R[2] - R[0]) * 0.22, sy = all ? (R[3] - R[1]) / 2 : (R[3] - R[1]) * 0.22;
        let X = cx + (hash(k * 5.1) - 0.5) * 2 * sx, Y = cy + (hash(k * 9.7) - 0.5) * 2 * sy; if (!inPoly(FACE, X, Y)) { X = cx; Y = cy; }
        const age = t - tk; dot.setAttribute('cx', X); dot.setAttribute('cy', Y); dot.setAttribute('opacity', 1);
        ring.setAttribute('cx', X); ring.setAttribute('cy', Y); ring.setAttribute('r', 7 + 22 * ss(age / 0.4)); ring.setAttribute('opacity', age < 0.4 ? 1 - age / 0.4 : 0);
      });
    };
  }, zoneAt(x, y) { if (!inPoly(FACE, x, y)) return null; return zoneName(Math.min(2, Math.max(0, Math.floor((x - FX0) / (FX1 - FX0) * 3))), Math.min(2, Math.max(0, Math.floor((y - FY0) / (FY1 - FY0) * 3)))); } };

  // ---------- measure: the traced driver at its 60° lie, tape up the back of the shaft (USGA method) ----------
  SCENES.measure = { view: [0, 0, 440, 320], L: 6, still: 5.2, build(svg, o) {
    const len = o.length || 45.75, g = el('g', {}, svg), gy = 290, s = 0.13, tx = 6, ty = gy - 637.2 * s;
    const ux = HOSEL.ux, uy = HOSEL.uy, H = [tx + HOSEL.x * s, ty + HOSEL.y * s];
    const tg = (gy - H[1]) / uy, G0 = [H[0] + ux * tg, gy];           // where the shaft axis meets the floor (heel)
    const Lc = 300, E = [G0[0] + ux * Lc, G0[1] + uy * Lc];           // end of grip
    el('path', { d: `M10,${gy} L${E[0] + 40},${gy}`, class: 'ln thin' }, g);
    const head = el('g', { transform: `translate(${tx},${ty}) scale(${s})` }, g);
    drawDriver(head, { shaftLen: 120 });
    const p = [-uy, ux], from = [H[0] + ux * 120 * s, H[1] + uy * 120 * s], g0 = [E[0] - ux * 66, E[1] - uy * 66];
    el('path', { d: `M${from[0] + p[0] * 1.2},${from[1] + p[1] * 1.2} L${g0[0] + p[0] * 1.2},${g0[1] + p[1] * 1.2} M${from[0] - p[0] * 1.2},${from[1] - p[1] * 1.2} L${g0[0] - p[0] * 1.2},${g0[1] - p[1] * 1.2}`, class: 'ln' }, g);
    el('path', { d: `M${g0[0] + p[0] * 3.2},${g0[1] + p[1] * 3.2} L${E[0] + p[0] * 3.2},${E[1] + p[1] * 3.2} L${E[0] - p[0] * 3.2},${E[1] - p[1] * 3.2} L${g0[0] - p[0] * 3.2},${g0[1] - p[1] * 3.2} Z`, class: 'ln' }, g);
    el('path', { d: `M${G0[0] + 36},${gy} A36,36 0 0,0 ${G0[0] + 36 * ux},${gy + 36 * uy}`, class: 'ln thin dash' }, g); txt(g, G0[0] + 42, gy - 8, '60°');
    const off = [p[0] * 12, p[1] * 12], T0 = [G0[0] + off[0], G0[1] + off[1]], T1 = [E[0] + off[0], E[1] + off[1]];
    const tape = el('path', { d: `M${T0[0]},${T0[1]} L${T1[0]},${T1[1]}`, class: 'ln ac' }, g);
    const ticks = el('g', {}, g); for (let k = 0; k <= 24; k++) { const f = k / 24, x = T0[0] + (T1[0] - T0[0]) * f, y = T0[1] + (T1[1] - T0[1]) * f, w = k % 4 === 0 ? 7 : 4; el('path', { d: `M${x},${y} L${x + p[0] * w},${y + p[1] * w}`, class: 'ln ac', 'data-f': f }, ticks); }
    const read = txt(g, 0, 0, '', 'lbl a');
    if (!o.mini) { leader(g, G0[0], gy, G0[0] - 20, gy + 18, 'HEEL', 'i'); txt(g, E[0] - 10, E[1] - 12, 'END OF GRIP', 'lbl', 'end'); }
    return t => {
      const f = ss(cl((t - 0.8) / 2.6)); draw(tape, f);
      [...ticks.children].forEach(c => c.setAttribute('opacity', +c.getAttribute('data-f') <= f + 0.001 ? 1 : 0));
      const x = T0[0] + (T1[0] - T0[0]) * f, y = T0[1] + (T1[1] - T0[1]) * f;
      read.setAttribute('x', x + 16); read.setAttribute('y', y + 4); read.textContent = (f * len).toFixed(2) + ' IN';
    };
  } };

  // ---------- head weight: one old-fashioned cast weight (trapezoid with a knob), dropped onto a line ----------
  // o.weight: grams (e.g. 10, 14, 18) or 'stock'. Bigger grams, slightly bigger weight. The label is large on purpose.
  SCENES.weights = { view: [0, 0, 320, 220], L: 3.2, still: 2.4, build(svg, o) {
    const g = el('g', {}, svg), stock = o.weight == null || o.weight === 'stock', w = stock ? 0 : +o.weight, k = stock ? 1 : 0.85 + Math.max(0, Math.min(24, w - 4)) / 60, gy = 176;
    el('path', { d: `M60,${gy} L260,${gy}`, class: 'ln thin' }, g);
    const wt = el('g', {}, g);
    el('path', { d: 'M-62,0 L62,0 L44,-76 L-44,-76 Z', class: 'ln bold', style: 'fill:var(--page,#0B0B0C)' }, wt);
    el('path', { d: 'M-50,-12 L50,-12', class: 'ln faint' }, wt);
    el('path', { d: 'M-14,-76 C-14,-100 14,-100 14,-76', class: 'ln bold' }, wt);
    el('path', { d: 'M-6,-76 C-6,-90 6,-90 6,-76', class: 'ln thin' }, wt);
    const t = txt(wt, 0, -30, stock ? 'STOCK' : w + 'G', 'lbl a', 'middle'); t.setAttribute('style', `font-size:${stock ? 20 : 28}px;font-weight:500;letter-spacing:.02em`);
    const shadow = el('path', { d: '', class: 'ln thin' }, g);
    if (!o.mini) txt(g, 160, 204, stock ? 'STOCK HEAD WEIGHTS' : 'HEAD WEIGHT', 'lbl', 'middle');
    return tt => { const f = cl(tt / 0.8), y = f < 1 ? lerp(-50, 0, f * f) : -Math.abs(Math.sin((tt - 0.8) * 10)) * 5 * Math.exp(-(tt - 0.8) * 6);
      wt.setAttribute('transform', `translate(160,${gy + y}) scale(${k})`); const sw = 62 * k * (0.7 + 0.3 * (1 - Math.min(1, Math.abs(y) / 50))); shadow.setAttribute('d', `M${160 - sw},${gy + 4} L${160 + sw},${gy + 4}`); };
  } };

  // ---------- sole: a driver seen from below, with that model's weights (ports or a sliding/positional weight) ----------
  // Stock values are from secondary sources (maker listings via golf media and retailers); label them sample data.
  // Layout: face (leading edge) at the top, heel on the left, toe on the right.
  const SOLES = {
    gt2: { name: 'Titleist GT2', outline: [[60,58],[120,40],[200,36],[270,44],[312,70],[322,118],[304,168],[262,204],[200,222],[140,216],[92,192],[58,150],[48,104]],
      ports: [{ id: 'rear', label: 'REAR', x: 196, y: 196, stock: 9 }] },
    g440max: { name: 'Ping G440 Max', outline: [[58,62],[120,40],[200,34],[276,42],[318,70],[326,122],[306,174],[262,210],[200,226],[136,220],[88,196],[56,152],[46,106]],
      track: { grams: 29, positions: [{ id: 'draw', label: 'DRAW', x: 140, y: 206 }, { id: 'neutral', label: 'NEUTRAL', x: 196, y: 214 }, { id: 'fade', label: 'FADE', x: 252, y: 204 }], stock: 'neutral' } },
    qi4d: { name: 'TaylorMade Qi4D', outline: [[60,60],[122,42],[200,36],[272,44],[314,68],[324,116],[306,166],[264,202],[200,220],[138,214],[90,190],[58,148],[48,104]],
      ports: [{ id: 'front-heel', label: 'FRONT HEEL', x: 120, y: 74, stock: 4 }, { id: 'front-toe', label: 'FRONT TOE', x: 262, y: 74, stock: 4 }, { id: 'back-heel', label: 'BACK HEEL', x: 136, y: 184, stock: 9 }, { id: 'back-toe', label: 'BACK TOE', x: 256, y: 184, stock: 9 }] },
  };
  SCENES.sole = { view: [0, 0, 380, 304], L: 3, still: 2.4, build(svg, o) {
    const root0 = el('g', {}, svg), g = el('g', { transform: 'translate(0,26)' }, root0), H = SOLES[o.model] || SOLES.gt2, set = o.weights || {}, at = o.setting || (H.track && H.track.stock);
    el('path', { d: smooth(H.outline), class: 'ln bold', style: 'fill:var(--page,#0B0B0C)' }, g);
    el('path', { d: smooth([[64,62],[124,46],[200,42],[268,48],[308,70]], false), class: 'ln ac' }, g);
    el('circle', { cx: 74, cy: 58, r: 10, class: 'ln' }, g);
    if (!o.mini) { txt(g, 200, 64, 'FACE', 'lbl', 'middle'); txt(g, 8, 132, 'HEEL'); txt(g, 372, 132, 'TOE', 'lbl', 'end'); }
    const anim = [];
    if (H.ports) H.ports.forEach((pt, i) => {
      const grams = set[pt.id] != null ? +set[pt.id] : pt.stock, changed = grams !== pt.stock;
      el('circle', { cx: pt.x, cy: pt.y, r: 12, class: 'ln' + (changed ? ' ac' : '') }, g);
      const dot = el('circle', { cx: pt.x, cy: pt.y, r: 0, class: changed ? 'fa' : 'fc', opacity: changed ? 1 : 0.55 }, g);
      el('path', { d: `M${pt.x - 5},${pt.y} L${pt.x + 5},${pt.y}`, class: 'ln', style: 'stroke:var(--page,#0B0B0C);stroke-width:2' }, g);
      if (!o.mini) { const front = pt.y < 120, lx = H.ports.length === 1 ? pt.x : (pt.x < 200 ? 90 : 290), ly = front ? -8 : 252; txt(g, lx, ly, `${pt.label} · ${grams}G`, changed ? 'lbl a' : 'lbl', 'middle'); el('path', { d: `M${pt.x},${pt.y + (front ? -12 : 12)} L${lx},${ly + (front ? 6 : -12)}`, class: 'ln thin' + (changed ? ' ac' : '') }, g); }
      anim.push(tt => dot.setAttribute('r', 8 * ss(cl((tt - i * 0.15) / 0.5))));
    });
    if (H.track) {
      const P = H.track.positions, grams = o.trackGrams != null ? +o.trackGrams : H.track.grams;
      el('path', { d: `M${P[0].x},${P[0].y} Q${P[1].x},${P[1].y + 12} ${P[2].x},${P[2].y}`, class: 'ln', style: 'stroke-width:14;opacity:.14' }, g);
      P.forEach((q, i) => { el('path', { d: `M${q.x},${q.y - 9} L${q.x},${q.y + 9}`, class: 'ln thin' }, g); if (!o.mini) { const lx = [70, 196, 322][i], ly = 252; txt(g, lx, ly, q.label, q.id === at ? 'lbl a' : 'lbl', 'middle'); el('path', { d: `M${q.x},${q.y + 12} L${lx},${ly - 12}`, class: 'ln faint' }, g); } });
      const target = P.find(q => q.id === at) || P[1], start = P.find(q => q.id === H.track.stock) || P[1];
      const wt = el('g', {}, g); el('rect', { x: -15, y: -9, width: 30, height: 18, rx: 4, class: 'fa' }, wt); const wl = txt(wt, 0, -16, grams + 'G', 'lbl a', 'middle');
      anim.push(tt => { const f = ss(cl((tt - 0.3) / 1.2)); wt.setAttribute('transform', `translate(${lerp(start.x, target.x, f)},${lerp(start.y, target.y, f)})`); });
    }
    if (!o.mini) txt(g, 200, 274, H.name.toUpperCase() + ' · SOLE', 'lbl', 'middle');
    return tt => anim.forEach(f => f(tt));
  } };

  // ---------- speed: half-circle gauge ----------
  SCENES.speed = { view: [0, 0, 320, 222], L: 4, still: 3, build(svg, o) {
    const g = el('g', {}, svg), mph = o.mph || 112, lo = 60, hi = 130, cx = 160, cy = 160, R = 120;
    const P = (v, r) => { const a = Math.PI * (1 - (v - lo) / (hi - lo)); return [cx + Math.cos(a) * r, cy - Math.sin(a) * r]; };
    el('path', { d: `M${cx - R},${cy} A${R},${R} 0 0,1 ${cx + R},${cy}`, class: 'ln thin' }, g);
    for (let v = lo; v <= hi; v += 5) { const a = P(v, R), b = P(v, R - (v % 10 ? 5 : 10)); el('path', { d: `M${a[0]},${a[1]} L${b[0]},${b[1]}`, class: 'ln thin' }, g); if (v % 20 === 0) { const q = P(v, R + 14); txt(g, q[0], q[1] + 4, String(v), 'lbl', 'middle'); } }
    const arc = el('path', { d: '', class: 'ln ac bold' }, g), needle = el('path', { d: '', class: 'ln' }, g); el('circle', { cx, cy, r: 4, class: 'fc' }, g);
    const read = txt(g, cx, cy + 32, '', 'lbl big', 'middle'); txt(g, cx + 2, cy + 48, 'MPH CLUB SPEED', 'lbl', 'middle');
    const speedFormat = new Intl.NumberFormat('en-US', { maximumFractionDigits: 2 });
    return t => { const f = ss(cl(t / 1.8)), v = lerp(lo, cl(mph, lo, hi), f), a = P(lo, R), b = P(v, R), n = P(v, R - 22); arc.setAttribute('d', `M${a[0]},${a[1]} A${R},${R} 0 0,1 ${b[0]},${b[1]}`); needle.setAttribute('d', `M${cx},${cy} L${n[0]},${n[1]}`); read.textContent = f === 1 ? speedFormat.format(mph) : Math.round(lerp(lo, mph, f)); };
  } };

  // ---------- flight: side view, three heights ----------
  SCENES.flight = { view: [0, 0, 360, 200], L: 3.6, still: 2.8, build(svg, o) {
    const g = el('g', {}, svg), sel = o.flight || 'mid', ap = { low: 70, mid: 110, high: 150 }, gy = 180, x0 = 20, x1 = 340;
    el('path', { d: `M10,${gy} L350,${gy}`, class: 'ln thin' }, g);
    const tr = k => { let d = ''; for (let i = 0; i <= 60; i++) { const s = i / 60, x = lerp(x0, x1, s), y = gy - ap[k] * Math.sin(Math.PI * Math.pow(s, 1.3)); d += (i ? 'L' : 'M') + x.toFixed(1) + ',' + y.toFixed(1); } return d; };
    for (const k of ['low', 'mid', 'high']) if (k !== sel) el('path', { d: tr(k), class: 'ln faint dash' }, g);
    const p = el('path', { d: tr(sel), class: 'ln ac bold' }, g), ball = el('circle', { r: 5, class: 'fc' }, g);
    if (!o.mini) { txt(g, x0, gy + 16, 'TEE'); txt(g, lerp(x0, x1, 0.587), gy - ap[sel] - 10, sel.toUpperCase(), 'lbl a', 'middle'); }
    return t => { const f = ss(cl(t / 2.2)); draw(p, f); const s = f, x = lerp(x0, x1, s), y = gy - ap[sel] * Math.sin(Math.PI * Math.pow(s, 1.3)); ball.setAttribute('cx', x); ball.setAttribute('cy', y); ball.setAttribute('opacity', f < 1 ? 1 : 0); };
  } };

  // ---------- miss: top-down, five curves ----------
  SCENES.miss = { view: [0, 0, 320, 260], L: 3.4, still: 2.6, build(svg, o) {
    const g = el('g', {}, svg), sel = o.miss || 'hook', off = { hook: -130, draw: -55, straight: 0, fade: 55, slice: 130 }, tx = 160, ty = 240, top = 24;
    el('path', { d: `M${tx},${ty} L${tx},${top}`, class: 'ln faint dash' }, g);
    const cur = k => { let d = ''; for (let i = 0; i <= 40; i++) { const s = i / 40; d += (i ? 'L' : 'M') + (tx + off[k] * s * s).toFixed(1) + ',' + lerp(ty, top + 8, s).toFixed(1); } return d; };
    if (!o.mini) for (const k in off) if (k !== sel) el('path', { d: cur(k), class: 'ln faint' }, g);
    const p = el('path', { d: cur(sel), class: 'ln ac bold' }, g), ball = el('circle', { r: 5, class: 'fc' }, g);
    el('path', { d: `M${tx - 6},${ty} L${tx + 6},${ty} M${tx},${ty - 6} L${tx},${ty + 6}`, class: 'ln' }, g);
    if (!o.mini) txt(g, tx + off[sel], top, sel.toUpperCase(), 'lbl a', 'middle');
    return t => { const f = ss(cl(t / 2)); draw(p, f); ball.setAttribute('cx', tx + off[sel] * f * f); ball.setAttribute('cy', lerp(ty, top + 8, f)); ball.setAttribute('opacity', f < 1 ? 1 : 0); };
  } };

  // ---------- tempo (timing): a club swings back and through, timed in video frames ----------
  const TEMPO = { slow: [28, 7], smooth: [27, 9], rushed: [18, 9], normal: [27, 9], jerky: [18, 9] }; // slow 4:1, smooth 3:1, rushed 2:1 (frames at 30 fps)
  SCENES.tempo = { view: [0, 0, 300, 230], L: o => { const [b, d] = TEMPO[o.tempo] || TEMPO.normal; return 0.4 + (b + d) / 30 + 0.8; }, still: o => { const [b] = TEMPO[o.tempo] || TEMPO.normal; return 0.4 + b / 30 * 0.99; }, build(svg, o) {
    const g = el('g', {}, svg), k = TEMPO[o.tempo] ? o.tempo : 'smooth', [bf, df] = TEMPO[k], bs = bf / 30, ds = df / 30, cx = 150, cy = 92, R = 68;
    const A0 = -Math.PI / 2, A1 = A0 - Math.PI * 1.45;
    el('circle', { cx, cy, r: R, class: 'ln faint dash' }, g); el('circle', { cx, cy, r: 4, class: 'fc' }, g);
    const club = el('path', { d: '', class: 'ln bold' }, g), head = el('circle', { r: 6, class: 'fa' }, g), trail = el('path', { d: '', class: 'ln ac' }, g);
    const bw = 220, x0 = 40, by = 196, split = bw * bf / (bf + df);
    el('path', { d: `M${x0},${by} L${x0 + bw},${by}`, class: 'ln faint' }, g); el('path', { d: `M${x0 + split},${by - 6} L${x0 + split},${by + 6}`, class: 'ln thin' }, g);
    const fill = el('path', { d: '', class: 'ln bold' }, g), fill2 = el('path', { d: '', class: 'ln ac bold' }, g);
    if (!o.mini) { txt(g, x0, by + 20, 'BACK ' + bf); txt(g, x0 + bw, by + 20, 'DOWN ' + df, 'lbl a', 'end'); txt(g, 150, 16, (bf / df).toFixed(1).replace('.0', '') + ':1', 'lbl', 'middle'); }
    const angle = tt => { const t0 = 0.4; if (tt < t0) return A0; if (tt < t0 + bs) { const u = (tt - t0) / bs; return lerp(A0, A1, (k === 'jerky' || k === 'rushed') ? 1 - Math.pow(1 - u, 2.2) : ss(u)); } if (tt < t0 + bs + ds) { const u = (tt - t0 - bs) / ds; return lerp(A1, A0, u * u); } return A0; };
    return t => {
      const a = angle(t), h = [cx + Math.cos(a) * R, cy - Math.sin(a) * R]; club.setAttribute('d', `M${cx},${cy} L${h[0]},${h[1]}`); head.setAttribute('cx', h[0]); head.setAttribute('cy', h[1]);
      let d = ''; for (let i = 0; i <= 12; i++) { const ab = angle(Math.max(0, t - i * 0.015)); d += (i ? 'L' : 'M') + (cx + Math.cos(ab) * R).toFixed(1) + ',' + (cy - Math.sin(ab) * R).toFixed(1); } trail.setAttribute('d', d);
      const e = t - 0.4, fb = cl(e / bs) * split, fd = cl((e - bs) / ds) * (bw - split);
      fill.setAttribute('d', fb > 0 ? `M${x0},${by} L${x0 + fb},${by}` : ''); fill2.setAttribute('d', fd > 0 ? `M${x0 + split},${by} L${x0 + split + fd},${by}` : '');
    };
  } };

  // ---------- transition: the club at the top bows as the downswing starts ----------
  const TR = { quick: 'aggressive', between: 'moderate' };
  const trOf = o => TR[o.tempo] || o.transition || o.tempo || 'aggressive';
  // load: the first moment of the downswing, face-on for a right-handed golfer (grip on the left). As the hands start down,
  // the shaft bows toward the ground side (cantilever shape, most curvature near the butt). Dashed line = a rigid shaft.
  // Aggressive: no pause, fast hands, deep bow. Smooth: a pause at the top, gentle start, slight bow.
  const LOADT = { aggressive: { L: 2.2, p0: 0.1, p1: 0.34, d: 34, ticks: 3 }, moderate: { L: 2.8, p0: 0.16, p1: 0.48, d: 19, ticks: 2 }, smooth: { L: 3.4, p0: 0.3, p1: 0.72, d: 8, ticks: 1 } };
  const LT = o => LOADT[trOf(o)] || LOADT.moderate;
  SCENES.load = { view: [0, 0, 360, 200], L: o => LT(o).L, still: o => LT(o).L * 0.82, build(svg, o) {
    if (o.mini) svg.setAttribute('viewBox', '64 36 252 128');   // tiles: crop to the club so it reads at small sizes
    const g = el('g', {}, svg), tr = trOf(o), P = LT(o), Ls = 184;
    const H0 = [104, 84], H1 = [90, 136];                        // hands: top of backswing → early downswing (right-handed, face-on: grip on the left)
    const A0 = 0, A1 = -Math.PI * 0.075;              // rigid club direction from the hands (pointing back, rising as hands drop)
    const trail = el('path', { d: '', class: 'ln faint dash' }, g);
    const ghost = el('path', { d: '', class: 'ln faint dash' }, g);
    const shaft = el('path', { d: '', class: 'ln bold' }, g), grip = el('path', { d: '', class: 'ln', style: 'stroke-width:5;stroke-linecap:butt' }, g);
    const head = el('path', { d: 'M-3,2 C-9,-4 -9,-30 4,-34 C16,-34 18,-8 8,2 Z', class: 'ln', style: 'fill:var(--page,#0B0B0C)' }, g);   // hangs off the shaft end
    const hands = el('rect', { width: 14, height: 18, rx: 4, class: 'ln ac' }, g);
    const ticks = el('path', { d: '', class: 'ln ac' }, g), arrow = el('path', { d: '', class: 'ln ac' }, g);
    const bendG = el('g', {}, g), bendL = el('path', { d: '', class: 'ln thin ac' }, bendG), bendT = txt(bendG, 0, 0, 'BEND', 'lbl a');
    const pause = o.mini ? null : txt(g, H0[0] - 16, H0[1] - 10, 'PAUSE', 'lbl', 'end');
    if (!o.mini) { txt(g, H0[0] - 6, H0[1] - 26, 'TOP', 'lbl'); txt(g, 180, 190, { aggressive: 'AGGRESSIVE TRANSITION · MORE LOAD', moderate: 'MODERATE TRANSITION · SOME LOAD', smooth: 'SMOOTH TRANSITION · LITTLE LOAD' }[tr] || '', 'lbl', 'middle'); }
    const pathD = pts => pts.map((q, i) => (i ? 'L' : 'M') + q[0].toFixed(1) + ',' + q[1].toFixed(1)).join('');
    return t => {
      const s = (t % P.L) / P.L;
      let m, k;                                                  // m: hand travel 0..1, k: load 0..1
      if (s < P.p0) { m = 0; k = 0; }
      else if (s < P.p1) { const x = (s - P.p0) / (P.p1 - P.p0); m = tr === 'aggressive' ? 1 - Math.pow(1 - x, 3) : ss(x); k = tr === 'aggressive' ? 1 - Math.pow(1 - x, 4) : ss(x); }
      else if (s < 0.86) { m = 1; k = 1; }
      else { const x = ss((s - 0.86) / 0.14); m = 1 - x; k = 1 - x; }
      const hx = lerp(H0[0], H1[0], m), hy = lerp(H0[1], H1[1], m) + Math.sin(Math.PI * m) * -4, a = lerp(A0, A1, m);
      const dx = Math.cos(a), dy = Math.sin(a), nx = -dy, ny = dx;
      const nn = ny > 0 ? 1 : -1, dlt = P.d * k;                // bow toward the ground side
      const C = u => { const w = dlt * (3 * u * u - u * u * u) / 2; return [hx + dx * Ls * u + nx * nn * w, hy + dy * Ls * u + ny * nn * w]; };
      const pts = []; for (let i = 0; i <= 40; i++) pts.push(C(i / 40));
      shaft.setAttribute('d', pathD(pts)); grip.setAttribute('d', pathD(pts.slice(0, 10)));
      const e = C(1), r = [hx + dx * Ls, hy + dy * Ls];
      ghost.setAttribute('d', dlt > 2 ? `M${hx},${hy} L${r[0]},${r[1]}` : '');
      const q = C(0.96), ang = Math.atan2(e[1] - q[1], e[0] - q[0]) * 180 / Math.PI + 180;
      head.setAttribute('transform', `translate(${e[0]},${e[1]}) rotate(${ang})`);
      hands.setAttribute('x', hx - 7); hands.setAttribute('y', hy - 9);
      trail.setAttribute('d', m > 0.02 ? `M${H0[0]},${H0[1]} Q${H0[0] - 18},${(H0[1] + hy) / 2} ${hx},${hy}` : '');
      const moving = s >= P.p0 && s < P.p1 + 0.04;
      let td = ''; if (moving && m > 0.05) for (let i = 0; i < P.ticks; i++) { const ox = 14 + i * 7; td += `M${hx - ox},${hy - 12 - i * 5} L${hx - ox},${hy - 2 - i * 5}`; }
      ticks.setAttribute('d', td);
      arrow.setAttribute('d', moving && m > 0.05 ? `M${hx + 16},${hy + 4} L${hx + 12},${hy + 18} M${hx + 18},${hy + 13} L${hx + 12},${hy + 18} L${hx + 7},${hy + 12}` : '');
      if (pause) pause.style.opacity = tr !== 'aggressive' && s < P.p0 ? '' : '0';
      bendG.setAttribute('opacity', dlt > 6 ? 1 : 0);
      bendL.setAttribute('d', `M${r[0]},${r[1]} L${e[0]},${e[1]}`); bendT.setAttribute('x', Math.max(r[0], e[0]) + 8); bendT.setAttribute('y', (r[1] + e[1]) / 2 + 4);
    };
  } };

  // ---------- launch monitor ----------
  SCENES.monitor = { view: [0, 0, 360, 200], L: 3, still: 2.6, build(svg, o) {
    const g = el('g', {}, svg), gy = 170;
    el('path', { d: `M10,${gy} L350,${gy}`, class: 'ln thin' }, g);
    el('rect', { x: 22, y: gy - 30, width: 40, height: 28, rx: 4, class: 'ln' }, g); el('circle', { cx: 42, cy: gy - 16, r: 7, class: 'ln ac' }, g);
    const rings = [0, 1, 2].map(() => el('path', { d: '', class: 'ln ac' }, g));
    let d = ''; for (let i = 0; i <= 40; i++) { const s = i / 40; d += (i ? 'L' : 'M') + lerp(90, 360, s).toFixed(1) + ',' + (gy - 120 * Math.sin(Math.PI * Math.pow(s, 1.3))).toFixed(1); }
    const fl = el('path', { d, class: 'ln faint dash' }, g), ball = el('circle', { r: 5, class: 'fc' }, g);
    const rows = ['BALL SPEED', 'LAUNCH', 'SPIN'].map((r, i) => { txt(g, 196, 30 + i * 22, r); return el('path', { d: '', class: 'ln ac bold' }, g); });
    return t => {
      rings.forEach((r, i) => { const ph = (t / 1.2 + i / 3) % 1, rr = 14 + ph * 120; r.setAttribute('d', `M${42 + rr * Math.cos(-0.5)},${gy - 16 + rr * Math.sin(-0.5)} A${rr},${rr} 0 0,1 ${42 + rr * Math.cos(0.45)},${gy - 16 - rr * Math.sin(0.45) * -1}`); r.setAttribute('opacity', 0.7 * (1 - ph)); });
      const f = ss(cl((t - 0.3) / 1.6)); ball.setAttribute('cx', lerp(90, 360, f)); ball.setAttribute('cy', gy - 120 * Math.sin(Math.PI * Math.pow(f, 1.3))); ball.setAttribute('opacity', f < 1 ? 1 : 0);
      rows.forEach((r, i) => { const w = 70 * ss(cl((t - 0.6 - i * 0.3) / 0.6)); r.setAttribute('d', w > 0 ? `M${280},${26 + i * 22} L${280 + w},${26 + i * 22}` : ''); });
    };
  } };

  // ---------- swing video: a film strip of swing frames through a viewfinder ----------
  SCENES.video = { view: [0, 0, 360, 200], L: 4, still: 2, build(svg, o) {
    const g = el('g', {}, svg), y0 = 34, y1 = 166, fw = 72, n = 8, poses = [-0.5, -0.1, 0.5, 1.3, 1.8, 0.4, -0.9, -1.6];
    const strip = el('g', {}, g); el('path', { d: `M0,${y0} L360,${y0} M0,${y1} L360,${y1}`, class: 'ln thin' }, g);
    const frames = []; for (let i = 0; i < 7; i++) { const fr = el('g', {}, strip); el('path', { d: `M0,${y0} L0,${y1}`, class: 'ln thin' }, fr); for (let h = 8; h < fw; h += 16) { el('rect', { x: h, y: y0 - 12, width: 7, height: 6, rx: 1.5, class: 'ln faint' }, fr); el('rect', { x: h, y: y1 + 6, width: 7, height: 6, rx: 1.5, class: 'ln faint' }, fr); }
      const fig = el('g', {}, fr); el('circle', { cx: fw / 2, cy: y0 + 26, r: 8, class: 'ln' }, fig); el('path', { d: `M${fw / 2},${y0 + 34} L${fw / 2},${y0 + 78} M${fw / 2},${y0 + 78} L${fw / 2 - 12},${y1 - 6} M${fw / 2},${y0 + 78} L${fw / 2 + 12},${y1 - 6}`, class: 'ln thin' }, fig);
      const club = el('path', { d: '', class: 'ln' }, fig), arms = el('path', { d: '', class: 'ln thin' }, fig); frames.push({ fr, club, arms }); }
    const cx = 180, b0 = cx - fw / 2 - 4, b1 = cx + fw / 2 + 4;
    el('path', { d: `M${b0},${y0 - 18} l0,12 M${b0},${y0 - 18} l12,0 M${b1},${y0 - 18} l0,12 M${b1},${y0 - 18} l-12,0 M${b0},${y1 + 18} l0,-12 M${b0},${y1 + 18} l12,0 M${b1},${y1 + 18} l0,-12 M${b1},${y1 + 18} l-12,0`, class: 'ln ac bold' }, g);
    if (!o.mini) txt(g, 180, 196, 'READING THE SHAFT, FRAME BY FRAME', 'lbl a', 'middle');
    return t => {
      const shift = (t / 4) * n * fw;
      frames.forEach((F, i) => {
        const base = Math.floor(shift / fw) + i - 3, fx = cx - fw / 2 + (i - 3) * fw - (shift % fw), idx = ((base % n) + n) % n, a = poses[idx], hx = fw / 2, hy = y0 + 56;
        F.fr.setAttribute('transform', `translate(${fx},0)`);
        const ch = [hx + Math.sin(a) * 52, hy + Math.cos(a) * 52]; F.club.setAttribute('d', `M${hx},${hy} L${ch[0]},${ch[1]}`); F.arms.setAttribute('d', `M${hx},${y0 + 40} L${hx},${hy}`);
        const on = Math.abs(fx + fw / 2 - cx) < fw / 2; F.club.setAttribute('class', on ? 'ln ac bold' : 'ln'); F.fr.setAttribute('opacity', on ? 1 : 0.55);
      });
    };
  } };

  // ---------- charts from measured data ----------
  const VENTUS = [[5,11000],[10,12000],[15,12000],[20,16500],[25,22000],[30,26000],[35,29000],[40,31500]];
  const DENALI = [[5,8000],[10,9000],[15,9200],[20,10500],[25,14000],[30,18000],[33,22500],[35,24000],[40,25000]];
  const interp = (P, x) => { if (x <= P[0][0]) return P[0][1]; for (let i = 1; i < P.length; i++) if (x <= P[i][0]) return lerp(P[i - 1][1], P[i][1], (x - P[i - 1][0]) / (P[i][0] - P[i - 1][0])); return P[P.length - 1][1]; };
  const curvePath = (P, X, Y, from = 5, to = 40) => { let d = ''; for (let i = 0; i <= 70; i++) { const inch = lerp(from, to, i / 70); d += (i ? 'L' : 'M') + X(inch).toFixed(1) + ',' + Y(interp(P, inch)).toFixed(1); } return d; };

  // analyze: dots settle onto a measured stiffness curve
  SCENES.analyze = { view: [0, 0, 400, 220], L: 4, still: 3.5, build(svg, o) {
    const g = el('g', {}, svg), P = o.curve || VENTUS, X = i => lerp(40, 380, (i - 5) / 35), Y = e => lerp(190, 24, (e - 6000) / 28000);
    el('path', { d: 'M40,24 L40,192 L380,192', class: 'ln thin' }, g); txt(g, 40, 208, 'TIP'); txt(g, 380, 208, 'BUTT', 'lbl', 'end'); txt(g, 46, 20, 'EI');
    const c = el('path', { d: curvePath(P, X, Y), class: 'ln ac bold' }, g);
    const dots = []; for (let k = 0; k < 24; k++) dots.push(el('circle', { r: 2.5, class: 'fa' }, g));
    return t => { draw(c, ss(cl((t - 0.4) / 2.2))); dots.forEach((d, k) => { const s = k / 23, inch = 5 + s * 35, ex = X(inch), ey = Y(interp(P, inch)), lp = ss(cl((t - s * 2.2) / 0.6)); d.setAttribute('cx', lerp(400 * hash(k * 3.3), ex, lp)); d.setAttribute('cy', lerp(220 * hash(k * 7.9), ey, lp)); d.setAttribute('opacity', lp >= 1 ? 0 : 0.9); }); };
  } };

  // bend: this shaft (blue, solid) against the golfer's current shaft (neon yellow, dashed), with a key
  SCENES.bend = { view: [0, 0, 400, 220], L: 3, still: 2.8, build(svg, o) {
    const g = el('g', {}, svg), P = o.curve || VENTUS, B = o.base === null ? null : (o.base || DENALI), X = i => lerp(40, 380, (i - 5) / 35), Y = e => lerp(190, 30, (e - 6000) / 30000);
    el('path', { d: 'M40,24 L40,192 L380,192', class: 'ln thin' }, g); if (!o.mini) { txt(g, 40, 208, 'TIP'); txt(g, 380, 208, 'BUTT', 'lbl', 'end'); }
    if (B) el('path', { d: curvePath(B, X, Y), class: 'ln cu dash bold' }, g);
    const c = el('path', { d: curvePath(P, X, Y), class: 'ln ac bold' }, g);
    if (!o.mini) { const k = el('g', {}, g); el('path', { d: 'M56,40 L80,40', class: 'ln ac bold' }, k); txt(k, 86, 44, (o.label || 'This shaft').toUpperCase(), 'lbl a'); if (B) { el('path', { d: 'M56,58 L80,58', class: 'ln cu dash bold' }, k); txt(k, 86, 62, (o.baseLabel || 'Your current shaft').toUpperCase(), 'lbl cu'); } }
    return t => draw(c, ss(cl(t / 1.4)));
  } };

  // benddiff: where this shaft is stiffer or softer than the group (for fit cards)
  SCENES.benddiff = { view: [0, 0, 400, 140], L: 3, still: 2.6, build(svg, o) {
    const g = el('g', {}, svg), P = o.curve || VENTUS, G = o.group || [P], rng = o.range || 0.12, mid = 72, amp = 56 / rng;
    const avg = i => G.reduce((s, c) => s + interp(c, i), 0) / G.length, dev = i => (interp(P, i) - avg(i)) / avg(i), X = i => lerp(20, 380, (i - 5) / 35);
    el('path', { d: `M20,${mid} L380,${mid}`, class: 'ln thin dash' }, g);
    let d = ''; for (let i = 0; i <= 70; i++) { const inch = 5 + i / 70 * 35; d += (i ? 'L' : 'M') + X(inch).toFixed(1) + ',' + (mid - dev(inch) * amp).toFixed(1); }
    const area = el('path', { d: d + `L380,${mid} L20,${mid} Z`, class: 'soft' }, g), c = el('path', { d, class: 'ln ac bold' }, g);
    if (!o.mini) { txt(g, 20, 12, 'STIFFER'); txt(g, 20, 136, 'SOFTER'); txt(g, 380, 12, 'TIP → BUTT', 'lbl', 'end'); }
    return t => { const f = ss(cl(t / 1.4)); draw(c, f); area.setAttribute('opacity', f); };
  } };

  // torque: reveal all measured series together without changing their dash patterns
  SCENES.torque = { view: [0, 0, 100, 100], L: 1, still: 1, build(svg, o) {
    svg.setAttribute('preserveAspectRatio', 'none');
    svg.setAttribute('overflow', 'visible');
    const defs = el('defs', {}, svg), clip = el('clipPath', { id: o.clipId }, defs);
    const reveal = el('rect', { x: -2, y: -2, width: 0, height: 104 }, clip);
    const traces = el('g', { 'clip-path': `url(#${o.clipId})` }, svg);
    for (const { id, points, color, width, dash } of o.traces) {
      el('polyline', { 'data-series': id, points, fill: 'none', stroke: color, 'stroke-width': width,
        ...(dash ? { 'stroke-dasharray': dash } : {}), 'stroke-linecap': 'round',
        'stroke-linejoin': 'round', 'vector-effect': 'non-scaling-stroke' }, traces);
    }
    return t => reveal.setAttribute('width', 104 * ss(cl(t)));
  } };

  // ---------- mount ----------
  function mount(container, name, opts = {}) {
    const scene = SCENES[name]; if (!scene) throw new Error('No line scene ' + name);
    const reduce = typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;
    const Lof = () => typeof scene.L === 'function' ? scene.L(opts) : scene.L, Sof = () => typeof scene.still === 'function' ? scene.still(opts) : scene.still;
    let svg, update, raf = 0, visible = true, start = performance.now(), playing = opts.play !== false;
    function build() {
      container.innerHTML = '';
      const [x, y, w, h] = scene.view;
      svg = el('svg', { viewBox: `${x} ${y} ${w} ${h}`, preserveAspectRatio: 'xMidYMid meet', width: '100%', height: '100%', 'aria-hidden': 'true', focusable: 'false' });
      el('style', {}, svg).textContent = STYLE; container.appendChild(svg); update = scene.build(svg, opts);
    }
    function loop(now) {
      if (visible && playing) { const t = (now - start) / 1000;
        if (opts.once && t >= Lof()) { update(opts.hold != null ? opts.hold : Sof()); raf = 0; return; }   // play once, then hold the still frame (or opts.hold)
        update(t % Lof()); }
      raf = requestAnimationFrame(loop); }
    build();
    const io = typeof IntersectionObserver === 'function' ? new IntersectionObserver(es => { visible = es[0].isIntersecting; }) : null; if (io) io.observe(container);
    if (reduce || !playing) update(Sof()); else raf = requestAnimationFrame(loop);
    return {
      set(o) { Object.assign(opts, o); build(); start = performance.now(); if (reduce || !playing) update(Sof()); },
      play(on = true) { playing = on && !reduce; start = performance.now(); if (!playing) update(Sof()); else if (!raf) raf = requestAnimationFrame(loop); },
      at(t) { cancelAnimationFrame(raf); raf = 0; update(t); },
      zoneAt(clientX, clientY) { if (!scene.zoneAt || !svg) return null; const pt = svg.createSVGPoint(); pt.x = clientX; pt.y = clientY; const m = svg.getScreenCTM(); if (!m) return null; const p = pt.matrixTransform(m.inverse()); return scene.zoneAt(p.x, p.y); },
      destroy() { cancelAnimationFrame(raf); if (io) io.disconnect(); container.innerHTML = ''; }
    };
  }

  root.ShaftlandLines = { mount, scenes: Object.keys(SCENES), data: { VENTUS, DENALI } };
})(typeof window !== 'undefined' ? window : this);
