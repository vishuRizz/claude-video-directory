// Goorderly 20 s reel, Precept-style: one orange square as the full stop, light -> dark, doubling grid -> wall, wordmark typed.
// 1080x1920, 30 fps. renderAt(t) is a pure function of t. Real numbers from the founder: 10+ restaurants, 22% moved from commission channels back to direct.
const OR='#FF4401', INK='#0b0b0c', CAN='#f5f2ec', DK='#0d0d0e', GR='#6b6760', MUTE='#b9b4aa';
const D=5.0, B=k=>D+0.5525*k;
const STAT_N=10, STAT_PCT=22;           // <- the only business numbers in the film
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

// blur-in line, left aligned, leaves upward
function BL(id,html,t,t0,t1,x,y,size,color,o={}){
  if(t<t0||t>=t1+.4){ if(pieces[id])pieces[id].style.display='none'; return; }
  const inP=expo(seg(t,t0,t0+(o.d||.75))), outP=expoIn(seg(t,t1,t1+.35));
  const el=P(id,html,`font-size:${size}px;color:${color};font-family:"Inter Display";font-weight:${o.w||800};letter-spacing:-.04em;line-height:1.04;z-index:${o.z||30}`);
  put(el,x,y+(1-inP)*46-outP*70,{ax:0,ay:0,op:inP*(1-outP),blur:(1-inP)*16+outP*14});
}
function flood(id,t,t0,x,y,color,dur=.4,z=20){ if(t<t0){ if(pieces[id])pieces[id].style.display='none'; return;} const p=easeOutCubic(seg(t,t0,t0+dur));
  const el=P(id,'',`width:200px;height:200px;border-radius:50%;background:${color};z-index:${z}`); put(el,x,y,{s:p*26+.01}); }
const pillHTML=(num,label)=>`<div style="background:${DK};border-radius:44px;padding:30px 64px 28px;text-align:center;color:#fff;box-shadow:0 30px 70px rgba(0,0,0,.45)"><div style="font:800 150px/1 'Inter Display';letter-spacing:-.04em">${num}</div><div style="font:600 32px Inter;color:${MUTE};margin-top:8px">${label}</div></div>`;

// ---- doubling grid (canvas) ----
const STEPS=[[B(8),1,[1,2],1],[B(9),2,[1,2],0],[B(10),4,[2,2],0],[B(11),8,[2,4],0],[B(12),10,[2,5],0]];
function drawGrid(t){
  ctx.clearRect(0,0,1080,1920);
  if(t<B(8)||t>=B(13)+.5) return;
  let st=STEPS[0]; for(const s of STEPS) if(t>=s[0]) st=s;
  const [t0,n,[cols,rows],off]=st, cw=1080/cols, ch=1920/rows, sq=Math.max(14,Math.min(70,Math.min(cw,ch)*.35));
  const fade=1-seg(t,B(13)+.1,B(13)+.5);
  const orIdx=n===1?0:Math.floor(n*.7);
  for(let i=0;i<n;i++){
    const idx=i+off, c=idx%cols, r=Math.floor(idx/cols);
    const p=expo(seg(t,t0+(i*37%n)/n*.14,t0+(i*37%n)/n*.14+.26)), s=sq*(.2+.8*p);
    ctx.globalAlpha=p*fade; ctx.fillStyle=(i===orIdx)?OR:'#d9d4ca';
    ctx.fillRect((c+.5)*cw-s/2,(r+.5)*ch-s/2,s,s);
  }
  ctx.globalAlpha=1;
}

