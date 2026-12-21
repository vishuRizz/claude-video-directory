// Goorderly launch film: one continuous take, 1440x1440. Every frame is a pure function of t.
// Song: After Hours from 124.273 s. Drop 8.05, silent break 25.72-27.28, beat returns 27.29.
const C = 720, OR = '#FF4401', INK = '#0b0b0c', CANVAS = '#f5f2ec';
const B = k => 8.05 + 0.5525 * k;
const RET = 27.29, END = 30;
const expo = x => x >= 1 ? 1 : 1 - Math.pow(2, -10 * clamp01(x));
const io = easeInOutCubic, oc = easeOutCubic;
// closed-form spring step response 0 -> 1
const sp = (dt, w = 16, z = .55) => { if (dt <= 0) return 0; const wd = w * Math.sqrt(1 - z * z);
  return 1 - Math.exp(-z * w * dt) * (Math.cos(wd * dt) + z * w / wd * Math.sin(wd * dt)); };
const L = (a, b, k) => a + (b - a) * k;

const world = document.getElementById('world'), stage = document.getElementById('stage');
const pcs = {}; let used = new Set(), T = 0;
function E(id, cls = 'a', parent = world) { let e = pcs[id]; if (!e) { e = document.createElement('div'); e.className = cls; parent.appendChild(e); pcs[id] = e; } used.add(e); e.style.display = 'block'; return e; }
function html(e, h) { if (e._h !== h) { e.innerHTML = h; e._h = h; } return e; }
// box: centre x,y, size w,h
function box(e, x, y, w, h, o = {}) {
  const s = e.style; s.left = (x - w / 2) + 'px'; s.top = (y - h / 2) + 'px'; s.width = w + 'px'; s.height = h + 'px';
  s.transform = `rotate(${o.rot || 0}deg) scale(${o.sx ?? o.s ?? 1},${o.sy ?? o.s ?? 1})`; s.transformOrigin = o.origin || '50% 50%';
  if (o.r != null) s.borderRadius = typeof o.r === 'number' ? o.r + 'px' : o.r;
  if (o.bg != null) s.background = o.bg; s.opacity = o.op ?? 1; if (o.z != null) s.zIndex = o.z; return e;
}
function at(e, x, y, o = {}) { const s = e.style; s.left = x + 'px'; s.top = y + 'px'; s.width = ''; s.height = '';
  s.transform = `translate(-50%,-50%) rotate(${o.rot || 0}deg) scale(${o.sx ?? o.s ?? 1},${o.sy ?? o.s ?? 1})`; s.opacity = o.op ?? 1; if (o.z != null) s.zIndex = o.z; return e; }
// masked text line: rises out of a mask line, leaves upward
function mask(id, text, x, y, css, a, b, o = {}) {
  if (T < a || (b != null && T > b + .3)) return;
  const e = E(id); if (!e._m) { e.innerHTML = '<div style="overflow:hidden;padding:.08em .05em .16em"><div></div></div>'; e._m = 1; }
  const inner = e.firstChild.firstChild; if (inner._h !== text + css) { inner.style.cssText = css + ';display:inline-block;white-space:nowrap'; inner.innerHTML = text; inner._h = text + css; }
  const ki = expo((T - a) / (o.dur || .5)), ko = b != null ? io((T - b) / .28) : 0;
  inner.style.transform = `translateY(${(1 - ki) * 115 - ko * 115}%)`;
  return at(e, x, y, { s: o.s ?? 1, z: o.z });
}

// ---------- dishes ----------
const DISH = {
  burger: ['hamburger', 'Smash Burger', 189, '#ffe2d2'], pizza: ['pizza', 'Farmhouse Pizza', 349, '#fde7c4'],
  curry: ['curry_rice', 'Chicken Biryani', 289, '#fff0c9'], bowl: ['steaming_bowl', 'Hakka Noodles', 219, '#e4efdc'],
  taco: ['taco', 'Paneer Taco', 159, '#ffe6dc'], fries: ['french_fries', 'Peri Peri Fries', 129, '#fff3cf'],
  sushi: ['sushi', 'Veg Sushi', 299, '#e3ecf8'], donut: ['doughnut', 'Glazed Donuts', 149, '#f8e3ee'], tea: ['bubble_tea', 'Bubble Tea', 179, '#ece5fb'] };
// 3x3 slot (col,row) -> dish ; bento rect (c,r,w,h) in a 4x4 unit grid
const SLOTS = [['burger', 1, 1, [2, 0, 1, 1]], ['pizza', 1, 0, [3, 0, 1, 1]], ['curry', 0, 1, [0, 0, 2, 2]], ['bowl', 2, 1, [2, 1, 2, 1]], ['taco', 1, 2, [0, 2, 1, 1]],
  ['fries', 0, 0, [1, 2, 1, 1]], ['sushi', 2, 0, [2, 2, 1, 1]], ['donut', 0, 2, [0, 3, 3, 1]], ['tea', 2, 2, [3, 2, 1, 2]]];
const U = 262, G = 24, BX = 160;
const bento = ([c, r, w, h]) => ({ x: BX + c * (U + G) + (w * U + (w - 1) * G) / 2, y: BX + r * (U + G) + (h * U + (h - 1) * G) / 2, w: w * U + (w - 1) * G, h: h * U + (h - 1) * G });
const CUR = bento([0, 0, 2, 2]);   // the tile we zoom into
const ZF = 1440 / CUR.w;            // zoom factor that makes it fill the frame
const img = n => `assets/food/${DISH[n][0]}_3d.png`;
const rupee = n => '₹' + n;

