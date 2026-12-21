// Goorderly reel, 31.2 s, built on the reference video's own timeline and soundtrack.
// 1080x1920 @30 fps. renderAt(t) is a pure function of t.
// Business numbers (from the founder): 10+ restaurants, 22% of customers moved from commission channels back to direct.
const OR='#FF4401', INK='#0b0b0c', CAN='#f5f2ec', DK='#0d0d0e', GR='#6b6760', MUTE='#b9b4aa';
const STAT_N=10, STAT_PCT=22;
const stage=document.getElementById('stage'), fx=document.getElementById('fx'), cv=document.getElementById('cv'), ctx=cv.getContext('2d'), pieces={};
function P(id,html=null,css=''){ if(!pieces[id]){const d=document.createElement('div');d.className='pc';fx.appendChild(d);pieces[id]=d;}
  const d=pieces[id]; d.style.display='block'; if(css&&d._c!==css){d.style.cssText+=';'+css;d._c=css;} if(html!==null&&d._h!==html){d.innerHTML=html;d._h=html;} return d; }
function hideAll(){for(const k in pieces)pieces[k].style.display='none';}
function put(el,x,y,o={}){const{s=1,op=1,blur=0,rot=0,ax=-50,ay=-50}=o;
  el.style.transform=`translate(${x}px,${y}px) translate(${ax}%,${ay}%) rotate(${rot}deg) scale(${s})`; el.style.opacity=op; el.style.filter=blur>.05?`blur(${blur}px)`:'none';}
const expo=x=>x>=1?1:1-Math.pow(2,-10*clamp01(x)), expoIn=x=>x<=0?0:Math.pow(2,10*(clamp01(x)-1));
const mcache={}; function W(text,font,ls='-.04em'){const k=font+text; if(mcache[k])return mcache[k]; const s=document.createElement('span');
  s.style.cssText=`position:absolute;visibility:hidden;white-space:pre;font:${font};letter-spacing:${ls}`; s.textContent=text; document.body.appendChild(s); const w=s.getBoundingClientRect().width; s.remove(); return mcache[k]=w;}
const fitSize=(text,maxW,max,w=800)=>Math.min(max,100*maxW/W(text,`${w} 100px "Inter Display"`));
const DOT=(c=OR)=>`<span style="display:inline-block;width:.15em;height:.15em;background:${c};margin-left:.06em"></span>`;

function BL(id,html,t,t0,t1,x,y,size,color,o={}){
  if(t<t0||t>=t1+.4){ if(pieces[id])pieces[id].style.display='none'; return; }
  const inP=expo(seg(t,t0,t0+(o.d||.75))), outP=expoIn(seg(t,t1,t1+.35));
  const el=P(id,html,`font-size:${size}px;color:${color};font-family:"Inter Display";font-weight:${o.w||800};letter-spacing:-.04em;line-height:1.04;z-index:${o.z||30}`);
  put(el,x,y+(1-inP)*46-outP*70,{ax:o.ax??0,ay:0,op:inP*(1-outP),blur:(1-inP)*16+outP*14});
}
function flood(id,t,t0,x,y,color,dur=.4,z=20){ if(t<t0){ if(pieces[id])pieces[id].style.display='none'; return;} const p=easeOutCubic(seg(t,t0,t0+dur));
  const el=P(id,'',`width:200px;height:200px;border-radius:50%;background:${color};z-index:${z}`); put(el,x,y,{s:p*26+.01}); }
const pillHTML=(num,label)=>`<div style="background:${DK};border-radius:44px;padding:30px 64px 28px;text-align:center;color:#fff;box-shadow:0 30px 70px rgba(0,0,0,.45)"><div style="font:800 150px/1 'Inter Display';letter-spacing:-.04em">${num}</div><div style="font:600 32px Inter;color:${MUTE};margin-top:8px">${label}</div></div>`;

// ---- reference timeline (seconds), taken from the soundtrack ----
const T={ flood:2.15, hi:2.6, hi2:3.33, c:5.0, parade:6.19, tile:10.27, dark:10.7, car:10.75, stack:[14.98,16.0,17.0,18.0,19.0], grid:20.03, wall:22.33, u1:24.03, u2:25.03, wallOut:27.6, word:28.0, sub:29.0, cta:29.36, wave:30.0, end:30.55 };

