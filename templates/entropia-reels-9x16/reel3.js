// Entropia City reel v3: a product story with the real UI, 1080x1920, 18 s, synced to the hits of "supervillain".
const BLK='#0a0a0b', PAP='#f4f1ea', INK='#0c0c0d', BLUE='#2f6fd0', BRT='#6aa2ff', CX=480, CORAL='#ff6b57';
const TOOLS=[['Tasks','#e8a200','tasks'],['Staff','#8e5bf0','staff'],['Payroll','#1f9d55','payroll'],['Orders','#ff6a3d','orders'],['Kiosk','#2397f9','kiosk'],['Invoices','#d44e8a','invoices'],['Marketing','#6aa2ff','marketing']];
const CT=[.29,.89,1.45,1.83,2.59,3.15,3.91];
const TAIL=[[5.07,'tools.'],[5.63,'logins.'],[6.21,'tabs.'],[6.79,'headaches.']];
const SCN=[0,.29,5.07,8.06,9.25,11.17,12.51,15.37,16.13,18];
const HITS=[.29,.89,1.45,1.83,2.59,3.15,3.91,5.07,5.63,6.21,6.79,8.06,9.25,11.17,12.51,13.09,13.73,14.11,15.37,16.13,17.27];
const ease=easeOutCubic, expo=x=>x>=1?1:1-Math.pow(2,-10*clamp01(x)), inOut=easeInOutCubic;
const stage=document.getElementById('stage'), fx=document.getElementById('fx'), bgEl=document.getElementById('bg'), flash=document.getElementById('flash'), grain=document.getElementById('grain');
const layer=document.createElement('div'); layer.style.cssText='position:absolute;left:60px;top:60px;width:1080px;height:1920px'; fx.appendChild(layer);
const pcs={}; let used=new Set(), t_=0;
function P(id){ if(!pcs[id]){const e=document.createElement('div');e.className='pc';e.style.display='none';layer.appendChild(e);pcs[id]=e} return pcs[id]}
function put(e,x,y,o={}){ e.style.display='block'; e.style.left=x+'px'; e.style.top=y+'px';
  e.style.transform=`translate(-50%,-50%) rotate(${o.rot??0}deg) scale(${o.sx??o.s??1},${o.sy??o.s??1})`;
  e.style.opacity=o.op??1; e.style.filter=(o.blur||0)>.1?`blur(${o.blur}px)`:'none'; if(o.z!=null) e.style.zIndex=o.z; used.add(e); return e }
function M(id,text,x,y,fs,color,cls,a,b,o={}){
  const dur=o.dur??.6, od=o.od??.32; if(t_<a-.001||(b!=null&&t_>=b+od)) return;
  let e=pcs[id]; if(!e){e=P(id); e.innerHTML=`<div style="overflow:hidden;padding:.1em .06em .22em"><div class="mi"></div></div>`}
  const mi=e.querySelector('.mi'); const key=text+cls+fs+color;
  if(e._h!==key){ mi.className='mi '+cls; mi.style.cssText=`font-size:${fs}px;color:${color};display:inline-block;white-space:nowrap`; mi.innerHTML=text; e._h=key; e.style.display='block'; e._w=e.offsetWidth }
  const ki=expo((t_-a)/dur), ko=b!=null?inOut((t_-b)/od):0;
  mi.style.transform=`translateY(${(1-ki)*112-ko*112}%)`;
  return put(e,x,y,{s:Math.min(1,(o.fit??840)/(e._w||1))*(o.s??1),op:o.op??1})
}
function T(id,html,css,x,y,o={}){ const e=P(id); if(e._h!==html+css){e.style.cssText+=';'+css;e.innerHTML=html;e._h=html+css} return put(e,x,y,o) }
function H(id,html,x,y,o={}){ const e=P(id); if(e._h!==html){e.innerHTML=html;e._h=html} return put(e,x,y,o) }
const IMG=(id,src,w,h,css='')=>{ const e=P(id); if(!e._i){e.innerHTML=`<img src="${src}" style="width:${w}px;height:${h}px;display:block;${css}">`;e._i=1} return e };