// ---------- preload ----------
for (const k in DISH) { const i = new Image(); i.src = img(k); document.body.appendChild(Object.assign(i, { style: 'position:absolute;left:-9999px' })); }
['assets/food/motor_scooter_3d.png', 'assets/logo.png'].forEach(s => { const i = new Image(); i.src = s; i.style.cssText = 'position:absolute;left:-9999px'; document.body.appendChild(i); });

// ---------- camera ----------
function camera(t) {
  let x = C, y = C, z = 1;
  if (t >= B(-1) && t < B(0)) { const k = io((t - B(-1)) / (B(0) - B(-1))); z = Math.exp(L(0, Math.log(ZF), k)); x = L(C, CUR.x, k); y = L(C, CUR.y, k); }
  // console close-up
  const zin = io((t - 16.55) / .5), zout = io((t - 19.75) / .45);
  const kz = zin * (1 - zout); if (kz > 0) { z = L(1, 1.28, kz); x = L(C, 985, kz); y = L(C, 760, kz); }
  return { x, y, z };
}

// ---------- cursor ----------
const CURSOR = [ // t, x, y   (world coords)
  [2.3, 1500, 1500], [3.0, 735, 735], [3.7, 740, 760], [6.6, 760, 820], [7.35, 440, 460], [7.9, 434, 440],
  [9.6, 1300, 1400], [10.15, 539, 1160], [10.45, 545, 1168], [10.75, 669, 1160], [11.2, 540, 1160], [11.45, 540, 1160], [12.4, 972, 1160], [12.9, 1010, 1120],
  [13.45, 720, 855], [13.9, 760, 930],
  [16.9, 1240, 1300], [17.35, 713, 712], [17.95, 713, 712], [18.5, 991, 712], [19.2, 1000, 740], [19.6, 991, 760], [20.0, 1040, 800]];
const CLICKS = [3.08, 7.5, 10.26, 10.81, 11.37, 13.58, 19.65];
function cursorAt(t) {
  if (t < CURSOR[0][0] || t > 20.1 || (t > 8.0 && t < 9.6) || (t > 14.0 && t < 16.9)) return null;
  let i = 0; while (i < CURSOR.length - 1 && CURSOR[i + 1][0] <= t) i++;
  const a = CURSOR[i], b = CURSOR[Math.min(i + 1, CURSOR.length - 1)];
  const k = b[0] === a[0] ? 1 : io((t - a[0]) / (b[0] - a[0]));
  return [L(a[1], b[1], k), L(a[2], b[2], k)];
}
const DRAG = [11.37, 12.47], PRESS = [17.44, 18.55];   // held intervals

// ---------- wordmark ----------
const WORD = 'goorderly', FS = 230;
let WM = null;
function measureWord() {
  const m = document.createElement('div'); m.className = 'D'; m.style.cssText = `position:absolute;left:0;top:0;font:800 ${FS}px "Inter Display";letter-spacing:-.045em;white-space:nowrap;visibility:hidden`;
  m.innerHTML = [...WORD].map(c => `<span>${c}</span>`).join('') + '<span style="display:inline-block;width:0;height:0;vertical-align:baseline" id="bl"></span>';
  world.appendChild(m);
  const sp_ = [...m.querySelectorAll('span')].slice(0, WORD.length).map(s => ({ l: s.offsetLeft, w: s.offsetWidth }));
  const base = m.querySelector('#bl').offsetTop, H = m.offsetHeight; m.remove();
  const d = 50, gap = 10, last = sp_[sp_.length - 1], dl = last.l + last.w + gap, Wt = dl + d;
  WM = { sp: sp_, base, H, d, dl, Wt };
}
// s: 0 = word open, 1 = fully squeezed into the dot
function drawWord(s, op = 1) {
  if (!WM) measureWord();
  const { sp: S, base, d, dl, Wt } = WM, f = 1 - s;
  const x0 = C - Wt / 2, dotX0 = x0 + dl + d / 2;
  const shift = L(0, C - dotX0, s);             // word glides so the dot ends at the centre
  const by = 790;                                // baseline y
  S.forEach((p, i) => {
    const e = E('w' + i, 'a D'); html(e, WORD[i]);
    e.style.font = `800 ${FS}px "Inter Display"`; e.style.letterSpacing = '-.045em'; e.style.color = INK; e.style.lineHeight = 'normal';
    const l = dl - (dl - p.l) * f;
    e.style.left = (x0 + shift + l) + 'px'; e.style.top = (by - base) + 'px'; e.style.width = ''; e.style.height = '';
    e.style.transformOrigin = '0 50%'; e.style.transform = `scaleX(${Math.max(.0001, f)})`; e.style.opacity = f < .03 ? 0 : op;
  });
  return { x: dotX0 + shift, y: by - d / 2 - 2 };
}

// ---------- iris ----------
function irisSVG(R, a) {  // aperture "radius" a in [0,R]
  const th = (1 - a / R) * 0.75; let p = '';
  for (let i = 0; i < 6; i++) {
    const ang = i * Math.PI / 3 + th, nx = Math.cos(ang), ny = Math.sin(ang), tx = -ny, ty = nx, Lg = R * 3;
    const pts = [[a * nx + Lg * tx, a * ny + Lg * ty], [a * nx - Lg * tx * .25, a * ny - Lg * ty * .25], [(a + Lg) * nx - Lg * tx * .25, (a + Lg) * ny - Lg * ty * .25], [(a + Lg) * nx + Lg * tx, (a + Lg) * ny + Lg * ty]];
    p += `<polygon points="${pts.map(q => (q[0] + R).toFixed(1) + ',' + (q[1] + R).toFixed(1)).join(' ')}" fill="${i % 2 ? '#1c1c1e' : '#222224'}" stroke="#3a3a3d" stroke-width="3"/>`;
  }
  return `<svg width="${2 * R}" height="${2 * R}" style="display:block">${p}</svg>`;
}