const FOODS=[['pizza','Farmhouse Pizza',329],['burrito','Paneer Burrito',219],['curry_rice','Curry Rice Bowl',189],['doughnut','Glazed Donut',99],['french_fries','Peri Peri Fries',129],['green_salad','Green Salad',179],['hamburger','Smash Burger',199],['hot_beverage','Masala Chai',49],['pancakes','Pancake Stack',159],['bubble_tea','Bubble Tea',149],['shortcake','Strawberry Shortcake',139],['steaming_bowl','Hakka Noodles',169],['stuffed_flatbread','Stuffed Paratha',119],['sushi','Sushi Roll',349],['taco','Paneer Taco',149]];
const CARDC=[[CAN,INK],[OR,'#fff'],['#fff0b8',INK],['#dff3e0',INK],['#ffd9c9',INK],['#1c1c1f','#fff']];
const cardHTML=(f,col,l,tp,badge)=>`<div class="wc" style="position:absolute;left:${l}px;top:${tp}px;width:300px;height:390px;border-radius:34px;background:${col[0]};color:${col[1]};box-shadow:0 18px 40px rgba(0,0,0,.35);overflow:hidden"><img src="assets/food/${f[0]}_3d.png" style="position:absolute;left:50px;top:30px;width:200px;height:200px"><div style="position:absolute;left:0;right:0;top:252px;text-align:center;font:700 28px/1.15 'Inter Display';padding:0 14px;white-space:normal">${f[1]}</div><div style="position:absolute;left:0;right:0;top:324px;text-align:center;font:600 26px Inter;opacity:.7">₹${f[2]}</div>${badge?`<div class="bd" style="position:absolute;left:14px;top:14px;background:${OR};color:#fff;font:700 20px Inter;letter-spacing:.06em;padding:8px 14px;border-radius:20px;opacity:0">NEW ORDER</div>`:''}</div>`;

// ---- doubling grid (canvas) ----
const STEPS=[[T.grid,1,[1,2],1],[T.grid+.5,2,[1,2],0],[T.grid+1,4,[2,2],0],[T.grid+1.5,8,[2,4],0],[T.grid+2,10,[2,5],0]];
function drawGrid(t){
  if(t<T.grid||t>=T.wall+.5) return;
  let st=STEPS[0]; for(const s of STEPS) if(t>=s[0]) st=s;
  const [t0,n,[cols,rows],off]=st, cw=1080/cols, ch=1920/rows, sq=Math.max(14,Math.min(70,Math.min(cw,ch)*.35));
  const fade=1-seg(t,T.wall+.1,T.wall+.5), orIdx=n===1?0:Math.floor(n*.7);
  for(let i=0;i<n;i++){ const idx=i+off, c=idx%cols, r=Math.floor(idx/cols);
    const p=expo(seg(t,t0+(i*37%n)/n*.14,t0+(i*37%n)/n*.14+.26)), s=sq*(.2+.8*p);
    ctx.globalAlpha=p*fade; ctx.fillStyle=(i===orIdx)?OR:'#d9d4ca'; ctx.fillRect((c+.5)*cw-s/2,(r+.5)*ch-s/2,s,s); }
  ctx.globalAlpha=1;
}

// ---- wall ----
const WC=7, WR=9, PX=328, PY=418, WWD=WC*PX-28, WHT=WR*PY+209-28; const WCARD=[];
let WHTML=''; for(let r=0;r<WR;r++)for(let c=0;c<WC;c++){ const k=r*WC+c, f=FOODS[(k*7+r*3)%15], col=CARDC[(k*5+r*2)%6], l=c*PX, tp=r*PY+(c%2)*209;
  WCARD.push({cx:l+150-WWD/2, cy:tp+195-WHT/2}); WHTML+=cardHTML(f,col,l,tp,true); }
WHTML=`<div class="wi" style="position:absolute;left:50%;top:50%;width:${WWD}px;height:${WHT}px;margin:${-WHT/2}px 0 0 ${-WWD/2}px">${WHTML}</div>`;

