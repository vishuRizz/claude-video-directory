// GoOrderly "The 25% problem": 9:16 kinetic-type reel, 16.6 s @ 30 fps. renderAt(t) is a pure function of t.
const B = window.BRAND, X = B.text, ORANGE = B.colors.accent, INK = B.colors.ink, BLUE = B.colors.secondary;
const BEAT = 0.5525, B0 = 8.06, bt = k => B0 + BEAT * k;    // kick grid of the track (drop = beat 0)
const fx = document.getElementById('fx'), bgEl = document.getElementById('bg'), panel = document.getElementById('panel'), flash = document.getElementById('flash');
const pieces = {};
function P(id, html = null){
  if (!pieces[id]) { const d = document.createElement('div'); d.className = 'pc k'; fx.appendChild(d); pieces[id] = d; }
  const d = pieces[id]; d.style.display = 'block';
  if (html !== null && d._h !== html) { d.innerHTML = html; d._h = html; }
  return d;
}
function hideAll(){ for (const k in pieces) pieces[k].style.display = 'none'; }
// x,y are stage coords (fx is offset by -60 so we add 60)
function put(el, x, y, o = {}){
  const { s = 1, op = 1, blur = 0, rot = 0, ax = -50, ay = -50 } = o;
  el.style.transform = `translate(${x + 60}px,${y + 60}px) translate(${ax}%,${ay}%) rotate(${rot}deg) scale(${s})`;
  el.style.opacity = op; el.style.filter = blur > 0.05 ? `blur(${blur}px)` : 'none';
}
const mc = {};
function W(text, font){ const k = font + '|' + text; if (mc[k]) return mc[k];
  const s = document.createElement('span'); s.style.cssText = `position:absolute;visibility:hidden;white-space:pre;font:${font};letter-spacing:-.03em`; s.textContent = text;
  document.body.appendChild(s); const w = s.getBoundingClientRect().width; s.remove(); return (mc[k] = w); }
const fit = (text, weight, maxW, maxSize) => Math.min(maxSize, maxW / W(text, `${weight} 100px "Inter Display"`) * 100);
const easeOutExpo = x => x >= 1 ? 1 : 1 - Math.pow(2, -10 * clamp01(x));
function letters(text, t, t0, T, mode = 'in'){
  const n = text.length, dur = mode === 'out' ? 0.14 : 0.34, step = n > 1 ? T / n : 0;
  return [...text].map((ch, i) => {
    const p = easeOutExpo(seg(t, t0 + i * step, t0 + i * step + dur)), o = mode === 'out' ? 1 - p : p;
    const y = mode === 'out' ? -p * 0.3 : (1 - p) * 0.3;
    return `<span style="display:inline-block;white-space:pre;opacity:${o.toFixed(3)};transform:translateY(${y.toFixed(3)}em);filter:blur(${((1 - o) * 7).toFixed(2)}px)">${ch}</span>`;
  }).join('');
}
function txt(id, html, size, color, weight = 700, ls){
  const e = P(id, html); e.style.fontSize = size + 'px'; e.style.color = color; e.style.fontWeight = weight; if (ls) e.style.letterSpacing = ls; return e;
}
const fmtIN = n => { const s = Math.round(n).toString(); return s.length <= 3 ? s : s.slice(0, -3).replace(/\B(?=(\d{2})+(?!\d))/g, ',') + ',' + s.slice(-3); };
// slam: scale-down impact with decaying shake
function slam(t, t0, o = {}){
  const dt = t - t0; if (dt < 0) return null;
  const { from = 1.45, dur = 0.45, amp = 10 } = o, p = easeOutExpo(dt / dur), k = Math.exp(-dt * 10);
  return { s: 1 + (from - 1) * (1 - p), dx: amp * k * Math.sin(dt * 80), dy: amp * k * Math.cos(dt * 95), op: Math.min(1, dt / 0.04) };
}
const HITS = [ // t, shake amplitude, flash colour, flash alpha
  [1.98, 14, ORANGE, .28], [3.09, 16, '#fff', .35], [4.74, 6, null, 0], [5.29, 6, null, 0], [5.84, 6, null, 0], [6.40, 10, ORANGE, .3],
  [8.06, 26, '#fff', .55], [8.61, 26, '#fff', .45], [9.17, 26, '#fff', .45], [9.72, 26, '#fff', .45], [10.28, 22, '#fff', .35], [10.83, 22, ORANGE, .35],
  [11.37, 20, '#fff', .4], [11.65, 14, null, 0], [11.93, 18, '#fff', .35], [13.03, 24, '#fff', .6], [13.59, 14, ORANGE, .3], [14.14, 10, null, 0]];
