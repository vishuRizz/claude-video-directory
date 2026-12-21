// Entropia City launch film. renderAt(t) is a pure function of t (seconds, 30 fps, 33.733 s).
const LIME = '#2D6CB5', DARK = '#111111', INK = '#0b0b0c', DOMAIN = 'entropiacity.com';
const stage = document.getElementById('stage'), fx = document.getElementById('fx'), haze = document.getElementById('haze');
const pieces = {};
function P(id, cls = '', html = null){
  if (!pieces[id]) { const d = document.createElement('div'); d.className = 'pc ' + cls; fx.appendChild(d); pieces[id] = d; }
  const d = pieces[id]; d.style.display = 'block';
  if (html !== null && d._h !== html) { d.innerHTML = html; d._h = html; }
  return d;
}
function hideAll(){ for (const k in pieces) pieces[k].style.display = 'none'; }
function put(el, x, y, o = {}){
  const { s = 1, op = 1, blur = 0, rot = 0, ax = -50, ay = -50 } = o;
  el.style.transform = `translate(${x}px,${y}px) translate(${ax}%,${ay}%) rotate(${rot}deg) scale(${s})`;
  el.style.opacity = op; el.style.filter = blur > 0.05 ? `blur(${blur}px)` : 'none';
}
const mcache = {};
function W(text, font){
  const key = font + '|' + text; if (mcache[key]) return mcache[key];
  const s = document.createElement('span'); s.style.cssText = `position:absolute;visibility:hidden;white-space:pre;font:${font};letter-spacing:-.03em`; s.textContent = text;
  document.body.appendChild(s); const w = s.getBoundingClientRect().width; s.remove(); return (mcache[key] = w);
}
// Clean letter roll: each letter rises 0.32em out of its line with a soft blur-fade (easeOutExpo); 'out' rolls up and away.
const easeOutExpo = x => x >= 1 ? 1 : 1 - Math.pow(2, -10 * clamp01(x));
function letters(text, t, t0, T, mode = 'in', dir = 1){
  const n = text.length, dur = mode === 'out' ? 0.14 : 0.32, step = n > 1 ? T / n : 0;
  return [...text].map((ch, i) => {
    const idx = dir > 0 ? i : n - 1 - i;
    const p = easeOutExpo(seg(t, t0 + idx * step, t0 + idx * step + dur));
    const o = mode === 'out' ? 1 - p : p, y = mode === 'out' ? -p * 0.32 : (1 - p) * 0.32;
    return `<span style="display:inline-block;white-space:pre;opacity:${o.toFixed(3)};transform:translateY(${y.toFixed(3)}em);filter:blur(${((1 - o) * 6).toFixed(2)}px)">${ch}</span>`;
  }).join('');
}
const markImg = (size, extra = '') => `<img src="assets/logo.png" style="width:${size}px;height:${size}px;display:block;${extra}">`;