// ---- carousel strip (10.75 – 14.2) ----
const CN=40; let CHTML=''; for(let i=0;i<CN;i++){ const f=FOODS[(i*4+3)%15], col=CARDC[(i*5+1)%6]; CHTML+=cardHTML(f,col,i*340,-195,false); }
const carPos=t=>{ let p=0; for(let j=0;j<14;j++){ const ts=j<5?T.car+.2+j*.5:T.car+.2+5*.5+(j-5)*.25; p+=expo(seg(t,ts,ts+.2)); } return p; };

// ---- parade of dishes (6.19 – 10.3) ----
const PTIMES=[6.19,6.68,7.18,7.68]; for(let x=7.93;x<10.25;x+=.2475) PTIMES.push(+x.toFixed(3));
const PORDER=[0,5,9,13,6,3,11,14,1,8,12,2,10,7,4];

// ---- the hook: drops fall into the 0 of "10+", fill its counter, camera dives into it, orange floods the screen ----
let ZR=null; const HOOK_TXT='10+', HS=480, HBY=1075, DROPS=[.48,.97,1.47];
function initZero(){
  const K=2.5, M=HS*K, c=document.createElement('canvas'); c.width=2500; c.height=1400; const g=c.getContext('2d',{willReadFrequently:true});
  g.fillStyle='#fff'; g.fillRect(0,0,c.width,c.height); g.fillStyle='#000'; g.font=`800 ${M}px "Inter Display"`; g.letterSpacing=`${-.04*M}px`; g.textBaseline='alphabetic';
  const OX=100, OY=1050; g.fillText(HOOK_TXT,OX,OY); const wM=g.measureText(HOOK_TXT).width;
  const W_=c.width, H_=c.height, img=g.getImageData(0,0,W_,H_).data, dark=(x,y)=>img[(y*W_+x)*4]<128;
  const col=new Uint8Array(W_); for(let x=0;x<W_;x++){ for(let y=0;y<H_;y+=2){ if(dark(x,y)){col[x]=1;break;} } }
  const cl=[]; let s0=-1; for(let x=0;x<W_;x++){ if(col[x]&&s0<0)s0=x; if(!col[x]&&s0>=0){cl.push([s0,x-1]);s0=-1;} }
  let zc=null;
  for(const [x0,x1] of cl){ let y0=H_,y1=0; for(let x=x0;x<=x1;x+=3)for(let y=0;y<H_;y++) if(dark(x,y)){ if(y<y0)y0=y; if(y>y1)y1=y; }
    const cx=(x0+x1)>>1, cy=(y0+y1)>>1; if(!dark(cx,cy)){ let L=false,Rr=false; for(let x=cx;x>=x0;x--) if(dark(x,cy)){L=true;break;} for(let x=cx;x<=x1;x++) if(dark(x,cy)){Rr=true;break;} if(L&&Rr){ zc={x0,x1,y0,y1,cx,cy}; break; } } }
  if(!zc) throw new Error('zero not found');
  const inb=(x,y)=>x>=zc.x0&&x<=zc.x1&&y>=zc.y0&&y<=zc.y1, vis=new Uint8Array(W_*H_), st=[zc.cy*W_+zc.cx]; vis[st[0]]=1;
  let bx0=zc.cx,bx1=zc.cx,by0=zc.cy,by1=zc.cy; const pts=[];
  while(st.length){ const p=st.pop(), x=p%W_, y=(p/W_)|0; pts.push(p); if(x<bx0)bx0=x; if(x>bx1)bx1=x; if(y<by0)by0=y; if(y>by1)by1=y;
    for(const q of [p-1,p+1,p-W_,p+W_]){ if(!vis[q]&&img[q*4]>=128&&inb(q%W_,(q/W_)|0)){vis[q]=1; st.push(q);} } }
  const cw=bx1-bx0+3, ch=by1-by0+3, cm=document.createElement('canvas'); cm.width=cw; cm.height=ch; const mg=cm.getContext('2d'), id=mg.createImageData(cw,ch);
  for(const p of pts){ const x=p%W_-bx0+1, y=((p/W_)|0)-by0+1; id.data[(y*cw+x)*4+3]=255; } mg.putImageData(id,0,0);
  const sm=document.createElement('canvas'); sm.width=cw; sm.height=ch; const sg=sm.getContext('2d'); sg.filter='blur(1.4px)'; sg.drawImage(cm,0,0);
  const lq=document.createElement('canvas'); lq.width=cw; lq.height=ch;
  ZR={K,wM,OX,OY,cw,ch,bx0,by0,mask:sm,lq,outerTop:zc.y0};
}
function drawHook(t){
  if(t>=2.25) return; if(!ZR) initZero(); const R=ZR, K=R.K, XL=540-R.wM/K/2;
  const cx0=XL+(R.bx0-1-R.OX)/K, cy0=HBY+(R.by0-1-R.OY)/K, cwb=R.cw/K, chb=R.ch/K, zc=[cx0+cwb/2,cy0+chb/2], outerTop=HBY+(R.outerTop-R.OY)/K;
  const zk=seg(t,1.72,2.15), a=cwb/2, b=chb/2, Zf=1.18*Math.sqrt(Math.pow(540/a,2)+Math.pow(960/b,2)), z=Math.exp(Math.log(Zf)*Math.pow(zk,1.8)), mv=easeInOutCubic(zk);
  ctx.save(); ctx.filter=zk>0?`blur(${(16*zk*zk).toFixed(1)}px)`:'none';
  ctx.translate(lerp(zc[0],540,mv),lerp(zc[1],960,mv)); ctx.scale(z,z); ctx.translate(-zc[0],-zc[1]);
  ctx.globalAlpha=expo(seg(t,0,.35)); ctx.font=`800 ${HS}px "Inter Display"`; ctx.letterSpacing=`${-.04*HS}px`; ctx.fillStyle=INK; ctx.textBaseline='alphabetic'; ctx.fillText(HOOK_TXT,XL,HBY);
  // liquid inside the counter
  let level=.2; for(const ti of DROPS) level+=.11*easeOutCubic(seg(t,ti,ti+.3)); level+=(1.1-.53)*Math.pow(seg(t,1.72,2.1),2);
  const lg=R.lq.getContext('2d'); lg.globalCompositeOperation='source-over'; lg.clearRect(0,0,R.cw,R.ch);
  const surf=x=>{ const xn=x/R.cw; let w=3*Math.sin(xn*9+t*4); for(const ti of DROPS){ const dt=t-ti; if(dt>0){ w+=18*Math.exp(-dt*4.5)*Math.cos(dt*22-Math.abs(xn-.5)*14)+30*Math.exp(-dt*10)*Math.exp(-Math.pow((xn-.5)/.1,2)); } } return R.ch*(1-level)-w; };
  lg.beginPath(); lg.moveTo(0,R.ch); for(let x=0;x<=R.cw;x+=6) lg.lineTo(x,surf(x)); lg.lineTo(R.cw,R.ch); lg.closePath(); lg.fillStyle=OR; lg.fill();
  lg.beginPath(); for(let x=0;x<=R.cw;x+=6){ const y=surf(x); x?lg.lineTo(x,y):lg.moveTo(x,y); } lg.strokeStyle='rgba(255,255,255,.6)'; lg.lineWidth=7; lg.stroke();
  lg.globalCompositeOperation='destination-in'; lg.drawImage(R.mask,0,0); ctx.drawImage(R.lq,cx0,cy0,cwb,chb);
  // falling drops
  for(const ti of DROPS){ const s=seg(t,ti-.42,ti); if(s>0&&s<1){ const y=lerp(-140,outerTop-6,s*s), h=46+36*s; ctx.fillStyle=OR; ctx.beginPath(); ctx.roundRect(zc[0]-5,y-h,10,h,5); ctx.fill(); } }
  ctx.restore();
}

