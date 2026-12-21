// Entropia City reel v2 (premium cut), 1080x1920, 18 s, synced to the hits of "supervillain".
const BLK='#0a0a0b', PAP='#f4f1ea', INK='#0c0c0d', BLUE='#2f6fd0', BRT='#6aa2ff', CX=480;
const FLIP=[[.29,'Tasks'],[.89,'Staff'],[1.45,'Payroll'],[1.83,'Orders'],[2.59,'Kiosk'],[3.15,'Invoices'],[3.91,'Marketing']];
const TAIL=[[5.07,'tools.'],[5.63,'logins.'],[6.21,'tabs.'],[6.79,'headaches.']];
const NAMES=['Tasks','Staff','Payroll','Orders','Kiosk','POS','Store','Website','Invoicing','Marketing'];
const SCN=[0,.29,5.07,8.06,9.25,11.17,12.51,15.37,16.13,18];      // camera-push scenes
const HITS=[.29,.89,1.45,1.83,2.59,3.15,3.91,5.07,5.63,6.21,6.79,8.06,9.25,11.17,12.51,13.09,13.73,14.11,15.37,16.13,17.27];
const ease=easeOutCubic, expo=x=>x>=1?1:1-Math.pow(2,-10*clamp01(x)), inOut=easeInOutCubic;
const stage=document.getElementById('stage'), fx=document.getElementById('fx'), bgEl=document.getElementById('bg'), flash=document.getElementById('flash'), grain=document.getElementById('grain');
const layer=document.createElement('div'); layer.style.cssText='position:absolute;left:60px;top:60px;width:1080px;height:1920px'; fx.appendChild(layer);
const pcs={}; let used=new Set();
function P(id){ if(!pcs[id]){const e=document.createElement('div');e.className='pc';e.style.display='none';layer.appendChild(e);pcs[id]=e} return pcs[id]}
function put(e,x,y,o={}){ e.style.display='block'; e.style.left=x+'px'; e.style.top=y+'px';
  e.style.transform=`translate(-50%,-50%) rotate(${o.rot??0}deg) scale(${o.sx??o.s??1},${o.sy??o.s??1})`;
  e.style.opacity=o.op??1; e.style.filter=(o.blur||0)>.1?`blur(${o.blur}px)`:'none'; used.add(e); return e }