// ---------- dish tile ----------
function tile(id, n, x, y, w, h, o = {}) {
  const e = E(id, 'a'); const im = o.img ?? Math.min(w, h) * .62;
  const lab = o.lab ?? 0;
  const key = [n, w | 0, h | 0, im | 0, lab.toFixed(2), o.r].join('|');
  if (e._k !== key) {
    e._k = key;
    e.innerHTML = `<img src="${img(n)}" style="position:absolute;left:50%;top:${lab > 0 ? 46 : 50}%;width:${im}px;height:${im}px;transform:translate(-50%,-50%);filter:drop-shadow(0 ${im * .06}px ${im * .08}px rgba(80,40,10,.22))">` +
      (lab > 0 ? `<div style="position:absolute;left:24px;bottom:${20 - (1 - lab) * 30}px;opacity:${lab};font:600 22px/1.25 Inter;color:${INK}">${DISH[n][1]}<br><span style="color:rgba(0,0,0,.5)">${rupee(DISH[n][2])}</span></div>` : '');
  }
  e.style.overflow = 'hidden';
  return box(e, x, y, w, h, { r: o.r ?? 40, bg: DISH[n][3], sx: o.sx, sy: o.sy, origin: o.origin, op: o.op, z: o.z, s: o.s });
}

// ============================================================
function renderAt(t) {
  T = t; used = new Set();
  const cam = camera(t);
  world.style.transform = `translate(${C}px,${C}px) scale(${cam.z}) translate(${-cam.x}px,${-cam.y}px)`;
  stage.style.background = CANVAS;

  // ===== OPEN: wordmark -> dot -> pill -> iris -> tile -> grid -> bento -> zoom (0 .. 8.05)
  const ret = t >= 27.05;   // the ending mirrors the opening
  if (t < B(-8) || ret) {
    let s, pillK, labA, labB;
    if (!ret) { s = io((t - B(-13)) / .5); pillK = sp(t - B(-12), 13, .62); labA = B(-11); labB = null; }
    else { s = 1 - sp(t - RET, 11, .5); pillK = 1 - io((t - 27.08) / .2); labA = 99; labB = null; }
    const dot = drawWord(Math.min(1, Math.max(0, s)));
    if (s >= .999) S_hideWord();
    // the dot / pill
    let pw = L(WM.d, 700, pillK), ph = L(WM.d, 190, pillK), px = L(dot.x, C, Math.min(1, pillK * 1.4)), py = L(dot.y, C, Math.min(1, pillK * 1.4));
    let col = mixC(OR, INK, clamp01(pillK * 3));
    // click: pill becomes the iris circle
    const toC = ret ? 0 : io((t - B(-9)) / .3);
    if (toC > 0) { pw = L(700, 520, toC); ph = L(190, 520, toC); }
    const pe = E('pill'); box(pe, px, py, pw, ph, { r: Math.min(pw, ph) / 2, bg: col, z: 5 });
    if (!ret && pillK > .5) mask('plab', 'Order direct.', C, C, 'font:700 76px "Inter Display";color:#fff;letter-spacing:-.02em', labA, B(-9) + .02, { z: 6 });
    if (ret && t >= 27.9) mask('cta', 'Book a free demo &nbsp;·&nbsp; goorderly.in', C, 935, 'font:500 40px Inter;color:#6d6a66', 27.9, null, { z: 6 });
  }
  // iris closes over the label, opens on the burger
  if (t >= B(-9) && t < B(-7) + .5) {
    const R = 260, close = io((t - (B(-9) + .1)) / .32), open = io((t - B(-8)) / .32);
    const a = t < B(-8) ? R * (1 - close) : R * open * 1.02;
    // circle -> rounded square, shrinking into the grid's centre cell
    const sq = sp(t - B(-7), 14, .7);
    const size = L(520, 300, sq), rad = L(260, 44, sq);
    if (t >= B(-8)) tile('t_burger', 'burger', C, C, size, size, { r: rad, img: L(330, 186, sq), z: 7 });
    if (a < R * 1.01) { const ir = E('iris'); html(ir, irisSVG(R, a)); box(ir, C, C, 2 * R, 2 * R, { r: R, z: 8 }); ir.style.overflow = 'hidden'; }
  }
  // grid unfolds like a paper map, reflows into a bento, zooms into the biryani
  if (t >= B(-7) + .5 && t < B(0)) {
    const ref = SLOTS.map((s, i) => sp(t - B(-4) - i * .03, 13, .68));
    SLOTS.forEach(([n, c, r, bo], i) => {
      const gx = C + (c - 1) * 324, gy = C + (r - 1) * 324, bb = bento(bo), k = ref[i];
      let x = L(gx, bb.x, k), y = L(gy, bb.y, k), w = L(300, bb.w, k), h = L(300, bb.h, k);
      // unfold: plus (edges) at B(-6), corners at B(-5), each from the neighbour it hinges on
      let sx = 1, sy = 1, origin = '50% 50%';
      const isPlus = (c === 1) !== (r === 1), isCorner = c !== 1 && r !== 1;
      if (isPlus) { const u = sp(t - B(-6) - i * .02, 15, .75); if (c === 1) { sy = u; origin = r === 0 ? '50% 100%' : '50% 0%'; } else { sx = u; origin = c === 0 ? '100% 50%' : '0% 50%'; } }
      if (isCorner) { const u = sp(t - B(-5) - i * .02, 15, .75); sy = u; origin = r === 0 ? '50% 100%' : '50% 0%'; }
      if ((isPlus && t < B(-6)) || (isCorner && t < B(-5))) return;
      let im = Math.min(w, h) * .62;
      if (n === 'curry' && t >= B(-1)) { const zk = (camera(t).z); im = L(340, 520, io((t - B(-1)) / (B(0) - B(-1)))) / zk; }
      const hover = n === 'curry' ? sp(t - 7.1, 12, .6) * (1 - sp(t - 7.5, 20, .8)) : 0;
      tile('t_' + n, n, x, y, w, h, { sx: sx * (1 + .03 * hover), sy: sy * (1 + .03 * hover), origin, r: L(44, 36, k), img: im, lab: clamp01((t - B(-4) - .25) / .3), z: n === 'curry' ? 3 : 2 });
    });
  }

  // ===== GLASS: the dish screen (8.05 .. 13.58)
  const hot = clamp01((t - 11.45) / .95) ;
  const spice = io(hot);
  if (t >= B(0) && t < 13.95) {
    const bg = mixC('#fff0c9', '#ffb99c', spice);
    const bgE = E('dishbg'); box(bgE, C, C, 1440, 1440, { bg, z: 1 });
    // hero dish: shrinks away as the orb takes over
    const gone = io((t - 12.6) / .4);
    if (gone < 1) { const h = E('hero'); html(h, `<img src="${img('curry')}" style="width:520px;height:520px;display:block;filter:drop-shadow(0 30px 40px rgba(110,40,10,${.18 + .1 * spice}))">`);
      at(h, C, 662 + 8 * Math.sin(t * 2), { s: 1 - gone, rot: spice * 4, z: 2 }); }
    // title: flies from the tile label to the top-left
    const tk = sp(t - 8.5, 12, .7);
    const ti = E('dtitle'); html(ti, `<div style="font:600 ${L(58, 64, tk)}px/1.25 ${tk > .5 ? "'Inter Display'" : 'Inter'};color:${INK};letter-spacing:${L(0, -.02, tk)}em">Chicken Biryani</div><div style="font:600 58px/1.25 Inter;color:rgba(0,0,0,.5);height:${L(72, 0, tk)}px;overflow:hidden;opacity:${1 - tk}">₹289</div><div style="font:500 30px Inter;color:rgba(0,0,0,.5);margin-top:8px;opacity:${tk}">Spice Route Kitchen &nbsp;·&nbsp; ${t > 12.0 ? 'Extra hot 🌶🌶🌶' : t > 11.6 ? 'Hot 🌶🌶' : 'Medium 🌶'}</div>`);
    ti.style.left = L(63, 110, tk) + 'px'; ti.style.top = L(1243, 120, tk) + 'px'; ti.style.transform = ''; ti.style.opacity = 1 - gone; ti.style.zIndex = 3;
    // glass word "order" pops letter by letter, then melts into a droplet
    const melt = io((t - B(2)) / .38);
    if (t >= B(1) && t < B(3) + .05) {
      'order'.split('').forEach((ch, i) => { const e = E('g' + i, 'a D gl'); html(e, ch); e.style.font = `800 200px "Inter Display"`; e.style.letterSpacing = '-.03em';
        const x0 = C + (i - 2) * 118, k = sp(t - B(1) - i * .06, 16, .5);
        at(e, L(x0, C, melt), 1150, { s: Math.max(0, k) * (1 - melt), z: 4 }); });
    }
    // droplet -> toolbar -> slider
    if (t >= B(2) + .1) {
      const st = sp(t - B(3), 14, .62);                 // droplet stretches into the bar
      const drop = Math.min(1, (t - B(2) - .1) / .3);
      let w = L(L(20, 150, oc(drop)), 900, st), h = L(L(20, 150, oc(drop)), 150, st);
      const gone2 = io((t - 12.55) / .35); const tb = E('tbar', 'a glass'); box(tb, C, 1160, w, h, { r: h / 2, z: 5, s: 1 - gone2 });
      // toolbar contents (before the slider)
      const toSl = io((t - 10.85) / .3);
      const cs = clamp01((t - B(3) - .1) / .3) * (1 - toSl);
      const qty = t >= 10.26 ? 2 : 1;
      if (cs > 0) {
        const c = E('tbc'); html(c, `<div style="display:flex;align-items:center;gap:28px;font:600 44px Inter;color:${INK}">
          <span style="width:84px;height:84px;border-radius:42px;background:rgba(255,255,255,.55);display:flex;align-items:center;justify-content:center">−</span>
          <span style="width:40px;text-align:center">${qty}</span>
          <span style="width:84px;height:84px;border-radius:42px;background:rgba(255,255,255,.55);display:flex;align-items:center;justify-content:center;transform:scale(${t > 10.26 && t < 10.4 ? .88 : 1})">+</span>
          <span style="width:84px;height:84px;border-radius:42px;background:rgba(255,255,255,.55);display:flex;align-items:center;justify-content:center;margin-left:18px;font-size:40px">🌶</span>
          <span style="margin-left:24px;height:104px;padding:0 44px;border-radius:52px;background:${INK};color:#fff;display:flex;align-items:center;font:600 40px Inter">Add &nbsp;·&nbsp; ${rupee(289 * qty)}</span></div>`);
        at(c, C, 1160, { s: .9 + .1 * cs, op: cs, z: 6 });
      }
      // slider: track draws across, knob is glass, turns into a lens while held
      if (t >= 10.85) {
        const draw = expo((t - 10.95) / .4), ret_ = io((t - 12.5) / .35);
        const tr = E('track'); box(tr, 360 + 720 * draw / 2 + 720 * ret_ / 2, 1160, Math.max(0, 720 * draw * (1 - ret_)), 10, { r: 5, bg: `linear-gradient(90deg,#ffd8a8,${OR})`, z: 6 });
        const lb = E('slab'); html(lb, `<div style="display:flex;justify-content:space-between;width:720px;font:600 26px Inter;color:rgba(0,0,0,.5)"><span>MILD</span><span>HOT</span></div>`); at(lb, C, 1104, { op: draw * (1 - ret_), z: 6 });
        const dragK = io(clamp01((t - 11.45) / .95));
        const held = t >= DRAG[0] && t < DRAG[1];
        const lift = sp(t - DRAG[1], 11, .62);                       // knob -> orb
        const kx = L(L(540, 972, dragK), C, lift), ky = L(1160, 700, lift);
        const ks = L(held ? 1.5 : 1, 1, 0) , kd = L(96 * (held ? 1.55 : 1), 560, lift);
        if (t >= 11.0) { const kn = E('knob', 'a glass'); box(kn, kx, ky, kd, kd, { r: kd / 2, s: Math.min(1, (t - 11.0) / .2), z: 9 });
          // orb content: the cart, opening as a circle inside it
          const oc_ = clamp01((t - 12.75) / .3);
          if (oc_ > 0) html(kn, `<div style="position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;transform:scale(${oc_});opacity:${oc_}">
            <img src="${img('curry')}" style="width:150px;height:150px"><div style="font:600 34px Inter;color:${INK}">2 × Chicken Biryani</div>
            <div style="font:700 64px 'Inter Display';color:${INK};letter-spacing:-.02em">₹578</div>
            <div style="margin-top:6px;padding:20px 46px;border-radius:40px;background:${INK};color:#fff;font:600 32px Inter;transform:scale(${t > 13.58 && t < 13.7 ? .9 : 1})">Pay with UPI</div></div>`);
          else html(kn, '');
        }
      }
    }
  }
  // ===== LOCK SCREEN: the orb expands into it (13.58 .. ) and pulls back into a phone (14.68)
  const pull = sp(t - B(12), 12, .75), toLeft = sp(t - B(14), 11, .8), shrink = io((t - 19.65) / .25);
  if (t >= 13.58 && t < 20.2) {
    const ex = io((t - 13.58) / .34);
    // screen rect: from the orb circle to full frame, then to a phone screen
    let sw, sh, sx, sy, sr;
    if (t < B(12)) { const d = L(70, 2150, ex); sw = d; sh = d; sx = C; sy = L(852, C, ex); sr = d / 2 * (1 - ex); }
    else { sw = L(1440, 560, pull); sh = L(1440, 1180, pull); sx = L(C, 330, toLeft); sy = C; sr = L(0, 74, pull); }
    const scl = (t < B(12) ? 1 : L(1, .45, pull)) * L(1, .78, toLeft) * (1 - shrink);
    const sx2 = L(sx, sx, 0);
    const ph = E('phone'); ph.style.overflow = 'hidden';
    box(ph, sx2, sy, sw, sh, { r: sr, bg: 'radial-gradient(120% 80% at 50% 105%, #ff6a2a 0%, #7a1f06 45%, #160806 100%)', z: 20, s: (t < B(12) ? 1 : L(1, .78, toLeft)) * (1 - shrink) });
    ph.style.border = (pull > .02 ? L(0, 16, pull) : 0) + 'px solid #0d0d0e'; ph.style.boxShadow = pull > .02 ? `0 40px 90px rgba(0,0,0,${.35 * pull})` : 'none';
    const cs = t < B(12) ? 1 : L(1, .45, pull);
    const inner = E('lockc', 'a', ph);
    const act = sp(t - B(11), 12, .7);   // home bar -> live activity
    const lk = clamp01((t - 13.75) / .3);
    html(inner, `<div style="position:absolute;left:0;top:0;width:1440px;height:1440px">
      <div style="position:absolute;left:0;right:0;top:${150}px;text-align:center;font:500 44px Inter;color:rgba(255,255,255,.85);opacity:${lk}">Sunday, 21 December</div>
      <div class="D gl" style="position:absolute;left:0;right:0;top:${190}px;text-align:center;font:700 300px 'Inter Display';letter-spacing:-.03em;opacity:${lk};transform:translateY(${(1 - lk) * 40}px)">7:42</div>
      <div class="glass" style="position:absolute;left:${L(610, 170, act)}px;top:${L(1370, 1000, act)}px;width:${L(220, 1100, act)}px;height:${L(12, 250, act)}px;border-radius:${L(6, 56, act)}px;${act < .05 ? 'background:#fff;border:0' : ''}">
        <div style="position:absolute;inset:0;opacity:${clamp01((act - .6) / .4)};display:flex;align-items:center;gap:34px;padding:0 44px;color:#fff">
          <img src="assets/logo.png" style="width:120px;height:120px;border-radius:30px;background:#fff">
          <div style="flex:1"><div style="font:600 40px Inter">Spice Route Kitchen</div><div style="font:500 32px Inter;opacity:.8;margin-top:8px">Order #128 &nbsp;·&nbsp; Preparing</div>
          <div style="margin-top:20px;height:12px;border-radius:6px;background:rgba(255,255,255,.25)"><div style="width:${30 + 20 * clamp01((t - 14.3) / 1)}%;height:100%;border-radius:6px;background:#fff"></div></div></div>
          <div style="font:700 46px 'Inter Display'">8:05</div></div></div></div>`);
    inner.style.left = (sw / 2 - 720 * cs) + 'px'; inner.style.top = (sh / 2 - 720 * cs) + 'px'; inner.style.transform = `scale(${cs})`; inner.style.transformOrigin = '0 0';
    inner.style.width = '1440px'; inner.style.height = '1440px';
    // dynamic island: stretches like liquid, pinches off and flies to become a window
    if (pull > .6) {
      const physX = sx2, phys = (t < B(12) ? 1 : L(1, .78, toLeft)) * (1 - shrink), topY = sy - sh * phys / 2 + 34 * phys + 8;
      const str = sp(t - B(13), 12, .6), pinch = t >= B(14);
      const iw = (L(130, 280, str)) * phys;
      const di = E('island'); box(di, physX + (iw - 130 * phys) / 2 * (pinch ? 0 : 1), topY, pinch ? 130 * phys : iw, 40 * phys, { r: 20 * phys, bg: '#000', z: 30, op: 1 - shrink });
      if (pinch && t < B(15) + .02) { const fl = io((t - B(14)) / (B(15) - B(14)));
        const bx = L(physX + 120 * phys, 970, fl), by = L(topY, 560, fl) - Math.sin(fl * Math.PI) * 120, bd = L(40 * phys, 90, fl);
        const bl = E('blob'); box(bl, bx, by, bd * L(1.6, 1, fl), bd, { r: bd / 2, bg: '#000', z: 31 }); }
    }
  }
  // ===== MAC WINDOW: the restaurant's live orders (16.34 .. 20.2)
  if (t >= B(15) - .02 && t < 20.2) {
    const g = sp(t - B(15), 11, .72), sh_ = io((t - 19.65) / .25);
    const W = L(90, 860, g), H = L(90, 980, g), cx = L(970, 985, g), cy = L(560, 760, g);
    const win = E('win'); win.style.overflow = 'hidden';
    box(win, cx, cy, W, H, { r: L(45, 26, g), bg: '#fbfaf7', z: 25, s: 1 - sh_ }); win.style.boxShadow = '0 40px 100px rgba(40,25,10,.25),0 0 0 1.5px rgba(0,0,0,.08)';
    const ci = E('winc', 'a', win); ci.style.width = '860px'; ci.style.height = '980px'; ci.style.left = (W / 2 - 430) + 'px'; ci.style.top = (H / 2 - 490) + 'px'; ci.style.opacity = clamp01((g - .55) / .4);
    const newIn = expo((t - B(16)) / .45);
    const lp = clamp01((t - PRESS[0]) / .4);                      // long-press ring
    const dk = io(clamp01((t - 17.95) / .55));                     // drag New -> Preparing
    const dropped = t >= 18.5;
    const fee = sp(t - B(19), 14, .5), saved = clamp01((t - B(20)) / .3);
    const card = (id, name, items, amt, extra = '') => `<div style="width:244px;padding:20px 20px 18px;border-radius:20px;background:#fff;box-shadow:0 6px 18px rgba(0,0,0,.07),0 0 0 1.5px rgba(0,0,0,.05);font:500 19px Inter;color:#55524d;margin-bottom:14px;box-sizing:border-box;${extra}"><div style="display:flex;justify-content:space-between;font:700 22px Inter;color:${INK}"><span>${id}</span><span>${amt}</span></div><div style="margin-top:8px">${name}</div><div style="margin-top:4px">${items}</div></div>`;
    const col = (title, n, cards) => `<div style="width:256px"><div style="font:600 20px Inter;color:#8a857e;letter-spacing:.06em;margin-bottom:16px">${title} <span style="color:${INK}">${n}</span></div>${cards}</div>`;
    const c128 = (sel) => card('#128', 'Aarav · Direct · Paid', 'Chicken Biryani × 2', '₹578', `border:2.5px solid ${OR};${sel}`);
    const newCards = (dropped ? '' : `<div style="height:${(1 - newIn) * 0}px"></div>`) + card('#126', 'Meera · Kiosk', 'Paneer Taco × 3', '₹477') + card('#125', 'Rohan · Website', 'Hakka Noodles × 1', '₹219');
    const prepCards = (dropped ? c128('') : '') + card('#124', 'Isha · App', 'Smash Burger × 2', '₹378') + card('#123', 'Kabir · Kiosk', 'Bubble Tea × 2', '₹358');
    html(ci, `<div style="height:64px;display:flex;align-items:center;gap:12px;padding:0 26px;border-bottom:1.5px solid rgba(0,0,0,.06)"><span style="width:16px;height:16px;border-radius:8px;background:#ff5f57"></span><span style="width:16px;height:16px;border-radius:8px;background:#febc2e"></span><span style="width:16px;height:16px;border-radius:8px;background:#28c840"></span><span style="margin-left:18px;font:600 20px Inter;color:#8a857e">admin.goorderly.in</span></div>
      <div style="padding:34px 36px 0"><div style="display:flex;align-items:center;gap:16px"><img src="assets/logo.png" style="width:56px;height:56px;border-radius:14px"><div style="font:700 42px 'Inter Display';color:${INK};letter-spacing:-.02em">Live orders</div></div>
      <div style="display:flex;gap:16px;margin-top:26px">
        <div style="flex:1;padding:20px 24px;border-radius:20px;background:#fff;box-shadow:0 0 0 1.5px rgba(0,0,0,.06)"><div style="font:500 19px Inter;color:#8a857e">Direct orders today</div><div style="font:700 44px 'Inter Display';color:${INK};margin-top:6px">${t >= B(16) ? 128 : 127}</div></div>
        <div style="flex:1;padding:20px 24px;border-radius:20px;background:${INK};color:#fff;transform:scale(${1 + .06 * Math.sin(Math.PI * clamp01((t - B(19)) / .35))})"><div style="font:500 19px Inter;opacity:.7">Commission paid</div><div style="font:700 44px 'Inter Display';margin-top:6px">₹0 <span style="font:500 20px Inter;color:#ffb08a;opacity:${saved}">&nbsp;saved ₹145 on #128</span></div></div></div>
      <div style="display:flex;gap:22px;margin-top:30px;position:relative">${col('NEW', dropped ? 2 : 3, newCards)}${col('PREPARING', dropped ? 3 : 2, prepCards)}${col('READY', 1, card('#121', 'Neha · App', 'Farmhouse Pizza × 1', '₹349'))}</div></div>`);
    // the #128 card while it is new / being dragged (drawn on top)
    if (!dropped && t >= B(16)) {
      const k = E('c128', 'a', win); html(k, c128(`box-shadow:0 ${L(6, 30, lp)}px ${L(18, 50, lp)}px rgba(0,0,0,${L(.07, .2, lp)}),0 0 0 1.5px rgba(0,0,0,.05)`));
      k.style.left = (W / 2 - 430 + 36 + 278 * dk) + 'px'; k.style.top = (H / 2 - 490 + 380 - (1 - newIn) * 60) + 'px'; k.style.opacity = newIn; k.style.transform = `scale(${1 + .05 * lp}) rotate(${2 * Math.sin(Math.PI * dk)}deg)`; k.style.zIndex = 4;
      // push the other "new" cards down to make room
      const nc = ci.querySelectorAll('div[style*="width:256px"]')[0]; if (nc) nc.style.paddingTop = (L(0, 136, newIn) * (1 - dk)) + 'px';
    } else if (pcs.c128) pcs.c128.style.display = 'none';
    // long-press ring around the cursor
    if (t >= PRESS[0] && t < 18.0) { const cur = cursorAt(t); const rg = E('ring'); html(rg, `<svg width="80" height="80"><circle cx="40" cy="40" r="32" fill="none" stroke="rgba(255,68,1,.25)" stroke-width="6"/><circle cx="40" cy="40" r="32" fill="none" stroke="${OR}" stroke-width="6" stroke-dasharray="201" stroke-dashoffset="${201 * (1 - lp)}" transform="rotate(-90 40 40)"/></svg>`); at(rg, cur[0], cur[1], { z: 60 }); }
    // "Mark ready" button flies out into the order pill
  }
  // ===== ORDER: one black shape keeps morphing (19.65 .. 25.5)
  if (t >= 19.8 && t < 25.6) {
    const ap = sp(t - 19.8, 11, .7);
    const W1 = L(240, 600, ap), H1 = L(70, 170, ap), X1 = L(991, C, ap), Y1 = L(760, C, ap);
    let w = W1, h = H1, x = X1, y = Y1, r = h / 2;
    const toPrep = sp(t - B(23), 13, .7), toRoute = io((t - B(26)) / .4), toDone = sp(t - B(29), 12, .65), flood = io((t - B(31)) / .3);
    w = L(w, 900, toPrep);
    // route: a thin line with two ends
    w = L(w, 1040, toRoute); h = L(h, 14, toRoute); r = h / 2;
    // delivered: the line gathers into a circle
    w = L(w, 320, toDone); h = L(h, 320, toDone); r = Math.min(w, h) / 2;
    const fd = L(320, 2300, flood); if (flood > 0) { w = fd; h = fd; r = fd / 2; }
    const pe = E('opill'); pe.style.overflow = 'hidden'; box(pe, x, y, w, h, { r, bg: INK, z: 40 });
    // progress fill inside the pill
    const prog = clamp01((t - B(23) - .15) / (B(25) - B(23)));
    const pf = E('pfill', 'a', pe); box(pf, (w * prog * (1 - toRoute)) / 2, h / 2, w * prog * (1 - toRoute), h, { bg: OR, r: 0 });
    // labels, each with its own mask
    mask('o1', `Ordered <span style="color:${OR}">✓</span>`, C, C, 'font:700 70px "Inter Display";color:#fff;letter-spacing:-.02em', 20.0, B(23) - .05, { z: 41 });
    mask('o2', `Preparing &nbsp;<span style="font-variant-numeric:tabular-nums">${Math.round(prog * 100)}%</span>`, C, C, 'font:700 70px "Inter Display";color:#fff;letter-spacing:-.02em', B(23) + .05, B(26) - .15, { z: 41 });
    if (t >= B(26)) {
      const e1 = E('rend1'); box(e1, C - 520, C, 44, 44, { r: 22, bg: INK, z: 41, s: toRoute * (1 - toDone) });
      const e2 = E('rend2'); box(e2, C + 520, C, 44, 44, { r: 22, bg: INK, z: 41, s: toRoute * (1 - toDone) });
      mask('o3', 'On its way', C, C - 190, 'font:700 70px "Inter Display";color:' + INK + ';letter-spacing:-.02em', B(26) + .1, B(29) - .1, { z: 41 });
      mask('o3a', 'Spice Route Kitchen', C - 520, C + 80, 'font:500 28px Inter;color:#6d6a66', B(26) + .25, B(29) - .1, { z: 41 });
      mask('o3b', 'Aarav · Indiranagar', C + 480, C + 80, 'font:500 28px Inter;color:#6d6a66', B(26) + .35, B(29) - .1, { z: 41 });
      const ride = io(clamp01((t - B(26) - .25) / (B(28) + .2 - B(26) - .25)));
      const trail = E('trail'); box(trail, C - 520 + 1040 * ride / 2, C, 1040 * ride * (1 - toDone), 14, { r: 7, bg: OR, z: 42 });
      if (t < B(29)) { const sc = E('scoot'); html(sc, `<img src="assets/food/motor_scooter_3d.png" style="width:170px;height:170px;display:block;transform:scaleX(-1)">`); at(sc, C - 520 + 1040 * ride, C - 82 - Math.abs(Math.sin(t * 18)) * 6, { z: 43, s: Math.min(1, (t - B(26)) / .25) }); }
    }
    mask('o4', `<svg width="96" height="96" viewBox="0 0 30 30" style="display:block;margin:0 auto 10px"><path d="M6 16 L13 23 L25 8" fill="none" stroke="${OR}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="40" stroke-dashoffset="${40 * (1 - clamp01((t - B(29) - .2) / .3))}"/></svg><div style="text-align:center">Delivered</div>`, C, C, 'font:700 50px "Inter Display";color:#fff', B(29) + .1, B(31) - .05, { z: 44 });
  }
  // ===== BREAK (silence): black holds, contracts into the receipt, then into the pill
  if (t >= 25.5 && t < 27.08) {
    const con = sp(t - 25.9, 10, .75), toPill = io((t - 26.85) / .2);
    let w = L(2300, 1000, con), h = L(2300, 620, con), r = L(1150, 56, con);
    w = L(w, 700, toPill); h = L(h, 190, toPill); r = L(r, 95, toPill);
    const rc = E('rcpt'); box(rc, C, C, w, h, { r, bg: INK, z: 50 });
    if (t < 27.0) {
      mask('r1', 'Order #128 &nbsp;·&nbsp; Spice Route Kitchen', C, C - 200, 'font:500 30px Inter;color:rgba(255,255,255,.55)', 26.1, 26.62, { z: 51 });
      mask('r2', '₹578 earned.', C, C - 70, 'font:800 120px "Inter Display";color:#fff;letter-spacing:-.03em', 26.22, 26.62, { z: 51 });
      mask('r3', `₹578 kept. <span style="color:${OR}">₹0 commission.</span>`, C, C + 110, 'font:700 56px "Inter Display";color:#fff;letter-spacing:-.02em', 26.4, 26.62, { z: 51 });
    }
    if (t >= 26.9) mask('plab2', 'Order direct.', C, C, 'font:700 76px "Inter Display";color:#fff;letter-spacing:-.02em', 26.9, 27.06, { z: 52, dur: .18 });
  }

  // ===== cursor (drawn last, scales with the camera since it lives in the world)
  const cp = cursorAt(t);
  if (cp) {
    let press = 0; for (const c of CLICKS) { const d = t - c; if (d >= -.06 && d < .14) press = 1; }
    const held = (t >= DRAG[0] && t < DRAG[1]) || (t >= PRESS[0] && t < PRESS[1]);
    const cu = E('cursor'); html(cu, `<svg width="46" height="62" viewBox="0 0 23 31"><path d="M2 2 L2 25 L8 19.5 L12.2 28.5 L16 26.8 L11.8 18 L20 18 Z" fill="${INK}" stroke="#fff" stroke-width="2" stroke-linejoin="round"/></svg>`);
    cu.style.left = (cp[0] - 4) + 'px'; cu.style.top = (cp[1] - 4) + 'px'; cu.style.transform = `scale(${press || held ? .84 : 1})`; cu.style.transformOrigin = '4px 4px'; cu.style.zIndex = 100; cu.style.opacity = 1;
    for (const c of CLICKS) { const d = t - c; if (d >= 0 && d < .45) { const rp = E('rip' + c, 'a'); box(rp, cp[0], cp[1], 40 + 120 * oc(d / .45), 40 + 120 * oc(d / .45), { r: '50%', bg: 'transparent', op: 1 - d / .45, z: 99 }); rp.style.border = `3px solid ${OR}`; } }
  }

  for (const k in pcs) { const e = pcs[k]; if (!used.has(e)) e.style.display = 'none'; }
}
function S_hideWord() { if (WM) WM.sp.forEach((_, i) => { if (pcs['w' + i]) { used.delete(pcs['w' + i]); } }); }
function mixC(a, b, k) { const p = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)); const A = p(a), Bc = p(b); return `rgb(${A.map((v, i) => Math.round(L(v, Bc[i], k))).join(',')})`; }
window.renderAt = renderAt;