function renderAt(t){
  hideAll(); ctx.clearRect(0,0,1080,1920); drawGrid(t); drawHook(t);

  // ===== A. hook: drops fill the 0 of "10+", dive in, orange flood (0 – 2.6) =====
  if(t<T.hi){
    put(P('wm',`Goorderly${DOT()}`,`font:700 38px "Inter Display";letter-spacing:-.02em;color:${INK};z-index:5`),540,230,{op:expo(seg(t,.1,.7))*(1-seg(t,1.6,1.9))});
    put(P('hsub','restaurants taking orders direct',`font:600 46px "Inter Display";letter-spacing:-.02em;color:${GR};white-space:nowrap;z-index:5`),540,1215,{op:expo(seg(t,.45,.9))*(1-seg(t,1.55,1.85))});
    if(t>=T.flood) put(P('ow','',`width:1080px;height:1920px;background:${OR};z-index:20`),0,0,{ax:0,ay:0});
  }
  if(t>=T.hi && t<T.hi+.4){
    const wp=easeInOutCubic(seg(t,T.hi,T.hi+.38)); const ow=P('ow','',`width:1080px;height:1920px;background:${OR};z-index:20`); put(ow,0,0,{ax:0,ay:0}); ow.style.clipPath=`inset(0 0 ${wp*100}% 0)`;
  }

  // ===== B. Hi, we're Goorderly (2.6 – 5.0) =====
  if(t>=T.hi && t<5.4){
    BL('hi','Hi'+DOT(),t,T.hi+.05,T.hi2-.1,90,640,300,INK,{z:5});
    BL('h1',"Hi, we're",t,T.hi2,4.85,90,620,120,INK,{z:5});
    BL('h2','Goorderly'+DOT(),t,T.hi2+.2,4.85,90,745,fitSize('Goorderly.',900,170),INK,{z:5});
  }
  // ===== C. what we do (5.0 – 6.1) =====
  if(t>=T.c && t<6.5){
    BL('c1','Direct orders',t,T.c,6.0,90,640,92,INK,{z:5});
    BL('c2','for restaurants'+DOT(),t,T.c+.25,6.0,90,745,92,INK,{z:5});
  }
  // ===== D. parade of dishes (6.19 – 10.7) =====
  if(t>=T.parade-.05 && t<T.dark){
    const lp=expo(seg(t,T.parade-.05,T.parade+.5));
    put(P('pl1','Direct orders','font:600 30px "Inter Display";letter-spacing:-.01em;color:'+GR+';z-index:5'),90,440,{ax:0,ay:0,op:lp});
    put(P('pl2','for restaurants'+DOT(),'font:800 64px "Inter Display";letter-spacing:-.04em;color:'+INK+';z-index:5'),90,486,{ax:0,ay:0,op:lp});
    let i=-1; for(let k=0;k<PTIMES.length;k++) if(t>=PTIMES[k]) i=k;
    if(i>=0 && t<T.tile){
      const f=FOODS[PORDER[i%15]], u=t-PTIMES[i], inP=expo(seg(u,0,.2));
      put(P('pimg',`<img src="assets/food/${f[0]}_3d.png" style="width:560px;height:560px;display:block;filter:drop-shadow(0 46px 40px rgba(60,30,0,.25))">`,'z-index:8'),540,1000,{s:.9+.1*inP,op:Math.min(1,u/.05),blur:(1-inP)*10});
      put(P('pidx',`<span style="color:${INK}">${String(i+1).padStart(2,'0')}</span>&nbsp;&nbsp;${f[1]}`,`font:600 30px Inter;color:${GR};z-index:8`),90,1380,{ax:0,ay:0,op:Math.min(1,u/.05)});
    }
    if(t>=T.tile){ const sp=spring(t-T.tile);
      put(P('tile',`<div style="width:400px;height:400px;border-radius:48px;background:${OR};display:flex;align-items:center;justify-content:center;font:800 76px 'Inter Display';letter-spacing:-.04em;color:#fff;box-shadow:0 40px 80px rgba(255,68,1,.35)">Goorderly</div>`,'z-index:8'),540,1000,{s:.6+.4*Math.min(1.1,sp),op:Math.min(1,sp*3)}); }
  }
  if(t>=T.dark && t<T.dark+.35) flood('fk',t,T.dark,540,1000,DK,.3,25);

  // ===== E. dark: We power direct ordering + carousel (10.7 – 14.2) =====
  if(t>=T.dark && t<14.6){
    BL('f1','We power',t,T.car,13.85,90,330,36,MUTE,{w:600,d:.6});
    BL('f2','direct ordering'+DOT(),t,T.car+.1,13.85,90,385,fitSize('direct ordering.',900,116),'#fff',{});
    const ex=expoIn(seg(t,13.95,14.3)), pos=carPos(t), vel=(pos-carPos(t-.04))*25;
    const car=P('car',CHTML,'width:20px;height:20px;z-index:8'); put(car,540-210-pos*340*1.4*1,1180-ex*1100,{ax:0,ay:-50,s:1.4,op:expo(seg(t,T.car,T.car+.5))*(1-ex)}); car.style.transformOrigin='0 50%';
    car.style.filter=vel>.4?`blur(${Math.min(14,vel*5).toFixed(1)}px)`:'none';
    car.style.transform=`translate(${540-210-pos*340*1.4}px,${1180-ex*1100}px) translate(0,-50%) scale(1.4)`;
    car.style.opacity=expo(seg(t,T.car,T.car+.5))*(1-ex);
  }

  // ===== F. stack: Goorderly gives you … (14.4 – 20.0) =====
  if(t>=14.4 && t<20.4){
    const exitS=expoIn(seg(t,19.7,20.0));
    put(P('lab','Goorderly gives you','font:600 36px Inter;color:#8f8a82;z-index:30'),90,590-exitS*40,{ax:0,ay:0,op:seg(t,14.45,14.9)*(1-exitS)});
    const items=['your menu','your orders','your customers','your margin','your brand'], st=T.stack; let y=760;
    items.forEach((txt,i)=>{ if(t<st[i]) return;
      const nxt=i<4?st[i+1]:1e9, sh=easeInOutCubic(seg(t,nxt,nxt+.5)), size=lerp(fitSize(txt+'.',900,118),52,sh), inP=expo(seg(t,st[i],st[i]+.7));
      const el=P('s'+i,txt+DOT(),`font-family:"Inter Display";font-weight:800;letter-spacing:-.04em;line-height:1.04;color:#fff;z-index:30`); el.style.fontSize=size+'px';
      put(el,90,y+(1-inP)*46-exitS*60,{ax:0,ay:0,op:inP*lerp(1,.6,sh)*(1-exitS),blur:(1-inP)*16+exitS*12}); y+=size*1.1; });
  }

  // ===== G. grid doubles (20.03 – 22.33), wall (22.33 – 27.9) =====
  if(t>=T.grid && t<T.wallOut+.5){
    if(t<T.wall){ let st=STEPS[0]; for(const s of STEPS) if(t>=s[0]) st=s; const pp=spring(t-st[0]);
      put(P('pill',pillHTML(st[1]===10?STAT_N+'+':String(st[1]),st[1]===1?'restaurant':'restaurants'),'z-index:15'),540,960,{s:.88+.12*Math.min(1,pp),op:Math.min(1,pp*3)}); }
    if(t>=T.wall){
      const out=expoIn(seg(t,T.wallOut,T.wallOut+.35));
      const wc=P('wclip',WHTML,'width:1080px;height:1920px;overflow:hidden;z-index:10'); put(wc,0,0,{ax:0,ay:0,op:1-out});
      const wi=wc.firstChild, cards=wc._cards||(wc._cards=[...wc.querySelectorAll('.wc')]), bds=wc._bds||(wc._bds=[...wc.querySelectorAll('.bd')]);
      const dr=seg(t,T.wall,T.wallOut+.35), cl=lerp(0,40,easeInOutCubic(seg(t,T.wall+.95,T.wall+1.55)));
      wi.style.transform=`translate(${-dr*130}px,${dr*170}px) rotate(-14deg) scale(${1+.08*dr})`;
      wc.style.clipPath=`inset(0 0 ${cl}% 0)`;
      const bk=Math.floor((t-T.wall-.3)/.5), bu=((t-T.wall-.3)/.5)-bk, bi=bk>=0?(bk*17+5)%63:-1, bp=Math.min(expo(seg(bu,0,.25)),1-seg(bu,.8,1));
      for(let i=0;i<cards.length;i++){ const d=Math.hypot(WCARD[i].cx,WCARD[i].cy)/1900*.4, p=expo(seg(t,T.wall+d,T.wall+d+.45));
        cards[i].style.transform=`scale(${(.55+.45*p).toFixed(3)})`; cards[i].style.opacity=p.toFixed(3); bds[i].style.opacity=(i===bi?bp:0).toFixed(3); }
      put(P('pill2',pillHTML(STAT_N+'+','restaurants'),'z-index:15'),540,lerp(960,560,easeInOutCubic(seg(t,T.wall+.95,T.wall+1.55))),{s:1,op:1-out});
      BL('u1',STAT_N+'+ restaurants.',t,T.u1,T.wallOut-.1,90,1195,68,'#fff',{w:700});
      BL('u2',`<span style="color:${OR}">${STAT_PCT}%</span> of customers`,t,T.u2,T.wallOut-.1,90,1280,58,'#fff',{w:700});
      BL('u3','moved from commission channels',t,25.5,T.wallOut-.1,90,1350,50,MUTE,{w:600});
      BL('u4','back to direct'+DOT(),t,26.0,T.wallOut-.1,90,1410,50,MUTE,{w:600});
    }
  }

  // ===== H. wordmark typed, CTA, wave out, end card (28.0 – 31.2) =====
  if(t>=T.word-.05){
    const t0=T.word, n=Math.min(9,Math.max(0,Math.floor((t-t0)/.17)+1)), size=fitSize('Goorderly.',880,176), WM='Goorderly';
    if(t>=t0){ let h=''; for(let i=0;i<n;i++){ const p=expo(seg(t,t0+i*.17,t0+i*.17+.22)); h+=`<span style="display:inline-block;opacity:${p.toFixed(3)};transform:translateY(${((1-p)*.25).toFixed(3)}em);filter:blur(${((1-p)*8).toFixed(1)}px)">${WM[i]}</span>`; }
      put(P('wmk',h+DOT(),`font-size:${size}px;color:#fff;font-family:"Inter Display";font-weight:800;letter-spacing:-.04em;line-height:1;z-index:30`),90,700,{ax:0,ay:0}); }
    BL('sub','Website · Kiosk · Direct orders',t,T.sub,99,90,930,40,MUTE,{w:600,d:.6});
    if(t>=T.cta){ const p=spring(t-T.cta);
      put(P('cta',`<div style="background:${OR};color:#fff;font:700 46px/1 'Inter Display';padding:34px 64px;border-radius:70px;display:inline-block;letter-spacing:-.01em">Book a free demo</div>`,'z-index:30'),90,1090,{ax:0,ay:0,s:.8+.2*Math.min(1,p),op:Math.min(1,p*3)});
      put(P('url','goorderly.in','font:600 46px Inter;color:#fff;z-index:30;letter-spacing:-.01em'),90,1240,{ax:0,ay:0,op:expo(seg(t,T.cta+.15,T.cta+.6))}); }
    const wp=easeInOutCubic(seg(t,T.wave,T.wave+.6));
    if(t>=T.wave-.05) put(P('wave','',`left:0;top:0;width:1180px;height:2400px;background:${OR};border-radius:50% 50% 0 0 / 170px 170px 0 0;z-index:60`),-50,lerp(1990,-440,wp),{ax:0,ay:0,blur:16});
    if(t>=T.end){ const e=expo(seg(t,T.end,T.end+.5));
      put(P('endlogo',`<div style="width:210px;height:210px;border-radius:52px;background:#fff;display:flex;align-items:center;justify-content:center"><img src="assets/logo.png" style="width:150px;height:150px;border-radius:30px"></div>`,'z-index:70'),540,720,{s:.8+.2*e,op:e});
      put(P('endt','Order direct'+DOT('#fff'),'font:800 112px "Inter Display";letter-spacing:-.04em;color:#fff;z-index:70'),540,980,{op:e,blur:(1-e)*10});
      put(P('endu','goorderly.in','font:600 44px Inter;color:#fff;z-index:70'),540,1120,{op:e*.92}); }
  }
  stage.style.background=(t>=T.dark+.3)?DK:CAN;
}
