// Entropia City reel, 1080x1920, 16.6 s. Every frame is a pure function of t.
const BLUE='#2D6CB5', BRT='#4d8dff', PAPER='#efe8dc', INK='#111', BLACK='#0b0b0b';
const BEAT=0.5525, B0=8.06, bt=k=>B0+BEAT*k, CX=480;
const WORDS=['TASKS','STAFF','PAYROLL','ORDERS','KIOSK','POS','STORE','WEBSITE','INVOICES','MARKETING'];
const SC=[{t:0,c:BLACK},{t:4.74,c:PAPER},{t:7.467,c:BLACK},{t:8.06,c:BLUE},{t:bt(4),c:BLACK},{t:bt(6),c:BLUE},{t:bt(8),c:PAPER,wipe:.28},{t:bt(10),c:BLACK}];
const HITS=[[4.74,16],[5.3,11],[5.85,11],[6.4,12],[8.06,28],[bt(4),22],[bt(6),26],[bt(7),16],[bt(8),14],[bt(9),10],[bt(10),14]];
const FLASH=[[8.06,.95],[bt(4),.5],[bt(6),.55],[bt(10),.4]];
const ease=easeOutCubic, expo=x=>x>=1?1:1-Math.pow(2,-10*clamp01(x));
const H=(i,s=0)=>{const x=Math.sin(i*127.1+s*311.7)*43758.5453;return x-Math.floor(x)};
const stage=document.getElementById('stage'), fx=document.getElementById('fx'), bgEl=document.getElementById('bg'), flash=document.getElementById('flash'), grain=document.getElementById('grain');
const wipeEl=document.createElement('div'); wipeEl.style.cssText='position:absolute;left:0;width:1080px;bottom:0'; stage.insertBefore(wipeEl,fx);
const chaos=document.createElement('div'); chaos.style.cssText='position:absolute;left:60px;top:60px;width:1080px;height:1920px'; fx.appendChild(chaos);
const front=document.createElement('div'); front.style.cssText='position:absolute;left:60px;top:60px;width:1080px;height:1920px'; fx.appendChild(front);
const turb=document.querySelector('#liquid feTurbulence'), disp=document.querySelector('#liquid feDisplacementMap');
const pcs={}; let used=new Set();
function P(id,parent=front,cls='pc'){ if(!pcs[id]){const e=document.createElement('div');e.className=cls;e.style.display='none';parent.appendChild(e);pcs[id]=e} return pcs[id]}
function put(e,x,y,o={}){ const s=o.s??1, r=o.rot??0, op=o.op??1, bl=o.blur??0;
  e.style.display='block'; e.style.left=x+'px'; e.style.top=y+'px';
  e.style.transform=`translate(-50%,-50%) rotate(${r}deg) scale(${o.sx??s},${o.sy??s})`;
  e.style.opacity=op; e.style.filter=bl>0.1?`blur(${bl}px)`:'none'; used.add(e); return e }
// clean letter-rise text engine (same feel as the other films)
function letters(str,t,t0,T,mode='in'){ const n=str.length; let h='';
  for(let i=0;i<n;i++){ const a=t0+i*T/n; let k;
    if(mode==='in') k=expo((t-a)/0.34); else k=1-ease((t-a)/0.16);
    const ch=str[i]===' '?'&nbsp;':str[i];
    h+=`<span style="display:inline-block;transform:translateY(${(1-k)*(mode==='in'?.34:-.34)}em);opacity:${k};filter:blur(${(1-k)*6}px)">${ch}</span>`}
  return h }
const cur=(t,a,b)=>t<a?'hid':t<b?'in':'out';
function txt(id,cls,html,css,x,y,o){ const e=P(id); e.className='pc '+cls; e.style.cssText+=';'+css; if(e._h!==html){e.innerHTML=html;e._h=html} return put(e,x,y,o) }
const tk=(id,cls,s,fs,col,x,y,t,t0,T,t1,o={})=>{ if(t<t0||t>=t1+.3) return; const out=t>=t1; const h=letters(s,t,t0,T,out?'out':'in'); // out: roll away
  txt(id,cls,out?letters(s,t,t1,.3,'out'):h,`font-size:${fs}px;color:${col}`,x,y,o) };

// chaos poses
function chaosPose(i,t){ const w=i%10, g=i<10?0:1; const x=130+H(i,1)*700, y=560+H(i,2)*950, r=(H(i,3)-.5)*80, sz=(g?110:80)+H(i,4)*(g?130:110);
  const k=Math.min(1,Math.max(0,(t-2.3)/5)); const j=6+26*k;
  return {x:x+j*Math.sin(t*1.9+i*1.7), y:y+j*.8*Math.cos(t*1.4+i*2.3), r:r+4*k*Math.sin(t*2.6+i), sz} }
