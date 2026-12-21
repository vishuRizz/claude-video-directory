// ChatPhone: an iMessage-style phone whose frame is a pure function of t.
const FACE = { aarav:'assets/avatars/man_3d_default.png', meera:'assets/avatars/woman_3d_default.png', rohan:'assets/avatars/man_3d_medium-dark.png' };
const FBG = { aarav:'#cfe9cb', meera:'#f7d8cf', rohan:'#d3d4ec' };
const BRAND = 'Experience My India';
function statusBar(){
  return `<div style="position:absolute;left:46px;top:18px;font:600 17.5px Inter;letter-spacing:-.2px">12:02</div>
  <svg style="position:absolute;left:302px;top:21px" width="80" height="14" viewBox="0 0 80 14"><g fill="#000"><rect x="0" y="8" width="3.2" height="5" rx="1"/><rect x="5" y="5.5" width="3.2" height="7.5" rx="1"/><rect x="10" y="3" width="3.2" height="10" rx="1"/><rect x="15" y="0" width="3.2" height="13" rx="1"/></g>
  <path d="M30 5a11 11 0 0 1 15 0M32.6 8a7.3 7.3 0 0 1 9.8 0" fill="none" stroke="#000" stroke-width="2" stroke-linecap="round"/><circle cx="37.5" cy="11.5" r="1.8" fill="#000"/>
  <rect x="52" y="1" width="25" height="12" rx="3.6" fill="none" stroke="#000" stroke-opacity=".4"/><rect x="53.6" y="2.6" width="19" height="8.8" rx="2.2" fill="#000"/></svg>`;
}
function ChatPhone(cfg){
  const root = document.createElement('div'); root.className = 'phone'; root.style.visibility = 'hidden';
  const hdr = cfg.group
    ? `<div style="position:absolute;left:176px;top:58px;width:50px;height:50px;border-radius:50%;background:#e4e5e8;overflow:hidden">
        <img src="${FACE.aarav}" style="position:absolute;left:3px;top:3px;width:24px"><img src="${FACE.meera}" style="position:absolute;left:23px;top:4px;width:24px"><img src="${FACE.rohan}" style="position:absolute;left:13px;top:24px;width:24px"></div>
       <div style="position:absolute;left:0;width:402px;top:112px;text-align:center;font:700 12.5px Inter">${cfg.title} <span style="color:#8e8e93;font-weight:400">\u203A</span></div>`
    : `<div style="position:absolute;left:177px;top:58px;width:48px;height:48px;border-radius:50%;background:#fff;box-shadow:inset 0 0 0 .8px rgba(0,0,0,.2);display:flex;align-items:center;justify-content:center"><img src="assets/logo.png" style="width:62%"></div>
       <div style="position:absolute;left:0;width:402px;top:112px;text-align:center;font:700 12.5px Inter">${BRAND} <span style="color:#8e8e93;font-weight:400">\u203A</span></div>`;
  root.innerHTML = `<div class="bezel"></div><div class="screen"><div class="list"></div>
   <div class="header"><div class="st">${statusBar()}</div>
    <svg style="position:absolute;left:18px;top:64px" width="12" height="20" viewBox="0 0 12 20"><path d="M10 2 2 10l8 8" fill="none" stroke="#2397f9" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>
    ${hdr}
    <svg style="position:absolute;left:358px;top:68px" width="28" height="18" viewBox="0 0 28 18"><rect x="1" y="2" width="17" height="14" rx="4" fill="none" stroke="#2397f9" stroke-width="2"/><path d="M20 7l6-3v10l-6-3z" fill="#2397f9"/></svg></div>
   <div class="island"></div>
   <div class="composer" style="top:${cfg.composerTop}px"><div style="position:absolute;left:14px;top:10px;width:34px;height:34px;border-radius:50%;background:#e9e9eb"><svg width="34" height="34"><path d="M17 10v14M10 17h14" stroke="#6d6d72" stroke-width="2.4" stroke-linecap="round"/></svg></div>
     <div style="position:absolute;left:56px;top:7px;width:330px;height:40px;border:1px solid #c9c9ce;border-radius:20px;box-sizing:border-box">
       <div class="ph" style="position:absolute;left:14px;top:9px;font-size:16px;color:#a2a2a8">iMessage</div><div class="typed" style="position:absolute;left:14px;top:9px;font-size:16px;color:#000;white-space:nowrap"></div>
       <svg class="mic" style="position:absolute;right:12px;top:10px" width="14" height="20" viewBox="0 0 14 20"><rect x="4" y="1" width="6" height="11" rx="3" fill="#a2a2a8"/><path d="M1.5 9a5.5 5.5 0 0 0 11 0M7 14.5V18" fill="none" stroke="#a2a2a8" stroke-width="1.6" stroke-linecap="round"/></svg>
       <div class="send" style="position:absolute;right:4px;top:4px;width:30px;height:30px;border-radius:50%;background:#2397f9;display:none"><svg width="30" height="30"><path d="M15 22V9M9.5 14.5 15 9l5.5 5.5" stroke="#fff" stroke-width="2.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg></div></div></div>
   ${cfg.kb ? `<div class="kb"><div class="sug"><div>\u201CThe\u201D</div><div>the</div><div>to</div></div><div class="keys">${['qwertyuiop','asdfghjkl','zxcvbnm'].map((r,i)=>`<div class="kr" style="${i==1?'padding:0 16px':''}">${[...r].map(c=>`<div class="k">${c}</div>`).join('')}</div>`).join('')}</div></div>` : ''}</div>`;
  document.getElementById('stage').appendChild(root);
  const $ = s => root.querySelector(s);
  const list = $('.list'), screen = $('.screen'), bezel = $('.bezel'), island = $('.island'), st = $('.st'), header = $('.header'), composer = $('.composer'), kb = $('.kb'), typed = $('.typed'), send = $('.send'), ph = $('.ph'), mic = $('.mic');
  const mk = (html, cls) => { const d = document.createElement('div'); d.className = 'row ' + (cls || ''); d.innerHTML = html; list.appendChild(d); return d; };
  const avatar = w => w === 'brand' ? `<div class="av brand"><img src="assets/logo.png"></div>` : `<div class="av" style="background:${FBG[w]}"><img src="${FACE[w]}"></div>`;
  const DN = { aarav: 'Arjun', meera: 'Naina', rohan: 'Kabir' }; const nm = w => w === 'brand' ? BRAND : DN[w];
  const stamp = mk(`<div style="width:100%">${cfg.stamp}</div>`, 'stamp');
  const rows = cfg.msgs.map((m, i) => {
    const prev = cfg.msgs[i-1], next = cfg.msgs[i+1];
    const first = !prev || prev.who !== m.who, last = !next || next.who !== m.who;
    let html;
    if (m.sent) html = `<div class="bub ${last?'tail':''}">${m.text}</div>`;
    else if (cfg.group) html = (last ? avatar(m.who) : `<div style="width:57px;flex:none"></div>`) + `<div class="col">${first?`<div class="name">${nm(m.who)}</div>`:''}<div class="bub ${last?'tail':''}">${m.text}</div></div>`;
    else html = `<div style="width:20px;flex:none"></div><div class="bub ${last?'tail':''}">${m.text}</div>`;
    return { m, el: mk(html, m.sent ? 'sent' : ''), first };
  });
  let y = cfg.listMode === 'top' ? 142 : 4; stamp.h = stamp.offsetHeight; stamp.y = y; y += stamp.h + 4;
  rows.forEach(r => { r.h = r.el.offsetHeight; { const bb = r.el.querySelector('.bub'); r.bw = bb.offsetWidth; r.bh = bb.offsetHeight; r.bl = bb.offsetLeft; } y += (cfg.group ? (r.first ? 9 : 2) : (r.first ? 9 : 2)); r.y = y; y += r.h; r.bottom = y; r.sc = cfg.listBottom - r.bottom; });
  const P = {
    root, rows, stamp,
    scrollAt(t){
      if (cfg.listMode === 'top') return 0;
      let sc = rows[0].sc;
      for (let i = 1; i < rows.length; i++) if (t >= rows[i].m.t) sc = lerp(rows[i-1].sc, rows[i].sc, seg(t, rows[i].m.t, rows[i].m.t + 0.33, easeOutCubic));
      return sc;
    },
    bubbleOf: i => rows[i].el.querySelector('.bub'),
    render(t, cam){
      if (!cam) { root.style.display = 'none'; return; }
      root.style.display = 'block'; root.style.visibility = 'visible';
      const sc = P.scrollAt(t); P.sc = sc;
      list.style.transform = `translateY(${sc}px)`;
      stamp.style.top = stamp.y + 'px'; stamp.style.opacity = seg(t, cfg.stampT[0], cfg.stampT[1], easeOutCubic);
      rows.forEach(r => {
        const dt = t - r.m.t, e = r.el; e.style.top = r.y + 'px';
        if (dt < 0) { e.style.visibility = 'hidden'; return; }
        e.style.visibility = 'visible';
        // a bubble only appears once it has risen clear of the composer (no peeking out from behind it)
        const clear = cfg.listMode === 'top' ? 1 : easeOutCubic(clamp01((cfg.composerTop - 2 - (r.y + sc)) / r.h));
        e.style.opacity = Math.min(1, dt / 0.12) * clear;
        e.style.transformOrigin = r.m.sent ? '100% 100%' : '0% 100%';
        e.style.transform = `scale(${0.6 + 0.4 * spring(dt)})`;
      });
      const hw = seg(t, cfg.hwT[0], cfg.hwT[1]);
      bezel.style.opacity = hw; island.style.opacity = hw; st.style.opacity = hw; header.style.opacity = hw;
      screen.style.borderRadius = (hw > 0 ? 52 : 0) + 'px';
      const cf = seg(t, cfg.composerT[0], cfg.composerT[1]);
      composer.style.opacity = cf; if (kb) kb.style.opacity = cf;
      let typing = false;
      if (cfg.typing) {
        const T = cfg.typing, n = revealChars(T.text, t, T.t0, T.text.length / (T.t1 - T.t0));
        typing = t >= T.t0 && t < T.send; typed.textContent = typing ? T.text.slice(0, n) : '';
      }
      ph.style.display = typing ? 'none' : 'block'; mic.style.display = typing ? 'none' : 'block'; send.style.display = typing ? 'block' : 'none';
      root.style.transform = `translate(${cam.x}px,${cam.y}px) scale(${cam.s})`;
    }
  };
  return P;
}
