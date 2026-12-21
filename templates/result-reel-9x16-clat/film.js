// Achintya Gupta · AIR 2 · CLAT 2027 — result reel. 1080x1920, 30 fps, 30 s. renderAt(t) is a pure function of t.
const Y='#FFC400', K='#0a0a0a', RED='#E0242B', CR='#f6f1e6';
const stage=document.getElementById('stage'), fx=document.getElementById('fx'), pieces={};
const B=k=>8.05+0.5525*k;
function P(id,html=null,css=''){ if(!pieces[id]){const d=document.createElement('div');d.className='pc';fx.appendChild(d);pieces[id]=d;}
  const d=pieces[id]; d.style.display='block'; if(css&&d._c!==css){d.style.cssText+=';'+css;d._c=css;} if(html!==null&&d._h!==html){d.innerHTML=html;d._h=html;} return d; }
function hideAll(){for(const k in pieces)pieces[k].style.display='none';}
function put(el,x,y,o={}){const{s=1,op=1,blur=0,rot=0,ax=-50,ay=-50}=o;
  el.style.transform=`translate(${x}px,${y}px) translate(${ax}%,${ay}%) rotate(${rot}deg) scale(${s})`; el.style.opacity=op; el.style.filter=blur>.05?`blur(${blur}px)`:'none';}
const expo=x=>x>=1?1:1-Math.pow(2,-10*clamp01(x)), expoIn=x=>x<=0?0:Math.pow(2,10*(clamp01(x)-1));
const mcache={}; function W(text,font,ls='-.04em'){const k=font+text; if(mcache[k])return mcache[k]; const s=document.createElement('span');
  s.style.cssText=`position:absolute;visibility:hidden;white-space:pre;font:${font};letter-spacing:${ls}`; s.textContent=text; document.body.appendChild(s); const w=s.getBoundingClientRect().width; s.remove(); return mcache[k]=w;}
// masked line: text rises out of an invisible line, leaves upward
function ML(id,html,t,t0,t1,x,y,size,color,o={}){
  if(t<t0||t>=t1+.45){ if(pieces[id])pieces[id].style.display='none'; return; }
  const inP=expo(seg(t,t0,t0+(o.d||.65))), outP=expoIn(seg(t,t1,t1+.35));
  const el=P(id,`<div style="overflow:hidden;padding:.12em .3em .16em;margin:-.12em -.3em -.16em"><div style="transform:translateY(${((1-inP)*115-outP*115).toFixed(2)}%)">${html}</div></div>`,
    `font-size:${size}px;color:${color};font-family:${o.font||'"Inter Display"'};font-weight:${o.w||800};letter-spacing:${o.ls||'-.04em'};line-height:1.02;text-align:center;${o.extra||''}`);
  put(el,x,y);
}
function letters(text,t,t0,T,mode='in'){const n=text.length,dur=mode==='out'?.14:.34,step=n>1?T/n:0;
  return [...text].map((ch,i)=>{const p=expo(seg(t,t0+i*step,t0+i*step+dur)),o=mode==='out'?1-p:p,y=mode==='out'?-p*.3:(1-p)*.3;
  return `<span style="display:inline-block;white-space:pre;opacity:${o.toFixed(3)};transform:translateY(${y.toFixed(3)}em);filter:blur(${((1-o)*6).toFixed(2)}px)">${ch}</span>`}).join('');}
// colour flood from a point (overscaled so it clears the corners)
function flood(id,t,t0,x,y,color,dur=.38){ if(t<t0){ if(pieces[id])pieces[id].style.display='none'; return;} const p=easeOutCubic(seg(t,t0,t0+dur));
  const el=P(id,'',`width:200px;height:200px;border-radius:50%;background:${color}`); put(el,x,y,{s:p*26+.01}); }
// the rank counter (shared with make_sfx.py)
const CN0=2.9,CN1=7.3; const rankAt=t=>{const x=seg(t,CN0,CN1),p=1-Math.pow(1-x,2.2); return Math.max(3,Math.round(Math.exp(lerp(Math.log(50000),Math.log(3),p))));};