// ---- wall of order cards ----
const FOODS=[['pizza','Farmhouse Pizza',329],['burrito','Paneer Burrito',219],['curry_rice','Curry Rice Bowl',189],['doughnut','Glazed Donut',99],['french_fries','Peri Peri Fries',129],['green_salad','Green Salad',179],['hamburger','Smash Burger',199],['hot_beverage','Masala Chai',49],['pancakes','Pancake Stack',159],['bubble_tea','Bubble Tea',149],['shortcake','Strawberry Shortcake',139],['steaming_bowl','Hakka Noodles',169],['stuffed_flatbread','Stuffed Paratha',119],['sushi','Sushi Roll',349],['taco','Paneer Taco',149]];
const CARDC=[[CAN,INK],[OR,'#fff'],['#fff0b8',INK],['#dff3e0',INK],['#ffd9c9',INK],['#1c1c1f','#fff']];
const WC=7, WR=9, PX=328, PY=418, WWD=WC*PX-28, WHT=WR*PY+209-28; const WCARD=[];
let WHTML=''; for(let r=0;r<WR;r++)for(let c=0;c<WC;c++){ const k=r*WC+c, f=FOODS[(k*7+r*3)%15], col=CARDC[(k*5+r*2)%6], l=c*PX, tp=r*PY+(c%2)*209;
  WCARD.push({cx:l+150-WWD/2, cy:tp+195-WHT/2});
  WHTML+=`<div class="wc" style="position:absolute;left:${l}px;top:${tp}px;width:300px;height:390px;border-radius:34px;background:${col[0]};color:${col[1]};box-shadow:0 18px 40px rgba(0,0,0,.35);overflow:hidden"><img src="assets/food/${f[0]}_3d.png" style="position:absolute;left:50px;top:30px;width:200px;height:200px"><div style="position:absolute;left:0;right:0;top:252px;text-align:center;font:700 28px/1.15 'Inter Display';padding:0 14px;white-space:normal">${f[1]}</div><div style="position:absolute;left:0;right:0;top:324px;text-align:center;font:600 26px Inter;opacity:.7">₹${f[2]}</div></div>`; }
WHTML=`<div class="wi" style="position:absolute;left:50%;top:50%;width:${WWD}px;height:${WHT}px;margin:${-WHT/2}px 0 0 ${-WWD/2}px">${WHTML}</div>`;