// masked line reveal: text slides up out of a clipping line; leaves upward
function M(id,text,x,y,fs,color,cls,a,b,o={}){
  const dur=o.dur??.6, od=o.od??.32; if(t_<a-.001||(b!=null&&t_>=b+od)) return;
  let e=pcs[id]; if(!e){e=P(id); e.innerHTML=`<div class="mk" style="overflow:hidden;padding:.1em .06em .22em"><div class="mi"></div></div>`}
  const mi=e.querySelector('.mi'); if(e._h!==text+cls+fs+color){ mi.className='mi '+cls; mi.style.cssText=`font-size:${fs}px;color:${color};display:inline-block;white-space:nowrap`; mi.innerHTML=text; e._h=text+cls+fs+color; e.style.display='block'; e._w=e.offsetWidth }
  const ki=expo((t_-a)/dur), ko=b!=null?inOut((t_-b)/od):0;
  mi.style.transform=`translateY(${(1-ki)*112-ko*112}%)`;
  const s=Math.min(1,(o.fit??840)/(e._w||1))*(o.s??1);
  return put(e,x,y,{s,op:o.op??1})
}
function T(id,html,css,x,y,o={}){ const e=P(id); if(e._h!==html+css){e.style.cssText+=';'+css;e.innerHTML=html;e._h=html+css} return put(e,x,y,o) }
let t_=0;
function renderAt(t){
  t_=t; used=new Set();
  // palette by scene
  const paper=(t>=8.06&&t<11.17)||(t>=15.37&&t<16.13);
  bgEl.style.background=paper?PAP:BLK;
  const ink=paper?INK:'#fff', acc=paper?BLUE:BRT;
  // restrained camera: slow push per scene + a tiny punch on each hit
  let si=0; for(let i=0;i<SCN.length-1;i++) if(t>=SCN[i]) si=i; const pr=clamp01((t-SCN[si])/(SCN[si+1]-SCN[si]));
  let punch=0; for(const h of HITS){const d=t-h; if(d>=0&&d<.3) punch=Math.max(punch,Math.exp(-d*14))}
  fx.style.transform=`scale(${1+.035*pr+.022*punch})`;
  const fl=(t>=8.06&&t<8.4)?.9*Math.exp(-(t-8.06)*12):0; flash.style.background='#fff'; flash.style.opacity=fl;
  grain.style.opacity=paper?.14:.18; grain.style.backgroundPosition=`${(Math.floor(t*24)*97)%360}px ${(Math.floor(t*24)*53)%360}px`;

  // ---------- A: one tool per hit (0.29 – 5.07)
  if(t<5.07){
    FLIP.forEach(([a,w],i)=>{ const b=i<FLIP.length-1?FLIP[i+1][0]:5.07; M('f'+i,w,CX,900,230,'#fff','sf',a,b,{dur:.5,od:.26,fit:800}) });
    if(t>=.29){ const n=FLIP.filter(f=>t>=f[0]).length; T('lab','SEPARATE LOGIN &nbsp;/&nbsp; '+String(n).padStart(2,'0'),`font-size:27px;color:${BRT};letter-spacing:.2em`,CX,330,{op:seg(t,.29,.55)*(1-seg(t,4.85,5.07))}); put(P('lab'),CX,330,{op:seg(t,.29,.55)*(1-seg(t,4.85,5.07))}); }
    // hairline progress, fills as tools stack up
    const L=P('hl'); L.style.cssText+=';height:2px;background:#fff;opacity:.5'; L.style.width=(seg(t,.29,5.07)*600)+'px'; put(L,CX,1240,{op:t>=.29?.5*(1-seg(t,4.85,5.07)):0});
  }
  // ---------- B: "Ten ___" (5.07 – 7.3)
  if(t>=5.07&&t<7.3){
    M('ten','Ten',CX,780,300,'#fff','sf',5.07,7.2,{dur:.55,od:.25});
    TAIL.forEach(([a,w],i)=>{ const b=i<TAIL.length-1?TAIL[i+1][0]:7.2; M('tl'+i,w,CX,1080,250,i===3?BRT:'#fff','sf',a,b,{dur:.5,od:.26,fit:820}) });
  }
  // ---------- hole: a hairline draws in silence (7.3 – 8.06)
  if(t>=7.3&&t<8.06){ const L=P('hl2'); L.style.cssText+=';height:3px;background:#fff'; L.style.width=(expo((t-7.3)/.7)*760)+'px'; put(L,CX,960,{op:1}) }

  // ---------- C: the drop: sphere hero on paper (8.06 – 9.25) → headline (9.25 – 11.17)
  if(t>=8.06&&t<11.17){
    const mv=inOut((t-9.25)/.6), sz=lerp(560,230,mv), cy=lerp(830,520,mv);
    const sh=P('shd'); sh.style.cssText+=';width:440px;height:44px;border-radius:50%;background:rgba(0,0,0,.30);filter:blur(22px)';
    put(sh,CX,cy+sz*.5+34,{op:seg(t,8.1,8.5),s:sz/560});
    const lg=P('sph'); if(!lg._i){lg.innerHTML='<img src="assets/logo.png" style="width:560px;height:560px;display:block">';lg._i=1}
    const kk=spring(clamp01((t-8.06)/.9),1.1); put(lg,CX,cy+6*Math.sin(t*1.6),{s:(sz/560)*(.72+.28*Math.max(0,kk))*(t>=8.06?1:0),rot:-6*(1-expo((t-8.06)/1.2))});
    M('wm','Entropia City',CX,1290,170,INK,'sf',8.3,9.25,{dur:.65,od:.3});
    T('wmm','ONE PLATFORM FOR THE WHOLE BUSINESS',`font-size:25px;color:${INK};letter-spacing:.2em`,CX,1420,{op:.6*seg(t,8.75,9.0)*(1-seg(t,9.1,9.25))});
    M('h1','Run it all',CX,1010,215,INK,'sf',9.25,11.1,{dur:.65,od:.3});
    M('h2','from one place.',CX,1250,200,BLUE,'sf',9.4,11.1,{dur:.65,od:.3,fit:820});
    T('h3','TASKS &nbsp;·&nbsp; STAFF &nbsp;·&nbsp; PAYROLL &nbsp;·&nbsp; ORDERS &nbsp;·&nbsp; KIOSK &nbsp;·&nbsp; POS',`font-size:23px;color:${INK};letter-spacing:.16em`,CX,1470,{op:.65*seg(t,10.0,10.25)*(1-seg(t,11.0,11.17))});
  }
  // ---------- D: ten names, ordered (11.17 – 12.51)
  if(t>=11.17&&t<12.51){
    T('d0','10 TOOLS &nbsp;→&nbsp; 1 PLATFORM',`font-size:30px;color:${BRT};letter-spacing:.2em`,CX,400,{op:seg(t,11.17,11.4)});
    NAMES.forEach((n,i)=>{ const col=i%2,row=(i/2)|0, x=CX+(col?218:-218), y=620+row*190, a=11.17+i*.035, k=expo((t-a)/.45);
      const tc=11.32+i*.085, tk=easeOutBack(clamp01((t-tc)/.22),1.8);
      const e=P('r'+i); const html=`<div style="width:400px;height:120px;border-top:2px solid rgba(255,255,255,.35);display:flex;align-items:flex-start;justify-content:space-between;padding-top:30px;box-sizing:border-box"><span style="font:700 46px Inter,sans-serif;color:#fff;letter-spacing:-.01em">${n}</span><span style="width:46px;height:46px;border-radius:50%;background:${BRT};display:flex;align-items:center;justify-content:center;transform:scale(${tk});opacity:${Math.min(1,tk*3)}"><svg width="26" height="26" viewBox="0 0 30 30"><path d="M6 16 L13 23 L25 8" fill="none" stroke="#0a0a0b" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></svg></span></div>`;
      if(e._h!==html){e.innerHTML=html;e._h=html} put(e,x,y+(1-k)*40,{op:k}) });
  }
  // ---------- E: one login (12.51 – 15.37)
  if(t>=12.51&&t<15.37){
    M('o1','One',CX,720,360,'#fff','sf',12.51,null,{dur:.7});
    M('o2','login.',CX,1060,330,BRT,'sf',13.09,null,{dur:.7,fit:800});
    T('o3','NO DEMO &nbsp;·&nbsp; NO SALES CALL',`font-size:27px;color:#fff;letter-spacing:.22em`,CX,1330,{op:.75*seg(t,13.73,13.95)});
    M('o4','sign up yourself.',CX,1440,84,'#fff','sf',14.11,null,{dur:.6,fit:700,op:.9});
  }
  // ---------- F: free (15.37 – 16.13)
  if(t>=15.37&&t<16.13){
    M('p1','Free',CX,800,430,INK,'sf',15.37,null,{dur:.55});
    M('p2','to start.',CX,1130,190,BLUE,'sf',15.5,null,{dur:.55});
    T('p3','POS &nbsp;·&nbsp; STORE &nbsp;·&nbsp; INVOICING &nbsp;·&nbsp; BOOKING',`font-size:24px;color:${INK};letter-spacing:.2em`,CX,1310,{op:.7*seg(t,15.75,15.95)});
  }
  // ---------- G: end card (16.13 – 18)
  if(t>=16.13){
    const k=t-16.13, pulse=Math.exp(-Math.max(0,t-17.27)*5)*(t>=17.27?1:0);
    const g=P('glow'); g.style.cssText+=';width:1000px;height:1000px;border-radius:50%;background:radial-gradient(closest-side,rgba(106,162,255,.42),rgba(106,162,255,0))'; put(g,CX,640,{op:seg(t,16.13,16.7)*(.85+.4*pulse),s:1+.05*Math.sin(t*2)+.1*pulse});
    const lg=P('sph2'); if(!lg._i){lg.innerHTML='<img src="assets/logo.png" style="width:400px;height:400px;display:block">';lg._i=1}
    put(lg,CX,640,{s:Math.max(0,spring(clamp01(k/.8),1.1))*(1+.05*pulse),rot:-8*(1-expo(k/1.2))});
    M('e1','Entropia City',CX,1000,160,'#fff','sf',16.35,null,{dur:.65});
    const kp=easeOutBack(clamp01((t-16.75)/.35),1.5);
    const pe=P('pill'); if(!pe._i){pe.style.cssText+=';font:700 40px Inter,sans-serif;color:#0a0a0b;background:#fff;padding:28px 60px;border-radius:999px;letter-spacing:-.01em';pe.innerHTML='Get started free';pe._i=1}
    put(pe,CX,1220,{s:Math.max(0,kp)});
    T('url','entropiacity.com',`font:400 32px "JetBrains Mono",monospace;color:#fff;letter-spacing:.06em`,CX,1360,{op:.8*seg(t,17.0,17.25)});
  }
  for(const k in pcs){ const e=pcs[k]; if(!used.has(e)) e.style.display='none' }
}
window.renderAt=renderAt;