// ---------- tiles ----------
const ICON = {
  kiosk: `<svg viewBox="0 0 100 100" width="62%" height="62%"><rect x="26" y="10" width="48" height="60" rx="8" fill="none" stroke="currentColor" stroke-width="7"/><rect x="34" y="20" width="32" height="26" rx="3" fill="currentColor"/><rect x="38" y="54" width="24" height="6" rx="3" fill="currentColor"/><path d="M50 70v14M32 90h36" stroke="currentColor" stroke-width="7" stroke-linecap="round"/></svg>`,
  web: `<svg viewBox="0 0 100 100" width="62%" height="62%"><rect x="10" y="20" width="80" height="60" rx="9" fill="none" stroke="currentColor" stroke-width="7"/><path d="M10 38h80" stroke="currentColor" stroke-width="7"/><circle cx="22" cy="29" r="3" fill="currentColor"/><circle cx="33" cy="29" r="3" fill="currentColor"/><rect x="22" y="48" width="26" height="20" rx="3" fill="currentColor"/><path d="M58 50h20M58 59h14M58 68h18" stroke="currentColor" stroke-width="5" stroke-linecap="round"/></svg>`,
  app: `<svg viewBox="0 0 100 100" width="62%" height="62%"><rect x="27" y="8" width="46" height="84" rx="11" fill="none" stroke="currentColor" stroke-width="7"/><rect x="40" y="15" width="20" height="5" rx="2.5" fill="currentColor"/><circle cx="50" cy="52" r="12" fill="currentColor"/><path d="M42 80h16" stroke="currentColor" stroke-width="5" stroke-linecap="round"/></svg>`,
  mark: `<svg viewBox="0 0 64 64" width="70%" height="70%"><path d="M14 44 28 30l8 8 14-18" fill="none" stroke="currentColor" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
};
const tile = (kind, size, bg, fg = '#fff') => `<div style="width:${size}px;height:${size}px;border-radius:${size * 0.2237}px;background:${bg};color:${fg};display:flex;align-items:center;justify-content:center;box-shadow:0 ${size*.04}px ${size*.1}px rgba(0,0,0,.18)">${ICON[kind]}</div>`;
const TILE_BG = { kiosk: '#1F9D55', web: DARK, app: LIME }, TILE_FG = { kiosk: '#fff', web: '#fff', app: '#fff' };

// ---------- scene 1 / 7 chat phones ----------
let chat1, chat7, lock, built = false;
function build(){
  built = true;
  chat1 = ChatPhone({
    group: true, title: 'Ops sync \uD83E\uDDFE', stamp: `<b style="font-weight:600">iMessage</b><br>Today <b style="font-weight:600">11:58 PM</b>`,
    listMode: 'bottom', listBottom: 498, composerTop: 516, kb: true, hwT: [0.82, 0.92], composerT: [0.95, 1.10], stampT: [0.79, 1.27],
    typing: { text: "Let\u2019s go! Sign me up", t0: 5.05, t1: 5.78, send: 5.85 },
    msgs: [
      { who: 'aarav', t: 0.12, text: 'I run POS, payroll and ordering on six different apps' },
      { who: 'meera', t: 0.97, text: 'Cool. How many logins is that?' },
      { who: 'rohan', t: 1.87, text: 'Eleven. Don\u2019t ask' },
      { who: 'brand', t: 2.72, text: 'Six tools. Six logins. Nobody has time for that' },
      { who: 'brand', t: 3.58, text: 'We put POS, staff, payroll, ordering and invoicing in one place. Sign up yourself, no demo \uD83D\uDE80' },
      { who: 'meera', t: 4.88, text: 'Ok we need one platform for this \uD83D\uDE05' },
      { who: 'me', t: 5.85, text: "Let\u2019s go! Sign me up", sent: true },
      { who: 'brand', t: 6.95, text: 'Done. You\u2019re live in minutes \u26A1' },
    ],
  });
  const NOTE = 'New order #128 \u00B7 \u20B9840. Paid on UPI, kitchen ticket printed \uD83E\uDDFE';
  chat7 = ChatPhone({
    group: false, stamp: `<b style="font-weight:600">iMessage</b><br>Today <b style="font-weight:600">9:02 AM</b>`,
    listMode: 'top', listBottom: 0, composerTop: 806, kb: false, hwT: [16.0, 16.5], composerT: [16.0, 16.5], stampT: [16.0, 16.5],
    msgs: [
      { who: 'brand', t: 15.37, text: NOTE },
      { who: 'brand', t: 16.15, text: 'Your POS, kiosk, website and app all feed one dashboard. Want a quick tour?' },
      { who: 'me', t: 16.62, text: 'Yes pls', sent: true },
      { who: 'brand', t: 17.05, text: 'Your account is ready. Start free, upgrade when you\u2019re ready' },
    ],
  });
  // lock screen phone
  lock = document.createElement('div'); lock.className = 'phone';
  lock.innerHTML = `<div class="bezel"></div><div class="screen" style="background:linear-gradient(160deg,#0b1020 0%,#13213d 55%,#2D6CB5 135%)">
    <div style="position:absolute;left:-60px;top:380px;width:560px;height:560px;border-radius:50%;background:radial-gradient(circle at 40% 40%,rgba(80,140,220,.45),rgba(80,140,220,0) 70%)"></div>
    <div style="position:absolute;left:0;width:402px;top:78px;text-align:center;color:#fff;font:500 17px Inter;opacity:.85">Monday 20 October</div>
    <div style="position:absolute;left:0;width:402px;top:98px;text-align:center;color:#fff;font:600 104px 'Inter Display',Inter;letter-spacing:-3px">9:41</div>
    <div class="note" style="position:absolute;left:22px;width:358px;top:654px;border-radius:26px;background:rgba(60,50,60,.55);box-shadow:inset 0 0 0 .6px rgba(255,255,255,.18);padding:12px 14px;box-sizing:border-box;display:flex;gap:11px;color:#fff;backdrop-filter:blur(8px)">
      <div style="width:36px;height:36px;border-radius:9px;background:#fff;flex:none;display:flex;align-items:center;justify-content:center"><img src="assets/logo.png" style="width:78%"></div>
      <div style="flex:1"><div style="display:flex;justify-content:space-between;font:500 15px Inter"><span>${BRAND}</span><span style="font:400 12.5px Inter;opacity:.72">now</span></div>
      <div style="font:400 14px/17px Inter;margin-top:1px">${NOTE}</div></div></div>
    <div style="position:absolute;left:36px;top:760px;width:50px;height:50px;border-radius:50%;background:rgba(40,35,45,.55)"><svg width="50" height="50" viewBox="0 0 50 50"><path d="M19 14h12l-2 9h-8zM22 23v10h6V23" fill="#fff"/></svg></div>
    <div style="position:absolute;right:36px;top:760px;width:50px;height:50px;border-radius:50%;background:rgba(40,35,45,.55)"><svg width="50" height="50" viewBox="0 0 50 50"><rect x="13" y="18" width="24" height="16" rx="4" fill="#fff"/><circle cx="25" cy="26" r="5" fill="#3a2b3a"/></svg></div>
    <div style="position:absolute;left:131px;top:858px;width:140px;height:5px;border-radius:3px;background:#fff;opacity:.9"></div></div><div class="island"></div>`;
  stage.appendChild(lock);
}
function bubbleCenterPU(chat, i){ // centre of row i's bubble in phone px (bezel 12 + list)
  const r = chat.rows[i];
  return { x: 12 + r.bl + r.bw / 2, y: 12 + chat.sc + r.bottom - r.bh / 2, w: r.bw };
}

// ---------- scene 1 camera ----------
function cam1(t){
  const sc = chat1.scrollAt(t); chat1.sc = sc;
  const bc = bubbleCenterPU(chat1, 0);
  if (t < 1.8) {
    const w = t < 0.79 ? lerp(1060, 1030, seg(t, 0, 0.79, easeInOutCubic)) : lerp(1030, 735, seg(t, 0.79, 1.27, easeInOutCubic));
    const s = w / bc.w;
    const bx = lerp(1048, 872, seg(t, 0.79, 1.27, easeInOutCubic)), by = lerp(680, 490, seg(t, 0, 0.9, easeInOutCubic));
    return { s, x: bx - bc.x * s, y: by - bc.y * s };
  }
  let s, top;
  if (t < 3.42) { const k = seg(t, 1.8, 2.25, easeOutCubic); s = lerp(2.23, 1.99, k); top = lerp(48, 86, k); }
  else { const k = seg(t, 3.42, 3.62, easeInOutCubic); s = lerp(1.99, 2.73, k) + 0.07 * seg(t, 3.62, 7.7); top = lerp(86, -590, k); }
  return { s, x: 960 - 213 * s, y: top };
}
// ---------- scene 7 camera ----------
function cam7(t){
  chat7.sc = 0;
  const bc = bubbleCenterPU(chat7, 0);
  const w = kf(t, [[15.37, 1224], [16.0, 1224]]);
  const sBubble = 1224 / bc.w;
  const k = seg(t, 16.0, 17.0, easeInOutCubic);
  const s = t < 16.0 ? sBubble : kf(t, [[16.0, sBubble], [16.5, 2.6], [17.0, 1.72], [17.3, 1.62], [18.2, 1.46], [18.73, 1.46]]);
  const a = { x: 960 - bc.x * s, y: 540 - bc.y * s };            // bubble-anchored
  const b = { x: 960 - 213 * s, y: kf(t, [[16.5, 100], [17.0, 64], [18.2, 40]]) }; // phone-placed
  const kk = seg(t, 16.0, 17.0, easeInOutCubic);
  return { s, x: lerp(a.x, b.x, kk), y: lerp(a.y, b.y, kk) };
}
const ROWS7 = [['Point of sale','#111111','1: Order #128','\u20B9840 \u00B7 paid on UPI','- Counter','9:02 AM'],['Kiosk','#2D6CB5','2: Order #129','\u20B9460 \u00B7 card','- Table 4','9:04 AM'],['Website','#1F9D55','3: Order #130','\u20B91,240 \u00B7 direct','- Delivery','9:07 AM'],['Rider app','#8E5BF0','4: Out for delivery','Rider assigned','- 12 min','9:08 AM'],['Staff','#E8A200','5: Shift started','Team clocked in','- 9 present','9:08 AM'],['Payroll','#444444','6: Payroll ready','Run for this month','- Approve','9:11 AM'],['Invoicing','#2a8f00','7: Invoice sent','\u20B918,500 \u00B7 due Friday','- Paid','9:13 AM'],['Marketing','#999999','8: Campaign live','Offer sent to regulars','- 214 reached','9:15 AM']];

// ---------- the film ----------
function renderAt(t){
  if (!built) build();
  hideAll();
  stage.style.background = '#fff';
  haze.style.display = 'none';
  chat1.render(t, null); chat7.render(t, null); lock.style.display = 'none';

  // scene 1: group chat (0 – 7.47)
  if (t < 7.467) {
    haze.style.display = 'block'; haze.style.opacity = 1 - seg(t, 1.1, 1.8);
    chat1.render(t, cam1(t));
  }
  // scene 2/3: Introducing + logo (8.03 – 10.70)
  if (t >= 8.0 && t < 10.7) {
    const F = '500 120px "Inter Display"', FB = '600 120px "Inter Display"';
    const wA = W('Introducing', F), wB = W('Entropia City', FB), Wrow = wA + 30 + 96 + 30 + wB;
    const cy = 530 - 6 * seg(t, 9.1, 10.67);
    const k = seg(t, 8.83, 9.07, easeInOutCubic);
    const left = lerp(960 - wA / 2, 960 - Wrow / 2, k);
    put(P('intro', 'big', ''), left, cy, { ax: 0 });
    pieces.intro.style.fontSize = '120px'; pieces.intro.innerHTML = letters('Introducing', t, 8.0, 0.47);
    if (t >= 9.07) {
      const dt = t - 9.07, p = spring(dt);
      const lx = 960 - Wrow / 2 + wA + 30;
      const m = P('mark', '', markImg(96, 'filter:drop-shadow(0 6px 10px rgba(0,0,0,.18))'));
      put(m, lx, cy, { ax: 0, s: 0.4 + 0.6 * p, rot: -30 * (1 - easeOutCubic(dt / 0.33)), blur: 6 * (1 - seg(t, 9.07, 9.4, easeOutCubic)), op: Math.min(1, dt / 0.1) });
    }
    if (t >= 9.1) {
      const n = P('name', 'big'); n.style.fontSize = '120px'; n.style.fontWeight = 600; n.innerHTML = letters('Entropia City', t, 9.10, 0.37);
      put(n, 960 - Wrow / 2 + wA + 30 + 96 + 30, cy, { ax: 0 });
    }
  }
  // scene 4: tagline (10.70 – 12.83)
  if (t >= 10.7 && t < 12.83) {
    const l1 = P('t1', 'big', `The <span style="background:${LIME};padding:0 .14em;border-radius:.16em;-webkit-box-decoration-break:clone;box-decoration-break:clone;color:#fff">one platform</span>`), l2 = P('t2', 'big', 'for the whole business');
    l1.style.fontSize = l2.style.fontSize = '120px';
    const inP = seg(t, 10.7, 10.9, easeOutCubic), outP = seg(t, 12.6, 12.83);
    const lift = seg(t, 11.8, 12.37, easeInOutCubic);
    put(l1, 960, 435 - 58 * lift + 24 * (1 - inP), { op: inP * (1 - outP), blur: 8 * (1 - inP) + 8 * outP });
    const l2p = seg(t, 11.8, 12.37, easeOutCubic);
    if (t >= 11.8) put(l2, 960, 509 + 70 * (1 - l2p), { op: l2p * (1 - outP), blur: 8 * (1 - l2p) + 8 * outP }); else l2.style.display = 'none';
  }
  // scene 5: "Runs your [tile] orders direct" (12.70 – 14.2)
  if (t >= 12.7 && t < 14.3) {
    const gap = lerp(30, 279, seg(t, 13.2, 13.53, easeInOutCubic)), inP = seg(t, 12.7, 12.95, easeOutCubic);
    const drop = 130 * seg(t, 13.7, 14.1, easeInOutCubic);
    const row = P('s5', 'big', `<span>Runs your</span><span style="display:inline-block;width:${gap}px;height:1px;position:relative"></span><span>whole business</span>`);
    row.style.fontSize = '118px';
    put(row, 960, 540 + drop, { op: inP, blur: 8 * (1 - inP) });
    const tl = P('s5tile', '', `<div style="width:219px;height:219px;border-radius:49px;background:#111;display:flex;align-items:center;justify-content:center;box-shadow:0 9px 22px rgba(0,0,0,.25)"><img src="assets/logo.png" style="width:74%;height:74%"></div>`);
    const tp = t >= 13.36 ? 0.2 + 0.8 * spring(t - 13.36) : 0;
    // tile centre sits in the gap: left words width
    const wl = W('Runs your', '500 118px "Inter Display"'), wr = W('whole business', '500 118px "Inter Display"');
    const total = wl + gap + wr, gx = 960 - total / 2 + wl + gap / 2;
    if (t >= 13.36) put(tl, gx, 540 + drop, { s: tp, op: Math.min(1, (t - 13.36) / 0.1) }); else tl.style.display = 'none';
  }
  // scene 6: lock screen (13.70 – 15.37)
  if (t >= 13.7 && t < 15.37) {
    const s = 2.62, bottom = lerp(-20, 1015, seg(t, 13.7, 14.2, easeInOutCubic));
    lock.style.display = 'block';
    lock.style.transform = `translate(${960 - 213 * s}px,${bottom - 898 * s}px) scale(${s})`;
    const note = lock.querySelector('.note'), dt = t - 14.22;
    note.style.opacity = dt < 0 ? 0 : Math.min(1, dt / 0.08);
    note.style.transform = `translateY(${-150 * (1 - spring(Math.max(0, dt)))}px)`;
  }
  // scene 7: 1:1 chat (15.37 – 18.73)
  if (t >= 15.37 && t < 18.73) {
    if (t >= 17.3 && t < 18.4) {
      const op = (t < 17.7 ? seg(t, 17.3, 17.7) : 1 - seg(t, 18.0, 18.4)) * 0.9;
      ROWS7.forEach((r, i) => {
        const el = P('r7_' + i, '', `<div style="display:flex;align-items:center;gap:28px;font:400 21px Inter;color:#9a9aa0;width:1900px">
          <span style="width:200px">${r[0]}</span><span style="background:${r[1]}22;color:${r[1]};padding:5px 12px;border-radius:7px;font-weight:600;width:250px">${r[2]}</span>
          <span style="color:#7b7b82;width:330px">${r[3]}</span><span style="width:240px">${r[4]}</span><span style="margin-left:auto;padding-right:40px">${r[5]}</span></div>`);
        put(el, 40, 110 + i * 118, { ax: 0, ay: 0, op: op * 0.45, blur: 1.5 });
      });
    }
    chat7.render(t, cam7(t));
  }
  // scene 8 + 9: big words and results (18.73 – 26.37)
  if (t >= 18.73 && t < 26.37) scene89(t);
  // scene 10: where (26.37 – 30.23)
  if (t >= 26.37 && t < 30.23) scene10(t);
  // scene 11: end card (30.23 – 33.73)
  if (t >= 30.23) scene11(t);
}
function scene89(t){
  const F = '300px';
  const c = (id, html) => { const e = P(id, 'big', html); e.style.fontSize = F; return e; };
  const dropY = kf(t, [[18.73, -300], [19.5, 545]], x => 1 - Math.pow(1 - x, 4));
  if (t < 20.45) {
    put(c('b1', t < 19.9 ? 'One login' : letters('One login', t, 19.9, 0.08, 'out')), 960, dropY, {});
    if (t >= 20.1) put(c('b2', letters('One screen', t, 20.12, 0.44)), 960, 545);
  }
  if (t >= 20.45 && t < 21.4) put(c('b2', t < 21.0 ? 'One screen' : letters('One screen', t, 21.0, 0.08, 'out')), 960, 545);
  if (t >= 21.0 && t < 22.5) {
    const inP = seg(t, 21.15, 21.5, easeOutCubic);
    const wf = W('s', '500 300px "Inter Display"'), ws = W('\u00A0it all', '500 300px "Inter Display"');
    const ex = 940, ey = 553;
    const fx_ = ex - 131 - wf / 2 - 6, sx = ex + 131 + ws / 2 + 6;
    const spin = seg(t, 22.0, 22.4, easeInOutCubic);
    put(c('f', 's'), fx_ - 60 * spin, 545, { op: inP * (1 - seg(t, 22.2, 22.4)), rot: 540 * spin, s: 1 - 0.5 * spin });
    const sOut = kf(t, [[22.23, 0], [22.5, -680], [23.0, -890], [23.5, -1100]]);
    put(c('s', '\u00A0it all'), sx + sOut, 545, { op: inP });
  }
  // eyes (21.3 – 26.4)
  if (t >= 21.3 && t < 26.4) {
    const ex = kf(t, [[22.0, 940], [22.5, 480], [23.0, 860], [23.5, 1029], [24.0, 1249], [24.5, 1112], [25.0, 1220], [25.5, 1460], [26.0, 1876]]);
    const ey = kf(t, [[22.0, 553], [22.5, 185], [23.0, 293], [23.5, 322], [24.0, 303], [24.5, 127], [25.0, 166], [25.5, 371], [26.0, 480]]);
    const pop = t < 21.3 ? 0 : 0.3 + 0.7 * spring(t - 21.3);
    const blink = (t > 21.9 && t < 22.0) || (t > 23.35 && t < 23.45) || (t > 24.8 && t < 24.9) ? 0.15 : 1;
    const glance = 10 * Math.sin(t * 5);
    const e = P('eyes', '', `<img src="assets/avatars/eyes_3d.png" style="width:262px;height:262px;display:block">`);
    put(e, ex + glance, ey, { s: pop * 1, rot: t > 22.0 && t < 22.7 ? -10 : 0 });
    e.firstChild.style.transform = `scaleY(${blink})`;
  }
  // result bubbles
  if (t >= 22.23) {
    const bx = kf(t, [[22.23, 2500], [23.0, 1352], [23.5, 1013], [24.0, 980], [24.5, 747]], easeOutCubic);
    const by = kf(t, [[22.23, 470], [23.0, 470], [23.5, 540], [24.0, 533], [24.5, 314]]);
    const bs = kf(t, [[22.23, 1.15], [24.0, 1.15], [24.5, 1.0]]);
    const rot = kf(t, [[22.23, 0], [23.5, -2], [24.0, 0], [24.5, -1.2]]);
    const b1 = P('gb1', '', `<div class="gb">Your platform just crossed 20,000 orders \uD83D\uDCC8</div>`);
    put(b1, bx, by, { s: bs, rot });
  }
  if (t >= 24.3) {
    const p = 0.4 + 0.6 * spring(t - 24.3);
    const pill = P('pill', '', `<div style="width:541px;height:172px;border-radius:86px;background:${LIME};color:#fff;font:500 61px/172px Inter;text-align:center;letter-spacing:-.01em">ALL IN ONE</div>`);
    put(pill, 1380, 520, { s: p, op: Math.min(1, (t - 24.3) / 0.1) });
  }
  if (t >= 25.3) {
    const p = 0.4 + 0.6 * spring(t - 25.3);
    const b3 = P('gb3', '', `<div class="gb" style="max-width:930px">One dashboard, zero demos. You said \u201Cwe\u2019ll need three more tools\u201D in June, btw</div>`);
    put(b3, 700, 765, { s: p, op: Math.min(1, (t - 25.3) / 0.1) });
  }
}
function scene10(t){
  const F = '500 123px "Inter Display"';
  if (t < 27.3) {
    const d = P('dark', '', ''); d.style.cssText += ';left:0;top:0;width:1920px;height:1080px;background:#0b0b0b';
    const e = P('wg', 'big', 'We go where your customers'); e.style.fontSize = '123px'; e.style.color = '#fff'; put(e, 960, 540);
    return;
  }
  const TS = [28.85, 29.05, 29.25], tw = i => (i ? 168 : 180) * easeInOutCubic(seg(t, TS[i] - 0.12, TS[i] + 0.12));
  const gap = 56 * seg(t, 28.8, 29.0, easeInOutCubic) + tw(0) + tw(1) + tw(2), wl = W('already', F), wr = W('order', F);
  const rw = t >= 28.4 ? wr + 30 : 0, rPart = seg(t, 28.4, 28.6, easeOutCubic);
  const html = `<span>already</span><span style="display:inline-block;width:${gap}px;height:1px"></span><span style="display:inline-block;width:${rw * rPart}px;overflow:visible;opacity:${rPart}">&nbsp;order</span>`;
  const e = P('al', 'big', html); e.style.fontSize = '123px';
  put(e, 960, 540);
  const wRight = rw * rPart, total = wl + gap + (t >= 28.4 ? W('\u00A0order', F) * rPart : 0);
  const kinds = ['web', 'app', 'kiosk'];
  kinds.forEach((k, i) => {
    const st = TS[i]; const el = P('tl' + i, '', tile(k, 180, TILE_BG[k], TILE_FG[k]));
    if (t < st) { el.style.display = 'none'; return; }
    const x = 960 - total / 2 + wl + 28 + i * 168 + 90;
    put(el, x, 545, { s: 0.2 + 0.8 * spring(t - st), op: Math.min(1, (t - st) / 0.1) });
  });
}
function scene11(t){
  const FB = '600 124px "Inter Display"', wName = W('Entropia City', FB);
  if (t < 31.4) {
    const mp = t >= 30.3 ? 0.3 + 0.7 * spring(t - 30.3) : 0, nk = seg(t, 30.6, 31.0, easeInOutCubic);
    const fade = 1 - seg(t, 31.3, 31.4);
    const html = `<div style="display:flex;align-items:center"><div style="transform:scale(${mp});opacity:${Math.min(1, mp * 3)}">${markImg(124)}</div><div class="big" style="font-size:124px;font-weight:600;width:${(28 + wName) * nk}px;overflow:visible;padding-left:28px;box-sizing:border-box">${letters('Entropia City', t, 30.6, 0.4)}</div></div>`;
    const e = P('end1', '', html); put(e, 960 + 0, 540, { op: fade });
    return;
  }
  if (t < 32.2) {
    const words = ['Get', 'started', 'free'];
    const html = words.map((w, i) => {
      const a = seg(t, 31.4 + i * 0.06, 31.4 + i * 0.06 + 0.2, easeOutCubic), o = seg(t, 31.75 + i * 0.06, 31.75 + i * 0.06 + 0.18);
      const p = a * (1 - o); return `<span style="display:inline-block;opacity:${p};filter:blur(${(1 - p) * 8}px);transform:translateY(${(1 - a) * 14}px)">${w}</span>`;
    }).join(' ');
    const e = P('cta', 'big', html); e.style.fontSize = '84px'; e.style.fontWeight = 600; put(e, 960, 540);
    return;
  }
  const FD = '500 124px "Inter Display"', wD = W(DOMAIN, FD), qrW = 150, gap = 55, divW = 2;
  const total = qrW + gap + divW + gap + wD, left = 960 - total / 2;
  const qk = seg(t, 32.2, 32.6, easeOutCubic);
  const m = QR.length, ms = 6; let rects = '';
  QR.forEach((r, y) => r.forEach((c, x) => { if (c) rects += `<rect x="${x*ms}" y="${y*ms}" width="${ms}" height="${ms}"/>`; }));
  const q = P('qr', '', `<svg width="150" height="150" viewBox="0 0 150 150" shape-rendering="crispEdges" fill="#0b0b0c">${rects}</svg>`);
  put(q, left - 70 * (1 - qk), 540, { ax: 0, op: qk });
  const dv = P('div', '', `<div style="width:2px;height:130px;background:#0b0b0c;opacity:.85"></div>`);
  put(dv, left + qrW + gap, 540, { ax: 0, s: 1, op: 1 }); dv.firstChild.style.transform = `scaleY(${seg(t, 32.45, 32.7, easeOutCubic)})`;
  const dm = P('dom', 'big', letters(DOMAIN, t, 32.65, 0.4)); dm.style.fontSize = '124px'; put(dm, left + qrW + gap + divW + gap, 540, { ax: 0 });
}
window.renderAt = renderAt;