// scene backgrounds: [start, colour, wipe ('up'|'down'|null)]
const RGB = ORANGE.slice(1).match(/../g).map(h => parseInt(h, 16)).join(','), DARK = `radial-gradient(circle at 50% 108%, rgba(${RGB},.28), rgba(${RGB},0) 58%), ${INK}`;
const SCENES = [[0, DARK], [3.09, ORANGE, 'up'], [4.74, '#fff', 'down'], [7.467, '#000'], [bt(0), ORANGE], [bt(1), DARK], [bt(2), '#fff'], [bt(3), BLUE], [bt(4), DARK], [bt(6), ORANGE], [bt(8), DARK], [bt(10), '#fff']];
const ICON = {
  kiosk: `<svg viewBox="0 0 100 100" width="62%" height="62%"><rect x="26" y="10" width="48" height="60" rx="8" fill="none" stroke="currentColor" stroke-width="7"/><rect x="34" y="20" width="32" height="26" rx="3" fill="currentColor"/><rect x="38" y="54" width="24" height="6" rx="3" fill="currentColor"/><path d="M50 70v14M32 90h36" stroke="currentColor" stroke-width="7" stroke-linecap="round"/></svg>`,
  web: `<svg viewBox="0 0 100 100" width="62%" height="62%"><rect x="10" y="20" width="80" height="60" rx="9" fill="none" stroke="currentColor" stroke-width="7"/><path d="M10 38h80" stroke="currentColor" stroke-width="7"/><circle cx="22" cy="29" r="3" fill="currentColor"/><circle cx="33" cy="29" r="3" fill="currentColor"/><rect x="22" y="48" width="26" height="20" rx="3" fill="currentColor"/><path d="M58 50h20M58 59h14M58 68h18" stroke="currentColor" stroke-width="5" stroke-linecap="round"/></svg>`,
  app: `<svg viewBox="0 0 100 100" width="62%" height="62%"><rect x="27" y="8" width="46" height="84" rx="11" fill="none" stroke="currentColor" stroke-width="7"/><rect x="40" y="15" width="20" height="5" rx="2.5" fill="currentColor"/><circle cx="50" cy="52" r="12" fill="currentColor"/><path d="M42 80h16" stroke="currentColor" stroke-width="5" stroke-linecap="round"/></svg>`,
  console: `<svg viewBox="0 0 100 100" width="62%" height="62%"><rect x="10" y="14" width="80" height="72" rx="9" fill="none" stroke="currentColor" stroke-width="7"/><path d="M28 70V52M46 70V36M64 70V46M80 70V28" stroke="currentColor" stroke-width="7" stroke-linecap="round"/></svg>`,
};
const tile = (kind, size, bg, fg) => `<div style="width:${size}px;height:${size}px;border-radius:${size * .2237}px;background:${bg};color:${fg};display:flex;align-items:center;justify-content:center;box-shadow:0 ${size*.05}px ${size*.12}px rgba(0,0,0,.25)">${ICON[kind]}</div>`;
const CX = 540;

