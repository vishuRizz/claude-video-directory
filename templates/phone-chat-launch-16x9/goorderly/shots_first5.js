const BRAND = 'Goorderly';
const FACE = { jake:'assets/avatars/man_3d_default.png', emma:'assets/avatars/woman_3d_default.png', ryan:'assets/avatars/man_3d_medium-dark.png' };
const BG = { jake:'#cfe9cb', emma:'#f7d8cf', ryan:'#d3d4ec' };
const MSGS = [
  { who:'jake',  t:0.12, text:'We built the whole app in three weekends' },
  { who:'emma',  t:0.97, text:"Cool. Now who\u2019s actually going to see it?" },
  { who:'ryan',  t:1.87, text:'Last launch got 47 views' },
  { who:'brand', t:2.72, text:'Building got cheap. Getting seen is the hard part now' },
  { who:'brand', t:3.58, text:'We\u2019ll make your launch film and put it in front of real buyers. Before someone ships \u201Cone more feature\u201D \uD83D\uDC40' },
  { who:'emma',  t:4.88, text:'Ok we gotta launch for real \uD83D\uDE05' },
  { who:'me',    t:5.85, text:"Let\u2019s go! Book it", sent:true },
  { who:'brand', t:6.95, text:'Done. Shoot is Friday \uD83C\uDFAC' },
];
const TYPE = { text:"Let\u2019s go! Book it", t0:5.05, t1:5.78 };
const LIST_BOTTOM = 498;
let built = false, rows = [], stamp, phone, screen, list, composer, kb, typed, sendBtn, bezel, haze;