function renderAt(t){
  t_=t; used=new Set();
  const paper=(t>=8.06&&t<11.17)||(t>=15.37&&t<16.13);
  bgEl.style.background=paper?PAP:BLK;
  let si=0; for(let i=0;i<SCN.length-1;i++) if(t>=SCN[i]) si=i; const pr=clamp01((t-SCN[si])/(SCN[si+1]-SCN[si]));
  let punch=0; for(const h of HITS){const d=t-h; if(d>=0&&d<.3) punch=Math.max(punch,Math.exp(-d*14))}
  fx.style.transform=`scale(${1+.03*pr+.018*punch})`;
  flash.style.background='#fff'; flash.style.opacity=(t>=8.06&&t<8.4)?.9*Math.exp(-(t-8.06)*12):0;
  grain.style.opacity=paper?.12:.16; grain.style.backgroundPosition=`${(Math.floor(t*24)*97)%360}px ${(Math.floor(t*24)*53)%360}px`;

  // ===== A+B: the patchwork. one login card per hit, then they blur under "Seven ___"
  if(t<7.3){
    const blurK=clamp01((t-5.07)/1.2);
    TOOLS.forEach(([n,col,slug],i)=>{
      const a=CT[i]; if(t<a) return; const k=expo((t-a)/.55), side=i%2?1:-1;
      const x=CX+side*22+(1-k)*side*620, y=585+i*148, rot=side*1.4+(1-k)*side*5;
      const badge=2+((i*5)%7);
      const html=`<div style="width:700px;height:150px;border-radius:30px;background:#16171a;border:1.5px solid rgba(255,255,255,.1);box-shadow:0 24px 60px rgba(0,0,0,.55);display:flex;align-items:center;padding:0 34px;box-sizing:border-box;gap:28px"><div style="position:relative;width:86px;height:86px;border-radius:22px;background:${col};display:flex;align-items:center;justify-content:center;font:700 44px Inter,sans-serif;color:#0a0a0b">${n[0]}<span style="position:absolute;right:-12px;top:-12px;min-width:34px;height:34px;border-radius:17px;background:${CORAL};color:#fff;font:700 20px/34px Inter,sans-serif;text-align:center;padding:0 6px;box-sizing:border-box">${badge}</span></div><div style="flex:1"><div style="font:700 40px Inter,sans-serif;color:#fff;letter-spacing:-.01em">${n}</div><div style="font:400 21px 'JetBrains Mono',monospace;color:rgba(255,255,255,.45);margin-top:6px">${slug}-app.com/login</div></div><div style="font:700 25px Inter,sans-serif;color:#fff;background:rgba(255,255,255,.12);padding:16px 30px;border-radius:999px">Log in</div></div>`;
      const e=P('c'+i); if(e._h!==html){e.innerHTML=html;e._h=html}
      put(e,x,y,{rot,op:Math.min(1,k*2.5)*(1-.58*blurK),blur:blurK*7+(1-k)*6,s:1+.1*blurK,z:i});
    });
    if(t<5.07){
      M('a1','Your business today.',CX,310,100,'#fff','sf',.29,5.0,{dur:.6,od:.3,fit:800});
      const n=CT.filter(c=>t>=c).length;
      if(t>=.29) T('lab','SEPARATE LOGIN &nbsp;/&nbsp; '+String(n).padStart(2,'0'),`font-size:26px;color:${BRT};letter-spacing:.2em`,CX,415,{op:seg(t,.29,.55)*(1-seg(t,4.85,5.07))});
    }
  }
  if(t>=5.07&&t<7.3){
    M('ten','Seven',CX,810,300,'#fff','sf',5.07,7.2,{dur:.55,od:.25});
    TAIL.forEach(([a,w],i)=>{ const b=i<TAIL.length-1?TAIL[i+1][0]:7.2; M('tl'+i,w,CX,1130,250,i===3?BRT:'#fff','sf',a,b,{dur:.5,od:.26,fit:820}) });
  }
  if(t>=7.3&&t<8.06){ const L=P('hl2'); L.style.cssText+=';height:3px;background:#fff'; L.style.width=(expo((t-7.3)/.7)*760)+'px'; put(L,CX,960,{op:1}) }

  // ===== C: the drop. sphere on paper
  if(t>=8.06&&t<9.25){
    const sh=P('shd'); sh.style.cssText+=';width:440px;height:44px;border-radius:50%;background:rgba(0,0,0,.30);filter:blur(22px)'; put(sh,CX,1136,{op:seg(t,8.1,8.5)});
    const lg=IMG('sph','assets/logo.png',560,560); const kk=spring(clamp01((t-8.06)/.9),1.1);
    put(lg,CX,830+6*Math.sin(t*1.6),{s:(.72+.28*Math.max(0,kk)),rot:-6*(1-expo((t-8.06)/1.2))});
    M('wm','Entropia City',CX,1300,170,INK,'sf',8.3,9.25,{dur:.65,od:.3});
    T('wmm','ONE PLATFORM FOR THE WHOLE BUSINESS',`font-size:25px;color:${INK};letter-spacing:.2em`,CX,1430,{op:.6*seg(t,8.75,9.0)*(1-seg(t,9.1,9.25))});
  }
  // ===== D: the live console (real product UI)
  if(t>=9.25&&t<11.17){
    const k=expo((t-9.25)/.8), W=960, Hh=640, sc=1.17;
    M('d1','Every order.',CX,310,170,INK,'sf',9.25,11.05,{dur:.65,od:.3});
    M('d2','One screen.',CX,490,170,BLUE,'sf',9.4,11.05,{dur:.65,od:.3});
    const px=lerp(-250,-330,seg(t,9.5,11.1,inOut)), py=lerp(-8,-150,seg(t,9.7,11.1,inOut));
    const html=`<div style="width:${W}px;height:${Hh}px;border-radius:30px;overflow:hidden;position:relative;background:#fff;box-shadow:0 40px 90px rgba(10,20,40,.28),0 0 0 1.5px rgba(0,0,0,.08)"><img src="assets/ui/orders-console.jpg" style="position:absolute;left:${px}px;top:${py}px;width:${1280*sc}px;height:${720*sc}px;display:block"></div>`;
    const e=P('con'); if(e._h!==html||true){e.innerHTML=html} put(e,CX,1060+(1-k)*120,{op:Math.min(1,k*2),s:.9+.1*k});
    // incoming order toasts
    const toast=(id,a,y,title,sub,dot)=>{ const kk=easeOutBack(clamp01((t-a)/.35),1.6); if(t<a) return;
      H(id,`<div style="display:flex;align-items:center;gap:20px;background:#fff;border-radius:26px;padding:22px 32px 22px 24px;box-shadow:0 24px 60px rgba(10,20,40,.28),0 0 0 1.5px rgba(0,0,0,.06)"><span style="width:20px;height:20px;border-radius:50%;background:${dot};flex:none"></span><span><div style="font:700 31px Inter,sans-serif;color:${INK};letter-spacing:-.01em">${title}</div><div style="font:400 24px Inter,sans-serif;color:rgba(0,0,0,.55);margin-top:4px">${sub}</div></span></div>`,740,y,{s:Math.max(0,kk),op:Math.min(1,kk*3)}) };
    toast('t1',9.85,800,'New order #ENT24125','₹840 · paid on UPI',BLUE);
    toast('t2',10.35,935,'Kitchen ticket printed','Auto-sent to the kitchen','#1f9d55');
    T('d3','LIVE ORDERS &nbsp;·&nbsp; EVERY CHANNEL &nbsp;·&nbsp; ONE CONSOLE',`font-size:23px;color:${INK};letter-spacing:.16em`,CX,1475,{op:.65*seg(t,10.2,10.45)});
  }
  // ===== E: your channels (real customer app + kiosk)
  if(t>=11.17&&t<12.51){
    M('e1','Your channels.',CX,320,150,'#fff','sf',11.17,null,{dur:.6,fit:820});
    M('e2','Your guests.',CX,480,150,BRT,'sf',11.3,null,{dur:.6,fit:820});
    const kp=expo((t-11.25)/.7), kk=expo((t-11.4)/.7);
    // phone
    const ph=P('ph'); if(!ph._i){ph.innerHTML=`<div style="width:430px;height:760px;border-radius:58px;background:#1c1d20;padding:14px;box-sizing:border-box;box-shadow:0 40px 80px rgba(0,0,0,.6),0 0 0 2px rgba(255,255,255,.12)"><img src="assets/ui/customer-order.jpg" style="width:402px;height:732px;border-radius:46px;display:block;object-fit:cover;object-position:top"></div>`;ph._i=1}
    put(ph,350,1040+(1-kp)*260,{op:Math.min(1,kp*2),rot:-5+(1-kp)*6,s:1});
    // kiosk
    const ko=P('ko'); if(!ko._i){ko.innerHTML=`<img src="assets/ui/kiosk.png" style="width:520px;height:290px;border-radius:26px;display:block;object-fit:cover;box-shadow:0 30px 70px rgba(0,0,0,.6),0 0 0 2px rgba(255,255,255,.14)">`;ko._i=1}
    put(ko,650,1400+(1-kk)*220,{op:Math.min(1,kk*2),rot:4*(1-kk)+2});
    const chip=(id,txt,x,y,a)=>{ const c=easeOutBack(clamp01((t-a)/.28),1.8); if(t<a) return; H(id,`<div style="font:700 24px Inter,sans-serif;letter-spacing:.14em;color:#0a0a0b;background:#fff;padding:16px 28px;border-radius:999px;white-space:nowrap">${txt}</div>`,x,y,{s:Math.max(0,c)}) };
    chip('c1','YOUR APP',700,690,11.55); chip('c2','SELF-ORDER KIOSK',640,1230,11.7); chip('c3','WEBSITE',760,880,11.85); chip('c4','POS ON AN IPAD',790,1080,12.0);
  }
  // ===== F: keep your margin (₹1,00,000 example, 16-30% commission is the site's figure)
  if(t>=12.51&&t<15.37){
    M('f1','Keep your',CX,320,170,'#fff','sf',12.51,null,{dur:.65});
    M('f2','margin.',CX,500,190,BRT,'sf',13.09,null,{dur:.65});
    const bar=(id,y,label,a,fillCol,widthK,right)=>{
      T(id+'l',label,`font:400 25px "JetBrains Mono",monospace;color:rgba(255,255,255,.7);letter-spacing:.18em`,CX-0,y-92,{op:seg(t,a,a+.2)});
      const k=expo((t-a)/.6); const e=P(id);
      const html=`<div style="position:relative;width:800px;height:120px;border-radius:30px;background:rgba(255,255,255,.1);overflow:hidden"><div style="position:absolute;left:0;top:0;height:100%;width:${800*widthK*k}px;background:${fillCol}"></div>${right}</div>`;
      e.innerHTML=html; put(e,CX,y,{op:Math.min(1,k*3)}) };
    // marketplace bar: 100% then the 25% slice is cut away at 14.11
    const cut=expo((t-14.11)/.5), slice=t>=13.73?expo((t-13.73)/.4):0;
    const eM=P('mk'); { const k=expo((t-13.09)/.6);
      T('mkl','ON A MARKETPLACE',`font:400 25px "JetBrains Mono",monospace;color:rgba(255,255,255,.7);letter-spacing:.18em`,CX,830,{op:seg(t,13.09,13.3)});
      const html=`<div style="position:relative;width:800px;height:120px;border-radius:30px;background:rgba(255,255,255,.08);overflow:hidden"><div style="position:absolute;left:0;top:0;height:100%;width:${600*k}px;background:#fff"></div></div>`; eM.innerHTML=html; put(eM,CX,930,{op:Math.min(1,k*3)});
      // coral commission slice, drops away
      if(t>=13.73){ const sl=P('sl'); sl.innerHTML=`<div style="width:200px;height:120px;border-radius:0 30px 30px 0;background:${CORAL};display:flex;align-items:center;justify-content:center;font:700 44px Inter,sans-serif;color:#fff">25%</div>`; put(sl,CX+300,930+cut*340,{op:slice*(1-cut),rot:cut*14,s:1}); }
      T('mkv',`<span style="font:700 70px Inter,sans-serif;color:#fff">${t<14.11?'₹1,00,000':'₹75,000'}</span><span style="font:400 24px 'JetBrains Mono',monospace;color:rgba(255,255,255,.55);margin-left:16px">${t<14.11?'IN ORDERS':'YOU KEEP'}</span>`,'',CX,1060,{op:seg(t,13.4,13.6)});
    }
    // entropia bar fills full
    { const a=14.11, k=expo((t-a)/.6); T('enl','ON ENTROPIA CITY',`font:400 25px "JetBrains Mono",monospace;color:${BRT};letter-spacing:.18em`,CX,1230,{op:seg(t,a,a+.2)});
      const e=P('en'); e.innerHTML=`<div style="position:relative;width:800px;height:120px;border-radius:30px;background:rgba(255,255,255,.08);overflow:hidden"><div style="position:absolute;left:0;top:0;height:100%;width:${800*k}px;background:${BRT};display:flex;align-items:center;justify-content:flex-end;padding-right:36px;box-sizing:border-box;font:700 40px Inter,sans-serif;color:#0a0a0b;white-space:nowrap">${k>.6?'0% commission':''}</div></div>`; put(e,CX,1330,{op:Math.min(1,k*3)});
      T('env',`<span style="font:700 70px Inter,sans-serif;color:#fff">₹1,00,000</span><span style="font:400 24px 'JetBrains Mono',monospace;color:${BRT};margin-left:16px">YOU KEEP</span>`,'',CX,1460,{op:seg(t,a+.35,a+.55)}); }
    T('fn','EXAMPLE · TYPICAL MARKETPLACE COMMISSION 16–30%',`font:400 21px "JetBrains Mono",monospace;color:rgba(255,255,255,.5);letter-spacing:.14em`,CX,1560,{op:seg(t,14.6,14.85)});
  }
  // ===== G: sign up steps
  if(t>=15.37&&t<16.13){
    M('g1','Sign up.',CX,420,230,INK,'sf',15.37,null,{dur:.55});
    [['01','Create your account'],['02','Pick your industry'],['03','Run the business']].forEach(([n,s],i)=>{
      const a=15.42+i*.1, k=expo((t-a)/.4); if(t<a) return;
      H('g'+(i+2),`<div style="width:800px;height:140px;border-radius:30px;background:#fff;box-shadow:0 20px 50px rgba(30,30,30,.14),0 0 0 1.5px rgba(0,0,0,.06);display:flex;align-items:center;padding:0 40px;box-sizing:border-box;gap:30px"><span style="font:400 30px 'JetBrains Mono',monospace;color:${BLUE};letter-spacing:.1em">${n}</span><span style="font:700 44px Inter,sans-serif;color:${INK};letter-spacing:-.01em;flex:1">${s}</span><span style="width:52px;height:52px;border-radius:50%;background:${BLUE};display:flex;align-items:center;justify-content:center"><svg width="28" height="28" viewBox="0 0 30 30"><path d="M6 16 L13 23 L25 8" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></svg></span></div>`,CX,820+i*190+(1-k)*60,{op:k});
    });
    T('g5','NO SALES CALL &nbsp;·&nbsp; NO DEMO',`font-size:25px;color:${INK};letter-spacing:.2em`,CX,1470,{op:.65*seg(t,15.7,15.9)});
  }
  // ===== H: end card
  if(t>=16.13){
    const k=t-16.13, pulse=Math.exp(-Math.max(0,t-17.27)*5)*(t>=17.27?1:0);
    const g=P('glow'); g.style.cssText+=';width:1000px;height:1000px;border-radius:50%;background:radial-gradient(closest-side,rgba(106,162,255,.42),rgba(106,162,255,0))'; put(g,CX,640,{op:seg(t,16.13,16.7)*(.85+.4*pulse),s:1+.05*Math.sin(t*2)+.1*pulse});
    const lg=IMG('sph2','assets/logo.png',400,400); put(lg,CX,640,{s:Math.max(0,spring(clamp01(k/.8),1.1))*(1+.05*pulse),rot:-8*(1-expo(k/1.2))});
    M('e1b','Entropia City',CX,1000,160,'#fff','sf',16.35,null,{dur:.65});
    T('tag','One platform for the whole business.',`font:italic 400 46px "Instrument Serif",serif;color:${BRT}`,CX,1110,{op:seg(t,16.7,16.95)});
    const kp=easeOutBack(clamp01((t-16.75)/.35),1.5);
    const pe=P('pill'); if(!pe._i){pe.style.cssText+=';font:700 40px Inter,sans-serif;color:#0a0a0b;background:#fff;padding:28px 60px;border-radius:999px;letter-spacing:-.01em';pe.innerHTML='Get started free';pe._i=1}
    put(pe,CX,1260,{s:Math.max(0,kp)});
    T('url','entropiacity.com',`font:400 32px "JetBrains Mono",monospace;color:#fff;letter-spacing:.06em`,CX,1390,{op:.8*seg(t,17.0,17.25)});
  }
  for(const k in pcs){ const e=pcs[k]; if(!used.has(e)) e.style.display='none' }
}
window.renderAt=renderAt;