function renderAt(t){
  hideAll();
  // ----- background + wipes -----
  let i = 0; SCENES.forEach((s, k) => { if (t >= s[0]) i = k; });
  const cur = SCENES[i], prev = SCENES[Math.max(0, i - 1)];
  const wp = cur[2] ? seg(t, cur[0], cur[0] + 0.38, easeInOutCubic) : 1;
  bgEl.style.background = wp < 1 ? prev[1] : cur[1];
  if (wp < 1) {
    panel.style.display = 'block'; panel.style.background = cur[1];
    panel.style.clipPath = cur[2] === 'up' ? `inset(${(1 - wp) * 100}% 0 0 0)` : `inset(0 0 ${(1 - wp) * 100}% 0)`;
  } else panel.style.display = 'none';
  // ----- camera shake + flash from hits -----
  let sx = 0, sy = 0, fa = 0, fc = '#fff';
  HITS.forEach(([ht, amp, col, a]) => { const dt = t - ht; if (dt >= 0 && dt < 0.6) { const k = Math.exp(-dt * 11); sx += amp * k * Math.sin(dt * 90); sy += amp * k * Math.cos(dt * 77); if (col && a * Math.exp(-dt * 16) > fa) { fa = a * Math.exp(-dt * 16); fc = col; } } });
  fx.style.transform = `translate(${sx}px,${sy}px)`;
  flash.style.background = fc; flash.style.opacity = fa;

  // ===== S1 (0 – 3.09): the number =====
  if (t < 3.09) {
    const up = t < 1.98 ? easeOutExpo(seg(t, 0.33, 1.5)) : 1;
    const v = t < 1.98 ? 100000 * up : lerp(100000, 75000, easeInOutCubic(seg(t, 1.98, 2.62)));
    txt('lab', letters(X.kicker, t, 0.15, 0.7), 36, '#8e8e93', 600, '.2em'); put(pieces.lab, CX, 600);
    const h = slam(t, 1.98, { from: 1.0 });
    txt('num', `\u20B9${fmtIN(v)}`, 190, '#fff', 700); put(pieces.num, CX, 800, { s: 1 + 0.04 * Math.exp(-(t - 1.98) * 6) * (t > 1.98 ? 1 : 0), blur: t < 1.5 ? 5 * (1 - up) : 0 });
    txt('sub', letters(X.kickerSub, t, 1.1, 0.5), 52, '#8e8e93', 500); put(pieces.sub, CX, 940, { op: t < 3.0 ? 1 : 1 });
    const s = slam(t, 1.98, { from: 1.7, amp: 0 });
    if (s) { txt('pct', X.cut, 320, ORANGE, 800); put(pieces.pct, CX + s.dx, 1230 + s.dy, { s: s.s, op: s.op }); }
    if (t >= 2.45) { txt('cap', letters(X.cutCaption, t, 2.45, 0.5), 54, '#fff', 500); put(pieces.cap, CX, 1480); }
  }
  // ===== S2 (3.09 – 4.74): the cost =====
  if (t >= 3.09 && t < 4.74) {
    const s = slam(t, 3.35, { from: 1.55, amp: 0 });
    if (s) { txt('gone', X.lost, 250, '#fff', 800); put(pieces.gone, CX + s.dx, 800 + s.dy, { s: s.s, op: s.op }); }
    txt('h1', letters(X.handed1, t, 3.64, 0.35), 120, INK, 700); put(pieces.h1, CX, 1010);
    txt('h2', letters(X.handed2, t, 4.18, 0.4), 120, INK, 700); put(pieces.h2, CX, 1150);
  }
  // ===== S3 (4.74 – 7.47): the question =====
  if (t >= 4.74 && t < 7.467) {
    const pulse = 1 + 0.025 * Math.exp(-Math.max(0, t - 6.95) * 8) * (t >= 6.95 ? 1 : 0);
    const L = [[X.question[0], 4.74, 720], [X.question[1], 5.29, 905], [X.question[2], 5.84, 1090]];
    L.forEach(([line, t0, y], k) => {
      const f = fit(line, 700, 900, 150), last = k === 2;
      const w = W(line, `700 ${f}px "Inter Display"`), x0 = 90;
      if (last) {
        const sw = easeInOutCubic(seg(t, 6.4, 6.75));
        const box = P('hb'); box.style.cssText += `;background:${ORANGE};border-radius:${f * .16}px;`; box.style.width = (w + f * .5) + 'px'; box.style.height = (f * 1.12) + 'px';
        put(box, x0 - f * .25, y, { ax: 0, s: 1, op: t >= 6.4 ? 1 : 0 }); box.style.transformOrigin = '0 50%'; box.style.transform += ` scaleX(${sw})`;
        txt('l' + k, letters(line, t, t0, 0.3), f, INK, 700); put(pieces['l' + k], x0, y, { ax: 0, s: pulse });
        const wt = txt('lw' + k, line, f, '#fff', 700); put(wt, x0, y, { ax: 0, s: pulse, op: t >= 6.4 ? 1 : 0 }); wt.style.clipPath = `inset(0 ${(1 - sw) * 100}% 0 -${f * .3}px)`;
      } else { txt('l' + k, letters(line, t, t0, 0.3), f, INK, 700); put(pieces['l' + k], x0, y, { ax: 0, s: pulse }); }
    });
  }
  // ===== S4 (8.06 – 10.28): four slams =====
  const SL = [[X.slides[0].word, X.slides[0].icon, X.slides[0].caption, ORANGE, '#fff', '#fff', ORANGE], [X.slides[1].word, X.slides[1].icon, X.slides[1].caption, '#0b0b0b', '#fff', ORANGE, '#fff'], [X.slides[2].word, X.slides[2].icon, X.slides[2].caption, '#fff', INK, INK, '#fff'], [X.slides[3].word, X.slides[3].icon, X.slides[3].caption, BLUE, '#fff', '#fff', BLUE]];
  SL.forEach(([word, ic, cap, bgc, fg, tbg, tfg], k) => {
    const t0 = bt(k), t1 = k < 3 ? bt(k + 1) : bt(4);
    if (t < t0 || t >= t1) return;
    const s = slam(t, t0, { from: 1.5, amp: 0 }), f = fit(word, 800, 900, 250);
    const tl = P('tile' + k, tile(ic, 280, tbg, tfg)); put(tl, CX, 700, { s: 0.2 + 0.8 * spring(t - t0, 1.3), op: Math.min(1, (t - t0) / 0.05) });
    txt('w' + k, word, f, fg, 800); put(pieces['w' + k], CX + s.dx, 1010 + s.dy, { s: s.s, op: s.op });
    txt('c' + k, letters(cap, t, t0 + 0.12, 0.3), 52, fg, 500); put(pieces['c' + k], CX, 1250, { op: 0.9 });
  });
  // ===== S5 (10.28 – 12.48): one system, you own it =====
  if (t >= bt(4) && t < bt(6)) {
    const a = slam(t, bt(4), { from: 1.5 }), b = slam(t, bt(5), { from: 1.5 });
    if (a) { txt('one', X.one, 400, '#fff', 800); put(pieces.one, CX + a.dx, 780 + a.dy, { s: a.s, op: a.op }); }
    if (b) { const f = fit(X.system, 800, 940, 300); txt('sys', X.system, f, ORANGE, 800); put(pieces.sys, CX + b.dx, 1090 + b.dy, { s: b.s, op: b.op }); }
    if (t >= bt(5) + 0.15) { txt('five', letters(X.listLine, t, bt(5) + 0.15, 0.45), 44, '#8e8e93', 500, '.04em'); put(pieces.five, CX, 1330); }
  }
  if (t >= bt(6) && t < bt(8)) {
    [[X.own[0], bt(6), 640, '#fff'], [X.own[1], 11.65, 960, INK], [X.own[2], 11.93, 1280, '#fff']].forEach(([w, t0, y, col], k) => {
      const s = slam(t, t0, { from: 1.55 }); if (!s) return;
      txt('o' + k, w, 360, col, 800); put(pieces['o' + k], CX + s.dx, y + s.dy, { s: s.s, op: s.op });
    });
  }
  // ===== S6 (12.48 – 14.14): zero =====
  if (t >= bt(8) && t < bt(10)) {
    const cd = easeInOutCubic(seg(t, bt(8), 13.0)), val = Math.round(X.startValue * (1 - cd)), locked = t >= bt(9);
    const s = locked ? slam(t, bt(9), { from: 1.25 }) : { s: 1, dx: 0, dy: 0, op: 1 };
    txt('big', `${val}${X.unit}`, 620, locked ? '#fff' : ORANGE, 800); put(pieces.big, CX + s.dx, 870 + s.dy, { s: s.s, blur: locked ? 0 : 4 * cd });
    txt('com', letters(X.zeroCaption, t, bt(8) + 0.2, 0.6), 50, '#8e8e93', 500); put(pieces.com, CX, 1260);
    if (t >= bt(10) - 0.55) { const k = slam(t, bt(10) - 0.55, { from: 1.3 }); txt('keep', X.keep, 92, ORANGE, 700); put(pieces.keep, CX, 1420 + k.dy, { s: k.s, op: k.op }); }
  }
  // ===== S7 (14.14 – end): end card =====
  if (t >= bt(10)) {
    const dt = t - bt(10);
    const lg = P('logo', `<img src="assets/logo.png" style="width:220px;height:220px;display:block">`); put(lg, CX, 700, { s: 0.3 + 0.7 * spring(dt, 1.2), rot: -25 * (1 - easeOutExpo(dt / 0.5)), op: Math.min(1, dt / 0.05) });
    txt('brand', letters(X.brand, t, bt(10) + 0.2, 0.4), 170, INK, 800); put(pieces.brand, CX, 960);
    if (t >= bt(11)) { const p = spring(t - bt(11), 1.1); const pill = P('pill', `<div style="width:800px;height:150px;border-radius:75px;background:${ORANGE};color:#fff;font:700 62px/150px 'Inter Display',Inter;letter-spacing:-.02em;text-align:center">${X.cta}</div>`); put(pill, CX, 1230 + 90 * (1 - p), { s: 0.9 + 0.1 * p, op: Math.min(1, (t - bt(11)) / 0.12) }); }
    if (t >= bt(12)) {
      txt('dom', letters(X.domain, t, bt(12), 0.4), 76, INK, 600); put(pieces.dom, CX, 1470);
      const u = P('ul', `<div style="width:420px;height:5px;background:${ORANGE};border-radius:3px"></div>`); put(u, CX, 1522, { op: 1 }); u.firstChild.style.transformOrigin = '0 50%'; u.firstChild.style.transform = `scaleX(${easeOutExpo(seg(t, bt(12) + 0.25, bt(12) + 0.7))})`;
    }
  }
}
window.renderAt = renderAt;