function renderAt(t){
  hideAll(); let bg=K;
  // ---------- A. build (0 – 8.05) ----------
  if(t<8.05){
    bg=K;
    ML('a1','Thousands of students.',t,.35,2.45,540,860,86,'#fff',{w:700,ls:'-.035em'});
    ML('a2','<span style="color:'+Y+'">One exam.</span>',t,1.25,2.45,540,980,86,'#fff',{w:700,ls:'-.035em'});
    if(t>=CN0-.1){
      const v=t<CN1?rankAt(t):3, txt=v.toLocaleString('en-IN'), fs=Math.min(560,Math.round(940/(txt.length*.6)));
      const inP=expo(seg(t,CN0-.1,CN0+.4)), push=1+.05*seg(t,CN1,8.05), shake=t>=7.467?0:0;
      put(P('lab','ALL INDIA RANK · CLAT 2027',`font:600 30px Inter;letter-spacing:.28em;color:${Y};text-align:center`),540,560,{op:inP});
      put(P('cnt',txt,`font-family:"Inter Display";font-weight:800;font-size:${fs}px;color:${Y};letter-spacing:-.04em;line-height:1;font-variant-numeric:tabular-nums`),540,960,{op:inP,s:push});
      put(P('cl','<div style="width:'+Math.round(820*seg(t,CN0,CN1))+'px;height:6px;background:'+Y+';border-radius:3px"></div>',''),540,1330,{ax:-50,op:inP*.9});
      put(P('cl2','<div style="width:820px;height:6px;background:#ffffff22;border-radius:3px"></div>',''),540,1330,{op:inP});
      pieces.cl2.style.zIndex=0; pieces.cl.style.zIndex=1;
    }
  }
  // ---------- B. the drop: AIR 2 ----------
  if(t>=8.05 && t<14.13){
    flood('fl1',t,8.05,540,960,Y); bg=t<8.05+.05?K:Y; if(t>=8.05) bg=K;
    const FS='800 330px "Inter Display"', wA=W('AIR',FS), w2=W('2',FS), gap=36, tot=wA+gap+w2;
    const slam=t>=8.05?spring(t-8.05):0, shrink=easeInOutCubic(seg(t,8.6,9.1));
    const sz=lerp(1100,330,shrink);
    const x2=lerp(540,540-tot/2+wA+gap+w2/2,shrink), y2=lerp(960,880,shrink);
    const outP=easeInOutCubic(seg(t,10.55,11.05)); // type scene leaves upward
    const up=-outP*700;
    if(t<10.95){
      put(P('two','2',`font-family:"Inter Display";font-weight:800;font-size:${sz}px;color:${K};letter-spacing:-.04em;line-height:1`),x2,y2+up+30*(1-Math.min(1,slam)) , {s:t<8.6?(.6+.4*slam)*(1+.5*(1-seg(t,8.05,8.2))):1,op:seg(t,8.05,8.1)});
      const aP=expo(seg(t,8.6,9.15));
      ML('air','AIR',t,8.62,10.55,540-tot/2+wA/2,880+up,330,K);
      if(pieces.air) put(pieces.air,540-tot/2+wA/2,880+up);
      put(P('tl','ALL INDIA RANK',`font:700 30px Inter;letter-spacing:.3em;color:${K};text-align:center`),540,640+up,{op:seg(t,8.9,9.2)});
      const pp=t>=B(2)?spring(t-B(2)):0;
      put(P('pill','<div style="background:'+K+';color:'+Y+';font:700 60px/112px Inter;letter-spacing:.04em;padding:0 56px;border-radius:60px">CLAT 2027</div>',''),540,1090+up,{s:.5+.5*pp,op:Math.min(1,pp*3)});
      ML('nm','Achintya Gupta',t,B(3),10.55,540,1260+up,112,K,{ls:'-.045em'});
      if(pieces.nm) put(pieces.nm,540,1260+up);
    }
    // portrait poster with depth (10.81 – 14.13): giant 2 behind, cut-out Achintya in front
    if(t>=B(5)-.35){
      const zp=expo(seg(t,B(5)-.35,B(5)+.55)), cp=expo(seg(t,B(5),B(5)+.75));
      const drift=seg(t,B(5),14.13);
      put(P('big2','2',`font-family:"Inter Display";font-weight:800;font-size:1500px;color:${K};letter-spacing:-.04em;line-height:1`),540,lerp(1500,800,zp),{s:1.04-.04*drift});
      const cut=P('cut','<img src="assets/portrait_cut.png" style="width:1120px;display:block;-webkit-mask-image:linear-gradient(#000 82%,transparent 99%);filter:drop-shadow(0 30px 40px rgba(80,50,0,.38))">','');
      put(cut,540,lerp(2300,1090,cp),{s:1+.05*drift,ay:-100,ax:-50}); // image bottom sits at y=1090+? (anchored below)
      const np=t>=B(6)?spring(t-B(6)):0;
      put(P('plate',`<div style="background:${K};border-radius:34px;padding:34px 60px 30px;text-align:center;box-shadow:0 30px 60px rgba(0,0,0,.35)"><div style="font:800 76px 'Inter Display';letter-spacing:-.03em;color:#fff;line-height:1">Achintya Gupta</div><div style="margin-top:14px;font:700 30px Inter;letter-spacing:.26em;color:${Y}">AIR 2 · CLAT 2027</div></div>`,''),540,1430,{s:.5+.5*np,op:Math.min(1,np*3)});
      const bp=t>=B(7)?spring(t-B(7)):0;
      put(P('badge',`<div style="width:230px;height:230px;border-radius:50%;background:${RED};color:#fff;display:flex;align-items:center;justify-content:center;font:800 40px/1.15 'Inter Display';text-align:center;letter-spacing:.04em;box-shadow:0 24px 50px rgba(120,0,0,.4)">ALL<br>INDIA<br>RANK</div>`,''),905,310,{s:.2+.8*bp,rot:12*bp,op:Math.min(1,bp*4)});
    }
  }
  // ---------- C. the team (14.13 – 19.1) ----------
  if(t>=14.13 && t<19.1){
    bg=K; flood('fl2',t,B(11)-.05,540,960,K,.3);
    ML('c1','Behind every rank,',t,B(11),B(19)-.1,540,250,84,'#fff',{w:700,ls:'-.035em'});
    ML('c2','<span style="color:'+Y+'">a team.</span>',t,B(12),B(19)-.1,540,345,84,'#fff',{w:700,ls:'-.035em'});
    const rp=easeInOutCubic(seg(t,B(12),B(12)+.75)), zoom=t<B(15)?lerp(1.12,1.0,seg(t,B(12),B(15))):lerp(1.0,1.42,seg(t,B(15),B(19),easeInOutCubic));
    const CW=820,CH=1093, cx=540, cy=1010;
    const card=P('gcard',`<img src="assets/group.jpg" style="width:100%;height:100%;object-fit:cover;display:block;transform:scale(${zoom});transform-origin:55.2% 58.2%">`,
      `width:${CW}px;height:${CH}px;border-radius:44px;overflow:hidden;`);
    card.style.clipPath=`inset(${(1-rp)*100}% 0 0 0 round 44px)`; put(card,cx,cy);
    // spotlight + push-in on Achintya
    const sp=easeInOutCubic(seg(t,B(15),B(15)+.6));
    const k=CW/960, hx=cx-CW/2+530*k, hy=cy-CH/2+745*k;
    const rad=lerp(900,210,sp)*zoom*(CW/820);
    const dim=P('spot','',`width:${CW}px;height:${CH}px;border-radius:44px;pointer-events:none`);
    dim.style.background=`radial-gradient(ellipse ${rad*.62}px ${rad}px at ${530*k*1+0}px ${745*k}px, rgba(10,10,10,0) 0%, rgba(10,10,10,0) 55%, rgba(10,10,10,${.80*sp}) 100%)`;
    dim.style.clipPath=`inset(${(1-rp)*100}% 0 0 0 round 44px)`; put(dim,cx,cy);
    if(t>=B(15)){
      const lp=t>=B(16)?spring(t-B(16)):0;
      put(P('chip',`<div style="background:${Y};color:${K};font:700 40px/80px Inter;padding:0 36px;border-radius:42px;box-shadow:0 14px 30px rgba(0,0,0,.45)">Achintya · AIR 2</div>`,''),hx,hy-330*zoom,{s:.4+.6*lp,op:Math.min(1,lp*3)});
    }
    const sub=seg(t,B(17),B(17)+.5,easeOutCubic)*(1-seg(t,B(19)-.1,B(19)+.1));
    put(P('capt','Law Prep Tutorial · Delhi',`font:600 28px Inter;letter-spacing:.24em;color:${Y};text-transform:uppercase`),540,1640,{op:sub});
  }
  // ---------- D. kinetic result (19.10 – 25.72) ----------
  if(t>=19.1 && t<25.72){
    // alternating floods
    bg=K;
    if(t<B(22)){ bg=K; flood('fd1',t,B(20),540,960,Y,.3); ML('d1','Hard<br>work.',t,B(20)+.08,B(22)-.05,540,960,300,K,{extra:'line-height:.95'}); }
    else if(t<B(24)){ bg=K; flood('fd2',t,B(22),540,960,K,.3); ML('d2','Right<br><span style="color:'+Y+'">guidance.</span>',t,B(22)+.08,B(24)-.05,540,960,215,'#fff',{extra:'line-height:.98'}); }
    else if(t<B(27)){
      bg=Y; // result card
      const cp=expo(seg(t,B(24),B(24)+.7)), out=easeInOutCubic(seg(t,B(27)-.3,B(27)+.25));
      const rows=[['Candidate','Achintya Gupta'],['Exam','CLAT 2027'],['All India Rank','2']];
      const html=`<div style="width:860px;background:#fff;border-radius:44px;padding:52px 56px 44px;box-shadow:0 40px 90px rgba(90,60,0,.35);font-family:Inter">
        <div style="font:700 26px Inter;letter-spacing:.28em;color:#999">RESULT</div>
        ${rows.map((r,i)=>`<div style="display:flex;justify-content:space-between;align-items:baseline;border-bottom:2px solid #eee;padding:34px 0 28px;opacity:${seg(t,B(24)+.35+i*.18,B(24)+.6+i*.18)}"><span style="font:600 34px Inter;color:#888">${r[0]}</span><span style="font:800 ${i==2?'120':'58'}px 'Inter Display';letter-spacing:-.03em;color:${i==2?RED:K}">${r[1]}</span></div>`).join('')}
        <div style="height:30px"></div></div>`;
      put(P('rcard',html,''),540,lerp(1500,900,cp)-out*1300,{rot:-2.5*(1-cp)+1.2});
      const sp=t>=B(26)?spring(t-B(26),1.4):0;
      put(P('stamp',`<div style="border:12px solid ${RED};color:${RED};border-radius:26px;padding:6px 40px;font:800 150px/1.05 'Inter Display';letter-spacing:-.02em;background:#ffffffdd">AIR 2</div>`,''),700,1270-out*1300,{s:t>=B(26)?1+.9*(1-Math.min(1,sp)):0,rot:-9,op:t>=B(26)?Math.min(1,sp*5)*1:0});
    }
    else if(t<B(29)){ bg=K; flood('fd3',t,B(27)-.2,540,960,K,.3); ML('d3','Remember<br>the name.',t,B(27)+.05,B(29)-.05,540,960,170,'#fff',{extra:'line-height:1'}); }
    else {
      bg=K; flood('fd4',t,B(29)-.05,540,960,K,.2);
      const n1=P('n1','',`font-size:236px;color:${Y};text-align:center;line-height:.98`); n1.className='pc big'; n1.innerHTML=letters('Achintya',t,B(29),.3)+'<br>'+letters('Gupta',t,B(29)+.12,.25);
      put(n1,540,880,{op:1-seg(t,B(31)-.02,B(31)+.1)});
      // yellow flash + AIR 2
      if(t>=B(31)){ flood('fd5',t,B(31),540,960,Y,.3); const sp=spring(t-B(31)-.04,1.3);
        put(P('air2','AIR 2',`font-family:"Inter Display";font-weight:800;font-size:330px;color:${K};letter-spacing:-.04em;line-height:1`),540,960,{s:t>=B(31)+.04?.7+.3*Math.min(sp,1.3):0}); }
      if(t>=B(31)){ // confetti burst
        const dt=t-B(31); const cols=[K,RED,'#fff',K,Y];
        for(let i=0;i<46;i++){ const r1=((i*7919)%1000)/1000, r2=((i*104729)%1000)/1000, r3=((i*15485863)%1000)/1000;
          const ang=-Math.PI/2+(r1-.5)*2.6, v=900+r2*1100, x=540+Math.cos(ang)*v*dt*.55, y=1500+Math.sin(ang)*v*dt+1700*dt*dt*.5;
          const w=14+r3*18; put(P('cf'+i,'',`width:${w}px;height:${w*1.7}px;background:${cols[i%5]};border-radius:3px`),x,y,{rot:dt*(260+r3*500)*(i%2?1:-1),op:1-seg(t,25.45,25.7)}); }
      }
    }
  }
  // ---------- E. quiet (25.72 – 27.29) ----------
  if(t>=25.72 && t<27.29){
    bg=K; flood('fq',t,25.72,540,960,K,.2);
    const p=easeOutCubic(seg(t,25.95,26.55)), o=1-seg(t,27.05,27.25);
    put(P('cg','Congratulations',`font-family:Serif;font-style:italic;font-size:150px;color:#fff;letter-spacing:-.01em;line-height:1`),540,900,{op:p*o,blur:(1-p)*10,s:.96+.04*p});
    put(P('cg2','Achintya Gupta · AIR 2 · CLAT 2027',`font:600 30px Inter;letter-spacing:.22em;color:${Y};text-transform:uppercase`),540,1010,{op:seg(t,26.4,26.9)*o});
  }
  // ---------- F. call to action (27.29 – 30) ----------
  if(t>=27.29){
    bg=K; flood('fe',t,27.29,540,960,Y,.3);
    const a=P('e1','',`font-size:156px;color:${K};text-align:center;line-height:.98`); a.className='pc big';
    a.innerHTML=letters('Your name',t,27.32,.22)+'<br>'+letters('could be next.',t,27.45,.3); put(a,540,820);
    const dp=t>=27.95?spring(t-27.95):0;
    put(P('dom',`<div style="background:${K};color:${Y};font:700 46px/104px Inter;letter-spacing:.01em;padding:0 54px;border-radius:56px">lawpreptutorialdelhi.com</div>`,''),540,1090,{s:.5+.5*dp,op:Math.min(1,dp*3)});
    put(P('lp','Law Prep Tutorial · Delhi',`font:700 26px Inter;letter-spacing:.26em;color:${K};text-transform:uppercase`),540,1200,{op:seg(t,28.2,28.6)});
  }
  stage.style.background=bg;
}
window.renderAt=renderAt;