const appearAt=i=>i<10?2.3+i*0.2:4.74+(i-10)*0.1;

function renderAt(t){
  used=new Set();
  // background + wipe
  let cur_=SC[0], prev=SC[0]; for(const s of SC) if(t>=s.t){prev=cur_;cur_=s}
  let bc=cur_.c, wp=0;
  if(cur_.wipe && t<cur_.t+cur_.wipe){ bc=prev.c; wp=ease((t-cur_.t)/cur_.wipe) }
  bgEl.style.background=bc; wipeEl.style.height=(wp*1920)+'px'; wipeEl.style.background=cur_.c;
  const paper=(cur_.c===PAPER), ink=paper?INK:'#fff';
  // shake
  let sx=0,sy=0,sr=0; for(const [h,a] of HITS){const d=t-h; if(d>=0&&d<.5){const e=a*Math.exp(-d*9); sx+=e*Math.sin(d*70+h*3); sy+=e*Math.cos(d*83+h); sr+=e*.04*Math.sin(d*55)}}
  fx.style.transform=`translate(${sx}px,${sy}px) rotate(${sr}deg)`;
  let fl=0; for(const [h,a] of FLASH){const d=t-h; if(d>=0&&d<.35) fl=Math.max(fl,a*Math.exp(-d*14))} flash.style.background='#fff'; flash.style.opacity=fl;
  grain.style.opacity=paper?.22:.26; grain.style.backgroundPosition=`${(Math.floor(t*30)*97)%360}px ${(Math.floor(t*30)*53)%360}px`;

  // ---- S0 (0-2.3): definition
  if(t<2.4){
    const lab=seg(t,.15,.5); if(lab>0) txt('lab','mo','ENTROPY (N.)',`font-size:34px;color:${BRT}`,CX,640,{op:lab*(1-seg(t,1.9,2.1))});
    const L=[['the slow drift of',.45],['everything toward',.85],['disorder.',1.25]];
    L.forEach(([s,a],i)=>{ const out=t>=1.95; txt('d'+i,'sf',out?letters(s,t,1.95+i*.08,.3,'out'):letters(s,t,a,.4),`font-size:128px;color:#fff`,CX,760+i*140) });
  }
  // ---- chaos words (0..7.467), counter
  const chaosOn=t>=2.3&&t<7.467;
  const lq=chaosOn?clamp01((t-4.2)/3.2)*70:0; chaos.style.filter=lq>.5?'url(#liquid)':'none';
  if(lq>.5){ disp.setAttribute('scale',lq.toFixed(1)); turb.setAttribute('baseFrequency',`${(.008+.003*Math.sin(t*1.3)).toFixed(4)} ${(.014+.004*Math.cos(t*.9)).toFixed(4)}`) }
  if(chaosOn){
    for(let i=0;i<20;i++){ const a=appearAt(i); if(t<a) continue;
      if(i>=10 && t<4.74) continue;
      const ps=chaosPose(i,t), k=clamp01((t-a)/.22), sp=1+.45*(1-easeOutBack(k)); 
      const col=(i%10===2||i%10===6)?(paper?BLUE:BRT):ink;
      const e=P('c'+i,chaos); e.className='pc ab'; e.style.fontSize=ps.sz+'px'; e.style.color=col; if(e._h!=WORDS[i%10]){e.innerHTML=WORDS[i%10];e._h=WORDS[i%10]}
      put(e,ps.x,ps.y,{s:sp*(k>0?1:0),rot:ps.r,op:Math.min(1,k*3)});
    }
    // counter
    const n=Math.min(11,1+Math.floor(Math.max(0,t-2.3)/.2)); const cop=seg(t,2.3,2.5);
    const cb=paper?BLUE:BRT;
    txt('ctl','mo','LOGINS',`font-size:30px;color:${cb}`,CX,236,{op:cop});
    txt('ctn','ab',String(n).padStart(2,'0'),`font-size:190px;color:${paper?INK:'#fff'}`,CX,370,{op:cop,s:1+(t>=4.0&&t<4.4?0:0)});
  }
  if(t>=4.74&&t<7.467){ // plates slam in front of the pile
    const PL=[['SIX TOOLS.',5.3],['ONE YOU.',5.85],['ZERO TIME.',6.4]];
    PL.forEach(([s,a],i)=>{ if(t<a) return; const k=clamp01((t-a)/.2), sc=1+.5*(1-expo(k*1.2));
      const e=P('pl'+i); e.className='pc ab'; e.style.cssText+=';font-size:112px;color:#fff;background:'+INK+';padding:20px 34px 14px;border:4px solid '+INK+';box-shadow:10px 10px 0 '+BLUE;
      if(e._h!==s){e.innerHTML=s;e._h=s}
      put(e,CX,880+i*165,{s:sc,rot:[-2.2,1.6,-1.2][i],op:Math.min(1,k*4)}) });
  }
  // silence beat 7.467..8.06: one blinking cursor
  if(t>=7.467&&t<8.06){ const b=Math.floor((t-7.467)/.14)%2===0?1:0; const e=P('cur'); e.className='pc'; e.style.cssText+=';width:18px;height:150px;background:#fff'; put(e,CX,960,{op:b}) }

  // ---- DROP: ordered grid 8.06 -> bt(4)
  if(t>=8.06&&t<bt(4)+.34){
    const out=t>=bt(4); const co=out?clamp01((t-bt(4))/.3):0;
    const k0=t-8.06;
    // title
    if(k0>=0){ txt('gt','sf',letters('order, restored.',t,8.1,.55,'in'),`font-size:120px;color:#fff`,CX,360,{op:1-co}) }
    txt('gm','mo','ENTROPY, REVERSED',`font-size:28px;color:#fff`,CX,245,{op:seg(t,8.15,8.35)*(1-co)});
    for(let i=0;i<10;i++){
      const col=i%2, row=(i/2)|0, gx=270+col*420, gy=650+row*185;
      const a=8.06+i*.028, k=clamp01((t-a)/.34), sp=easeOutBack(k,1.5);
      const f=chaosPose(i,7.4); const x=lerp(f.x,gx,sp), y=lerp(f.y,gy,sp), r=lerp(f.r,0,sp);
      const sc=lerp(f.sz/84,1,sp);
      const tickT=8.6+i*.1, tkk=easeOutBack(clamp01((t-tickT)/.22),2);
      const e=P('g'+i); e.className='pc ab'; const html=`<div style="display:flex;align-items:center;gap:0;width:390px;height:150px;border:4px solid #fff;border-radius:22px;background:${tkk>0?'rgba(255,255,255,.12)':'transparent'};box-sizing:border-box;padding:0 24px;justify-content:space-between"><span style="font-size:${WORDS[i].length>7?38:48}px;color:#fff">${WORDS[i]}</span><span style="width:52px;height:52px;border-radius:50%;background:#fff;display:flex;align-items:center;justify-content:center;transform:scale(${tkk});opacity:${Math.min(1,tkk*3)}"><svg width="30" height="30" viewBox="0 0 30 30"><path d="M6 16 L13 23 L25 8" fill="none" stroke="${BLUE}" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round"/></svg></span></div>`;
      if(e._h!==html||tkk<1){e.innerHTML=html;e._h=html}
      // collapse toward centre when leaving
      const cx=lerp(x,CX,easeInOutCubic(co)), cy=lerp(y,960,easeInOutCubic(co));
      put(e,cx,cy,{s:sc*(1-.85*co),rot:r,op:(k>0?1:0)*(1-co*co)});
    }
    txt('gc','mo','TASKS · STAFF · PAYROLL · ORDERING · ONE LOGIN',`font-size:25px;color:#fff;letter-spacing:.1em`,CX,1560,{op:seg(t,9.6,9.8)*(1-co)});
  }

  // ---- ONE PLATFORM bt(4)->bt(6)
  if(t>=bt(4)&&t<bt(6)){
    const k=t-bt(4);
    const g=P('glow'); g.className='pc'; g.style.cssText+=';width:1100px;height:1100px;border-radius:50%;background:radial-gradient(closest-side,rgba(77,141,255,.55),rgba(77,141,255,0))'; put(g,CX,860,{op:seg(t,bt(4)+.2,bt(4)+.6)*(.8+.2*Math.sin(t*5)),s:1+.05*Math.sin(t*3)});
    const lg=P('sph'); lg.className='pc'; if(!lg._i){lg.innerHTML='<img src="assets/logo.png" style="width:520px;height:520px;display:block">';lg._i=1}
    const sp=spring(clamp01((k-.22)/.8),1.2); put(lg,CX,860,{s:Math.max(0,sp),rot:-14+14*ease((k-.2)/.9)});
    tk('op','ab','ONE',150,'#fff',CX,1280,t,bt(4)+.45,.2,99);
    tk('opp','ab','PLATFORM.',150,'#fff',CX,1430,t,bt(4)+.62,.35,99);
    txt('os','mo','POS · ORDERING · KIOSK · STORE · PAYROLL',`font-size:24px;color:${BRT};letter-spacing:.1em`,CX,1540,{op:seg(t,bt(5)+.1,bt(5)+.3)});
    if(t>=bt(5)){ const c=P('cnt'); }
  }
  // ---- ONE LOGIN bt(6)->bt(8)
  if(t>=bt(6)&&t<bt(8)){
    const k1=clamp01((t-bt(6))/.22), k2=clamp01((t-bt(6)-.28)/.22);
    const wd=(id,s,fs,y,k,rot)=>{ const e=P(id); e.className='pc ab'; e.style.cssText+=';font-size:'+fs+'px;color:#fff'; if(e._h!==s){e.innerHTML=s;e._h=s} put(e,CX,y,{s:(k>0?1:0)*(1+.55*(1-expo(k*1.3))),rot,op:Math.min(1,k*4)}) };
    wd('w1','ONE',330,660,k1,-3); wd('w2','LOGIN.',200,980,k2,2);
    txt('w3','sf',letters('not eleven.',t,bt(7)+.02,.5),`font-size:150px;color:#fff`,CX,1260);
    const m=seg(t,bt(7)+.3,bt(7)+.5); txt('w4','mo','SIGN UP YOURSELF · NO DEMO',`font-size:26px;color:#fff;letter-spacing:.12em`,CX,1420,{op:m});
    // sphere sticker
    const lg=P('st'); lg.className='pc'; if(!lg._i){lg.innerHTML='<img src="assets/logo.png" style="width:150px;height:150px;display:block">';lg._i=1} put(lg,860,330,{s:spring(clamp01((t-bt(6)-.5)/.7),1.2),rot:t*40});
  }
  // ---- Editorial paper bt(8)->bt(10)
  if(t>=bt(8)&&t<bt(10)){
    txt('p0','mo','NO SALES CALL. NO WAITING.',`font-size:28px;color:${BLUE};letter-spacing:.14em`,CX,520,{op:seg(t,bt(8)+.4,bt(8)+.6)});
    txt('p1','sf',letters('Sign up',t,bt(8)+.28,.35),`font-size:230px;color:${INK}`,CX,700);
    txt('p2','sf',letters('yourself.',t,bt(8)+.5,.4),`font-size:230px;color:${INK}`,CX,930);
    // price chip
    const kk=easeOutBack(clamp01((t-bt(9))/.3),2.2);
    const e=P('pr'); e.className='pc ab'; e.style.cssText+=';font-size:210px;color:#fff;background:'+BLUE+';padding:26px 56px 18px;border:5px solid '+INK+';border-radius:34px;box-shadow:14px 14px 0 '+INK; if(e._h!=='₹0'){e.innerHTML='₹0';e._h='₹0'}
    put(e,CX-40,1250,{s:Math.max(0,kk),rot:-3});
    txt('pm','mo','FREE PLAN · PER MONTH',`font-size:26px;color:${INK};letter-spacing:.14em`,CX,1420,{op:seg(t,bt(9)+.2,bt(9)+.4)});
  }
  // ---- end card bt(10)->
  if(t>=bt(10)){
    const k=t-bt(10);
    const g=P('glow2'); g.className='pc'; g.style.cssText+=';width:1000px;height:1000px;border-radius:50%;background:radial-gradient(closest-side,rgba(77,141,255,.45),rgba(77,141,255,0))'; put(g,CX,640,{op:seg(t,bt(10),bt(10)+.6)});
    const lg=P('sph2'); lg.className='pc'; if(!lg._i){lg.innerHTML='<img src="assets/logo.png" style="width:380px;height:380px;display:block">';lg._i=1}
    put(lg,CX,640,{s:Math.max(0,spring(clamp01(k/.7),1.1)),rot:-8*(1-ease(k/1.2))+Math.sin(t*1.2)*2});
    tk('en','ab','ENTROPIA',120,'#fff',CX,1010,t,bt(10)+.2,.4,99); tk('ec','ab','CITY',120,'#fff',CX,1130,t,bt(10)+.34,.25,99);
    const kp=easeOutBack(clamp01((t-bt(10)-.75)/.3),1.8);
    const pe=P('pill'); pe.className='pc ab'; pe.style.cssText+=';font-size:44px;color:#fff;background:'+BLUE+';padding:30px 62px 24px;border-radius:999px'; if(pe._h!=='Get started free'){pe.innerHTML='Get started free';pe._h='Get started free'}
    put(pe,CX,1330,{s:Math.max(0,kp)*(1+.025*Math.sin(t*5))});
    txt('url','mo','entropiacity.com',`font-size:36px;color:#fff;letter-spacing:.08em;text-transform:none`,CX,1460,{op:seg(t,bt(10)+1.1,bt(10)+1.35)});
    txt('u2','sf','sign up yourself. no demo.',`font-size:46px;color:${BRT}`,CX,1540,{op:seg(t,bt(10)+1.35,bt(10)+1.6)});
  }
  for(const k in pcs){ const e=pcs[k]; if(!used.has(e)) e.style.display='none' }
}
window.renderAt=renderAt;