function renderAt(t){
  hideAll(); let bg=CAN; drawGrid(t);

  // ================= 1. light: the question (0 – 5.0) =================
  if(t<D){
    bg=CAN;
    put(P('wm',`Goorderly${DOT()}`,`font:700 38px "Inter Display";letter-spacing:-.02em;color:${INK};z-index:5`),90,222,{ax:0,ay:0,op:expo(seg(t,.1,.7))});
    BL('q1','Who owns',t,.45,2.3,90,640,118,INK,{z:5});
    BL('q2',`your customers<span style="color:${OR}">?</span>`,t,.85,2.3,90,770,fitSize('your customers?',900,118),INK,{z:5});
    BL('a1','On delivery apps,',t,2.55,3.95,90,640,76,GR,{w:700,z:5});
    BL('a2','not you'+DOT(),t,3.05,3.95,90,740,150,INK,{z:5});
    if(t>=3.85){ if(t<4.35) flood('fl',t,3.85,610,860,OR,.5); else put(P('ow','',`width:1080px;height:1920px;background:${OR};z-index:20`),0,0,{ax:0,ay:0}); }
  }

  // ================= 2. the drop: Order direct. + stack (5.0 – 9.5) =================
  if(t>=D && t<9.9){
    bg=DK;
    const rv=easeInOutCubic(seg(t,D,D+.45));
    if(rv<1){ const ow=P('ow','',`width:1080px;height:1920px;background:${OR};z-index:20`); put(ow,0,0,{ax:0,ay:0}); ow.style.clipPath=`inset(${rv*100}% 0 0 0)`; }
    const exitS=expoIn(seg(t,9.15,9.5));
    put(P('wm',`Goorderly${DOT()}`,`font:700 38px "Inter Display";letter-spacing:-.02em;color:#fff;z-index:30`),90,222,{ax:0,ay:0,op:1-exitS});
    if(t<B(3)+.3){
      const sl=spring(t-D), inP=seg(t,D,D+.28), ex=expoIn(seg(t,B(3)-.22,B(3)+.2));
      const sz=fitSize('direct.',900,236);
      const mk=(id,html,y)=>{ const el=P(id,html,`font-size:${sz}px;color:#fff;font-family:"Inter Display";font-weight:800;letter-spacing:-.04em;line-height:1;z-index:30`);
        put(el,90,y-ex*90,{ax:0,ay:0,s:1+.12*(1-Math.min(1.2,sl)),op:Math.min(1,inP*4)*(1-ex),blur:(1-inP)*16+ex*14}); };
      mk('o1','Order',640); mk('o2','direct'+DOT(),640+sz*1.02);
    }
    if(t>=B(3)-.1){
      put(P('lab','Goorderly gives you',`font:600 36px Inter;color:#8f8a82;z-index:30`),90,590-exitS*40,{ax:0,ay:0,op:seg(t,B(3)-.1,B(3)+.3)*(1-exitS)});
      const items=['your menu','your orders','your customers','your margin'], st=[B(3),B(4),B(5),B(6)];
      let y=780;
      items.forEach((txt,i)=>{
        if(t<st[i]) return;
        const nxt=i<3?st[i+1]:1e9, sh=easeInOutCubic(seg(t,nxt,nxt+.5)), size=lerp(fitSize(txt+'.',900,118),52,sh), inP=expo(seg(t,st[i],st[i]+.7));
        const el=P('s'+i,txt+DOT(),`font-family:"Inter Display";font-weight:800;letter-spacing:-.04em;line-height:1.04;color:#fff;z-index:30`); el.style.fontSize=size+'px';
        put(el,90,y+(1-inP)*46-exitS*60,{ax:0,ay:0,op:inP*lerp(1,.6,sh)*(1-exitS),blur:(1-inP)*16+exitS*12});
        y+=size*1.1;
      });
    }
  }

  // ================= 3. the grid doubles, then the wall (9.4 – 14.3) =================
  if(t>=9.3 && t<B(16)+.5){
    bg=DK;
    if(t>=B(8) && t<B(13)){
      let st=STEPS[0]; for(const s of STEPS) if(t>=s[0]) st=s;
      const pp=spring(t-st[0]), txt=st[1]===10?STAT_N+'+':String(st[1]);
      const fade=1;
      put(P('pill',pillHTML(txt,st[1]===1?'restaurant':'restaurants'),'z-index:15'),540,960,{s:.88+.12*Math.min(1,pp),op:Math.min(1,pp*3)*fade});
    }
    if(t>=B(13)){
      const wc=P('wclip',WHTML,'width:1080px;height:1920px;overflow:hidden;z-index:10'); put(wc,0,0,{ax:0,ay:0});
      const wi=wc.firstChild, cards=wc._cards||(wc._cards=[...wc.querySelectorAll('.wc')]);
      const dr=seg(t,B(13),B(16)+.5), cl=lerp(0,36,easeInOutCubic(seg(t,B(14),B(14)+.6)));
      wi.style.transform=`translate(${-dr*110}px,${dr*140}px) rotate(-14deg) scale(${1+.08*dr})`;
      wc.style.clipPath=`inset(0 0 ${cl}% 0)`;
      for(let i=0;i<cards.length;i++){ const d=Math.hypot(WCARD[i].cx,WCARD[i].cy)/1900*.4, p=expo(seg(t,B(13)+d,B(13)+d+.45));
        cards[i].style.transform=`scale(${(.55+.45*p).toFixed(3)})`; cards[i].style.opacity=p.toFixed(3); }
      put(P('pill2',pillHTML(STAT_N+'+','restaurants'),'z-index:15'),540,lerp(960,610,easeInOutCubic(seg(t,B(14),B(14)+.6))),{s:1,op:1});
      BL('u1',STAT_N+'+ restaurants.',t,B(14)+.15,B(16)-.1,90,1290,70,'#fff',{w:700});
      BL('u2','Orders, direct'+DOT(),t,B(15),B(16)-.1,90,1385,70,MUTE,{w:700});
    }
    // orange flood into the stat
    if(t>=B(16)) flood('fo',t,B(16),540,1330,OR,.45);
  }

  // ================= 4. the 22% (13.84 – 16.05) =================
  if(t>=B(16) && t<B(20)+.45){
    if(t>=B(16)+.45) bg=OR;
    const v=Math.round(STAT_PCT*easeOutCubic(seg(t,B(16)+.15,B(16)+.95)));
    BL('pc',`${v}%`,t,B(16)+.1,B(20)-.2,90,540,fitSize('22%',900,440),'#fff',{d:.5});
    BL('p1','of customers moved from',t,B(17),B(20)-.2,90,960,62,'#fff',{w:700});
    BL('p2','commission channels',t,B(18),B(20)-.2,90,1040,62,'#fff',{w:700});
    BL('p3','back to direct'+DOT(INK),t,B(19),B(20)-.2,90,1120,84,INK);
    if(t>=B(20)) flood('fd',t,B(20),540,960,DK,.4,25);
  }

  // ================= 5. wordmark + CTA, then the orange wave (16.05 – 20) =================
  if(t>=B(20)+.4){
    bg=DK;
    const t0=B(20)+.1, n=Math.min(9,Math.max(0,Math.floor((t-t0)/.08)+1)), size=fitSize('Goorderly.',880,176), WM='Goorderly';
    if(t>=t0){ let h=''; for(let i=0;i<n;i++){ const p=expo(seg(t,t0+i*.08,t0+i*.08+.22)); h+=`<span style="display:inline-block;opacity:${p.toFixed(3)};transform:translateY(${((1-p)*.25).toFixed(3)}em);filter:blur(${((1-p)*8).toFixed(1)}px)">${WM[i]}</span>`; }
      put(P('wmk',h+DOT(),`font-size:${size}px;color:#fff;font-family:"Inter Display";font-weight:800;letter-spacing:-.04em;line-height:1;z-index:30`),90,700,{ax:0,ay:0}); }
    BL('sub','Website · Kiosk · Direct orders',t,B(21),99,90,930,40,MUTE,{w:600,d:.6});
    if(t>=B(22)){ const p=spring(t-B(22));
      put(P('cta',`<div style="background:${OR};color:#fff;font:700 46px/1 'Inter Display';padding:34px 64px;border-radius:70px;display:inline-block;letter-spacing:-.01em">Book a free demo</div>`,'z-index:30'),90,1090,{ax:0,ay:0,s:.8+.2*Math.min(1,p),op:Math.min(1,p*3)});
      put(P('url','goorderly.in','font:600 46px Inter;color:#fff;z-index:30;letter-spacing:-.01em'),90,1240,{ax:0,ay:0,op:expo(seg(t,B(22)+.15,B(22)+.6))}); }
    // wave out
    const wp=easeInOutCubic(seg(t,18.55,19.25));
    if(t>=18.5){ put(P('wave','',`left:0;top:0;width:1180px;height:2400px;background:${OR};border-radius:50% 50% 0 0 / 170px 170px 0 0;z-index:60`),-50,lerp(1990,-440,wp),{ax:0,ay:0,blur:16}); }
    if(t>=19.0){ const e=expo(seg(t,19.0,19.6));
      put(P('endlogo',`<div style="width:210px;height:210px;border-radius:52px;background:#fff;display:flex;align-items:center;justify-content:center"><img src="assets/logo.png" style="width:150px;height:150px;border-radius:30px"></div>`,'z-index:70'),540,720,{s:.8+.2*e,op:e});
      put(P('endt','Order direct'+DOT('#fff'),'font:800 112px "Inter Display";letter-spacing:-.04em;color:#fff;z-index:70'),540,980,{op:e,blur:(1-e)*10});
      put(P('endu','goorderly.in','font:600 44px Inter;color:#fff;z-index:70;opacity:.92'),540,1120,{op:e*.92}); }
  }
  stage.style.background=bg;
}