function nameOf(w){ return w==='jake'?'Jake':w==='emma'?'Emma':w==='ryan'?'Ryan':BRAND; }
function avatarHTML(w){
  if (w==='brand') return `<div class="av brand"><img src="assets/logo.png"></div>`;
  return `<div class="av" style="background:${BG[w]}"><img src="${FACE[w]}"></div>`;
}
function statusBar(){
  return `<div style="position:absolute;left:46px;top:18px;font:600 17.5px Inter;letter-spacing:-.2px">12:02</div>
  <svg style="position:absolute;left:302px;top:21px" width="80" height="14" viewBox="0 0 80 14"><g fill="#000"><rect x="0" y="8" width="3.2" height="5" rx="1"/><rect x="5" y="5.5" width="3.2" height="7.5" rx="1"/><rect x="10" y="3" width="3.2" height="10" rx="1"/><rect x="15" y="0" width="3.2" height="13" rx="1"/></g>
  <path d="M30 5a11 11 0 0 1 15 0M32.6 8a7.3 7.3 0 0 1 9.8 0" fill="none" stroke="#000" stroke-width="2" stroke-linecap="round"/><circle cx="37.5" cy="11.5" r="1.8" fill="#000"/>
  <rect x="52" y="1" width="25" height="12" rx="3.6" fill="none" stroke="#000" stroke-opacity=".4"/><rect x="53.6" y="2.6" width="19" height="8.8" rx="2.2" fill="#000"/></svg>`;
}
function header(){
  return `<div id="status">${statusBar()}</div>
  <svg style="position:absolute;left:18px;top:64px" width="12" height="20" viewBox="0 0 12 20"><path d="M10 2 2 10l8 8" fill="none" stroke="#2397f9" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>
  <div style="position:absolute;left:176px;top:58px;width:50px;height:50px;border-radius:50%;background:#e4e5e8;overflow:hidden">
    <img src="${FACE.jake}" style="position:absolute;left:3px;top:3px;width:24px"><img src="${FACE.emma}" style="position:absolute;left:23px;top:4px;width:24px"><img src="${FACE.ryan}" style="position:absolute;left:13px;top:24px;width:24px"></div>
  <div style="position:absolute;left:0;width:402px;top:112px;text-align:center;font:700 12.5px Inter">Launch week \uD83D\uDE80 <span style="color:#8e8e93;font-weight:400">\u203A</span></div>
  <svg style="position:absolute;left:358px;top:68px" width="28" height="18" viewBox="0 0 28 18"><rect x="1" y="2" width="17" height="14" rx="4" fill="none" stroke="#2397f9" stroke-width="2"/><path d="M20 7l6-3v10l-6-3z" fill="#2397f9"/></svg>`;
}
function build(){
  built = true;
  phone = document.getElementById('phone'); screen = document.getElementById('screen'); bezel = document.getElementById('bezel'); haze = document.getElementById('haze');
  screen.innerHTML = `<div id="list"></div><div id="header">${header()}</div><div id="island"></div>
   <div id="composer"><div style="position:absolute;left:14px;top:10px;width:34px;height:34px;border-radius:50%;background:#e9e9eb"><svg width="34" height="34"><path d="M17 10v14M10 17h14" stroke="#6d6d72" stroke-width="2.4" stroke-linecap="round"/></svg></div>
     <div style="position:absolute;left:56px;top:7px;width:330px;height:40px;border:1px solid #c9c9ce;border-radius:20px;box-sizing:border-box">
       <div id="ph" style="position:absolute;left:14px;top:9px;font-size:16px;color:#a2a2a8">iMessage</div><div id="typed" style="position:absolute;left:14px;top:9px;font-size:16px;color:#000;white-space:nowrap"></div>
       <svg id="mic" style="position:absolute;right:12px;top:10px" width="14" height="20" viewBox="0 0 14 20"><rect x="4" y="1" width="6" height="11" rx="3" fill="#a2a2a8"/><path d="M1.5 9a5.5 5.5 0 0 0 11 0M7 14.5V18" fill="none" stroke="#a2a2a8" stroke-width="1.6" stroke-linecap="round"/></svg>
       <div id="send" style="position:absolute;right:4px;top:4px;width:30px;height:30px;border-radius:50%;background:#2397f9;display:none"><svg width="30" height="30"><path d="M15 22V9M9.5 14.5 15 9l5.5 5.5" stroke="#fff" stroke-width="2.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg></div></div></div>
   <div id="kb"><div class="sug"><div>\u201CThe\u201D</div><div>the</div><div>to</div></div><div class="keys">${['qwertyuiop','asdfghjkl','zxcvbnm'].map((r,i)=>`<div class="kr" style="${i==1?'padding:0 16px':''}">${[...r].map(c=>`<div class="k">${c}</div>`).join('')}</div>`).join('')}</div></div>`;
  list = document.getElementById('list'); composer = document.getElementById('composer'); kb = document.getElementById('kb');
  typed = document.getElementById('typed'); sendBtn = document.getElementById('send');
  // stamp row + message rows, measured once
  const mk = (html, cls) => { const d = document.createElement('div'); d.className = 'row ' + (cls||''); d.style.visibility = 'hidden'; d.innerHTML = html; list.appendChild(d); return d; };
  stamp = mk(`<div style="width:100%"><b style="font-weight:600">iMessage</b><br>Today <b style="font-weight:600">12:01 AM</b></div>`, 'stamp');
  MSGS.forEach((m, i) => {
    const prev = MSGS[i-1], next = MSGS[i+1];
    const first = !prev || prev.who !== m.who, last = !next || next.who !== m.who;
    let html;
    if (m.sent) html = `<div class="bub ${last?'tail':''}">${m.text}</div>`;
    else html = (last ? avatarHTML(m.who) : `<div style="width:57px;flex:none"></div>`) +
      `<div class="col">${first?`<div class="name">${nameOf(m.who)}</div>`:''}<div class="bub ${last?'tail':''}">${m.text}</div></div>`;
    const el = mk(html, m.sent ? 'sent' : '');
    rows.push({ m, el, first });
  });
  let y = 4; stamp.h = stamp.offsetHeight; stamp.y = y; y += stamp.h + 4;
  rows.forEach((r, i) => { r.h = r.el.offsetHeight; y += r.first ? 9 : 2; r.y = y; y += r.h; r.bottom = y; });
  rows.forEach((r, i) => { r.sc = LIST_BOTTOM - r.bottom; });
  document.getElementById('ph');
}
function scrollAt(t){
  let sc = rows[0].sc, prev = rows[0].sc;
  for (let i = 0; i < rows.length; i++) {
    if (t >= rows[i].m.t) { const k = seg(t, rows[i].m.t, rows[i].m.t + 0.33, easeOutCubic); sc = lerp(i ? rows[i-1].sc : rows[0].sc + 0, rows[i].sc, k); if (i===0) sc = rows[0].sc; }
  }
  return sc;
}
// camera: returns {s, x, y} = phone's top-left on stage and scale
function camera(t, sc){
  const J = rows[0]; // anchor on Jake's bubble during the close-up
  if (t < 1.8) {
    const bwJ = J.el.querySelector('.bub').offsetWidth;
    const w = t < 0.79 ? lerp(1060, 1030, seg(t, 0, 0.79, easeInOutCubic)) : lerp(1030, 735, seg(t, 0.79, 1.27, easeInOutCubic));
    const s = w / bwJ * (t < 1.27 ? 1 : 1);
    const bx = lerp(1048, 872, seg(t, 0.79, 1.27, easeInOutCubic));
    const by = lerp(680, 490, seg(t, 0, 0.9, easeInOutCubic));
    // Jake bubble centre in phone-local px (bezel 12 + list position); the group is left-aligned at 57..(57+bw)
    const bw = J.el.querySelector('.bub').offsetWidth, bh = J.el.querySelector('.bub').offsetHeight;
    const lx = 12 + 57 + bw/2, ly = 12 + sc + J.bottom - bh/2;
    return { s, x: bx - lx*s, y: by - ly*s };
  }
  let s, top;
  if (t < 3.42) { s = lerp(2.23, 1.99, seg(t, 1.8, 2.25, easeOutCubic)); top = lerp(48, 86, seg(t, 1.8, 2.25, easeOutCubic)); }
  else {
    const k = seg(t, 3.42, 3.62, easeInOutCubic);
    s = lerp(1.99, 2.73, k) + 0.07 * seg(t, 3.62, 7.7);
    top = lerp(86, -590, k);
  }
  return { s, x: 960 - 213*s, y: top };
}
function renderAt(t){
  if (!built) build();
  const sc = scrollAt(t);
  list.style.transform = `translateY(${sc}px)`;
  // stamp
  stamp.el = stamp; stamp.style.visibility = 'visible'; stamp.style.top = stamp.y + 'px'; stamp.style.opacity = seg(t, 0.79, 1.27, easeOutCubic);
  rows.forEach(r => {
    const dt = t - r.m.t, e = r.el;
    e.style.top = r.y + 'px';
    if (dt < 0) { e.style.visibility = 'hidden'; return; }
    e.style.visibility = 'visible';
    const p = spring(dt);
    e.style.opacity = Math.min(1, dt / 0.12);
    e.style.transformOrigin = r.m.sent ? '100% 100%' : '0% 100%';
    e.style.transform = `scale(${0.6 + 0.4 * p})`;
  });
  // composer + keyboard fade in
  const cf = seg(t, 0.95, 1.10);
  composer.style.opacity = cf; kb.style.opacity = cf;
  const n = revealChars(TYPE.text, t, TYPE.t0, TYPE.text.length / (TYPE.t1 - TYPE.t0));
  const typing = t >= TYPE.t0 && t < 5.85;
  typed.textContent = typing ? TYPE.text.slice(0, n) : '';
  document.getElementById('ph').style.display = typing ? 'none' : 'block';
  document.getElementById('mic').style.display = typing ? 'none' : 'block';
  sendBtn.style.display = typing ? 'block' : 'none';
  // phone hardware
  bezel.style.opacity = seg(t, 0.82, 0.92);
  document.getElementById('island').style.opacity = seg(t, 0.82, 0.92);
  document.getElementById('status').style.opacity = seg(t, 0.82, 0.92);
  screen.style.borderRadius = (t < 0.82 ? 0 : 52) + 'px';
  haze.style.opacity = 1 - seg(t, 1.1, 1.8);
  const c = camera(t, sc);
  phone.style.transform = `translate(${c.x}px,${c.y}px) scale(${c.s})`;
}
window.renderAt = renderAt;
