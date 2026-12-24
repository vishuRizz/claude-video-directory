// GoOrderly vs uEngage · "The way forward" · 1920x1080 website film. Timed to vo/words.json.
// Figures: goorderly.in/compare/goorderly-vs-uengage (uEngage prices checked 23 Nov 2026).
const OFF='#f4f4f3';
const fmtIN=n=>'₹'+Math.round(n).toLocaleString('en-IN');
// cover-fit photo into rounded rect
function photo(img,x,y,w,h,r,o={}){const {z=1,ox=0,oy=0,grey=0,dim=0,blur=0}=o;c.save();rr(x,y,w,h,r);c.clip();
 const s=Math.max(w/img.width,h/img.height)*z,iw=img.width*s,ih=img.height*s;const f=[];if(grey>0)f.push(`grayscale(${grey})`);if(blur>.3)f.push(`blur(${blur}px)`);if(f.length)c.filter=f.join(' ');
 c.drawImage(img,x+(w-iw)/2+ox,y+(h-ih)/2+oy,iw,ih);c.filter='none';if(dim>0){c.fillStyle=`rgba(0,0,0,${dim})`;c.fillRect(x,y,w,h)}c.restore()}
// word rise at any anchor. align 'left' | 'center'
function riseAt(parts,x0,y,size,t,t0,st=.09,dur=.7,w=600,align='left',ls=-.03){const font=F(w,size),L=size*ls,sp_=tw(' ',font,L);
 const ws=parts.map(p=>tw(p[0],font,L));const tot=ws.reduce((a,b)=>a+b,0)+sp_*(parts.length-1);let x=align=='center'?x0-tot/2:x0;
 parts.forEach((p,i)=>{const t1=Array.isArray(t0)?t0[i]:t0+i*st;const k=seg(t,t1,t1+dur);if(k>0){const e=eox(k);c.save();c.beginPath();c.rect(x-size*.1,y-size*.8,ws[i]+size*.3,size*1.6);c.clip();
  c.globalAlpha*=cl(k*2.2);if(k<.6)c.filter=`blur(${((1-k/.6)*6).toFixed(1)}px)`;txt(p[0],x,y+(1-e)*size*1.05,font,p[1],'left','middle',L);c.restore()}x+=ws[i]+sp_})}
function shadow(x,y,w,h,r,op=.12,blur=50,dy=26){c.save();c.globalAlpha*=op;c.filter=`blur(${blur}px)`;rr(x+16,y+dy,w-32,h,r);c.fillStyle='#000';c.fill();c.restore()}
function chip(s,x,y,font,bgc,fg,padX=22,h=46){const w=tw(s,font)+padX*2;rr(x,y-h/2,w,h,h/2);c.fillStyle=bgc;c.fill();txt(s,x+padX,y+1,font,fg);return w}

// ---------- S1 · real restaurants, old tech (0–5.0) ----------
const MOS=[['thali_dark',60,60,520,960],['dining_busy',600,60,760,470],['rider_night',600,550,760,470],['paneer_slate',1380,60,480,600],['skewers_dark',1380,680,480,340]];
// depth mosaic: each photo has its own depth so the push-in has parallax
function mosaic(t,o){const {prog,grey,dim,enter=1,t0=0,blurBase=0}=o;
 MOS.forEach(([n,x,y,w,h],i)=>{const k=enter>=1?1:seg(t,t0+i*.12,t0+1.05+i*.12);if(k<=0)return;const e=eox(k);const dep=[1.0,.55,.8,1.25,.7][i];
  const zi=1+prog*.07*dep;const cx=x+w/2,cy=y+h/2;const px=CX+(cx-CX)*zi,py=CY+(cy-CY)*zi;
  c.save();c.globalAlpha*=cl(k*2);const s=lerp(.92,1,e)*zi;c.translate(px,py);c.scale(s,s);c.translate(-cx,-cy);
  photo(PH[n],x,y,w,h,26,{z:1.14-prog*.1*dep,ox:(i%2?-1:1)*prog*26*dep,oy:-prog*14*dep,grey,dim,blur:blurBase+(1-cl(k*1.6))*14});c.restore()})}
function textGlow(y,w,h,a=.5){c.save();c.globalAlpha*=a;c.filter='blur(60px)';c.fillStyle='#000';c.beginPath();c.ellipse(CX,y,w,h,0,0,Math.PI*2);c.fill();c.restore()}
function s1(t){bg('#000');const grey=eio(seg(t,3.7,4.5));const push=ein(seg(t,4.6,5.0));
 c.save();c.translate(CX,CY);c.scale(1+push*.25,1+push*.25);c.translate(-CX,-CY);
 mosaic(t,{prog:seg(t,0,5),grey,dim:lerp(.26,.6,grey),enter:0,t0:.05});c.restore();
 textGlow(CY,760,120,.55);
 blurOut(seg(t,2.5,2.85),()=>riseAt([['Indian','#fff'],['restaurants','#fff'],['are','#fff'],['changing.','#fff']],CX,CY,104,t,[.2,.55,1.5,1.66],0,.7,600,'center'),-50);
 riseAt([['The','#fff'],['tech','#fff'],['running','#fff'],['them','#fff'],['hasn\'t.','rgba(255,255,255,.5)']],CX,CY,104,t,[2.72,2.84,3.12,3.45,3.9],0,.7,600,'center');
 const wf=seg(t,4.75,5.0);if(wf>0){c.fillStyle='#fff';c.globalAlpha=eio(wf);c.fillRect(0,0,W,H);c.globalAlpha=1}}

// ---------- S2 · fees climb with sales (5.0–8.1) ----------
const CH0={x:300,y:900,w:1120,h:470};
const sales=u=>Math.pow(u,1.5),feeR=u=>.58*Math.pow(u,1.5);
function chartLine(f,p,col,lw,x0=CH0.x,y0=CH0.y,w=CH0.w,h=CH0.h,fill){if(p<=0)return null;c.beginPath();const N=80;let lx,ly;
 for(let i=0;i<=N*p;i++){const u=i/N;lx=x0+u*w;ly=y0-f(u)*h;i?c.lineTo(lx,ly):c.moveTo(lx,ly)}
 if(fill){c.save();c.lineTo(lx,y0);c.lineTo(x0,y0);c.closePath();c.fillStyle=fill;c.fill();c.restore();c.beginPath();for(let i=0;i<=N*p;i++){const u=i/N;const X=x0+u*w,Y=y0-f(u)*h;i?c.lineTo(X,Y):c.moveTo(X,Y)}}
 c.strokeStyle=col;c.lineWidth=lw;c.lineCap='round';c.lineJoin='round';c.stroke();return [lx,ly]}
function tag(s,x,y,bgc,fg,font=F(600,26)){const w=tw(s,font)+36;if(x+w>W-40)x=x-56-w;rr(x,y-24,w,48,24);c.fillStyle=bgc;c.fill();txt(s,x+18,y+1,font,fg);return w}
function drawChart(t,box,p1,p2,feeF,feeCol,feeTag,salesTag){const {x,y,w,h}=box;
 c.fillStyle='#efefef';for(let g=1;g<=3;g++)c.fillRect(x,y-h*g/3,w,1);c.fillStyle=HAIR;c.fillRect(x,y,w,2);
 const a=chartLine(sales,p1,INK,9,x,y,w,h,'rgba(0,0,0,.035)');const b=chartLine(feeF,p2,feeCol,9,x,y,w,h,feeCol==OR?null:'rgba(0,0,0,.05)');
 if(a){c.fillStyle=INK;c.beginPath();c.arc(a[0],a[1],13,0,Math.PI*2);c.fill();c.fillStyle='#fff';c.beginPath();c.arc(a[0],a[1],5,0,Math.PI*2);c.fill();if(salesTag&&p1>.15)tag(salesTag,a[0]+28,a[1]-6,INK,'#fff')}
 if(b){c.fillStyle=feeCol;c.beginPath();c.arc(b[0],b[1],13,0,Math.PI*2);c.fill();c.fillStyle='#fff';c.beginPath();c.arc(b[0],b[1],5,0,Math.PI*2);c.fill();if(feeTag&&p2>.15)tag(feeTag,b[0]+28,b[1]+(feeCol==OR?-40:4),feeCol==OR?OR:'#e6e6e6',feeCol==OR?'#fff':'#444')}
 return [a,b]}
function s2(t){bg('#fff');const dr=seg(t,5,8.1);const z=1+dr*.04;c.save();c.translate(CX,CY);c.scale(z,z);c.translate(-CX-dr*20,-CY-dr*10);
 riseAt([['The',INK],['more',INK],['you',INK],['sell,',INK]],CH0.x,200,80,t,[5.35,5.5,5.6,5.7],0,.7,600);
 riseAt([['the',GR],['more',GR],['you',GR],['pay.',GR]],CH0.x,295,80,t,[6.95,7.08,7.3,7.45],0,.7,600);
 const p1=eio(seg(t,5.5,7.4)),p2=eio(seg(t,6.0,7.8));const ft=fq(t);const q1=eio(seg(ft,5.5,7.4)),q2=eio(seg(ft,6.0,7.8));
 drawChart(t,CH0,p1,p2,feeR,'#a9a9a9',`2% fee · ₹${Math.round((2+8*q2)*2)}k / month`,`Sales · ₹${Math.round(2+8*q1)}L / month`);
 c.restore();const wo=seg(t,7.95,8.1);if(wo>0){c.fillStyle=OFF;c.globalAlpha=eio(wo);c.fillRect(0,0,W,H);c.globalAlpha=1}}

// ---------- S3 · the fee stack (8.1–14.3) ----------
const FEES=[[8.3,'2%','on every order','transaction charge that grows with your sales'],[10.22,'₹3–5','on every delivery','per own-fleet delivery task, + GST'],[12.28,'+₹55,000','for the add-ons','kiosk ₹15k · WhatsApp ₹20k · loyalty ₹20k']];
function s3(t){bg(OFF);const jam=eio(seg(t,13.5,14.2));
 const lk=seg(t,8.15,8.6);if(lk>0){c.save();c.globalAlpha=eo(lk);const w=chip('uEngage · published pricing',CX-200,150,F(500,26),'#e7e7e5','#555');c.restore()}
 c.save();c.globalAlpha=eo(seg(t,8.4,8.9))*(1-jam*.0);txt('Source: uengage.io/pricing, checked 23 Nov 2026. Excludes GST.',CX,1036,F(400,21),'#9a9a9a','center');c.restore();
 const cw=1240,ch=250;
 FEES.forEach(([T,big,l1,l2],i)=>{const k=seg(t,T,T+.65);if(k<=0)return;const e=eox(k);
  let d=0;for(let j=i+1;j<FEES.length;j++)d+=eio(seg(t,FEES[j][0],FEES[j][0]+.6));
  const y=CY-10-d*128+(1-e)*220+jam*30,s=(1-d*.075)*lerp(1.05,1,e)*(1-jam*.03),x=CX;
  c.save();c.translate(x,y);c.scale(s,s);c.globalAlpha=cl(k*2.4)*(1-d*.3);if(k<.5)c.filter=`blur(${((1-cl(k*2))*8).toFixed(1)}px)`;
  shadow(-cw/2,-ch/2,cw,ch,40,.10+.04*(1-d));rr(-cw/2,-ch/2,cw,ch,40);c.fillStyle='#fff';c.fill();c.lineWidth=1.5;c.strokeStyle='#e8e8e8';c.stroke();
  c.globalAlpha*=1-cl(d)*.92;
  txt(big,-cw/2+80,6,F(700,i==2?112:128),INK,'left','middle',-4);
  const bx=-cw/2+(i==2?700:520);txt(l1,bx,-24,F(600,44),INK,'left','middle',-1);txt(l2,bx,34,F(400,i==2?24:28),GR);
  c.restore()});
 const ft=fq(t);const tally=120000*eio(seg(ft,8.55,9.35))+24000*eio(seg(ft,10.45,11.05))+55000*eio(seg(ft,12.5,13.15));
 const tk=seg(t,8.5,8.95);if(tk>0){c.save();c.globalAlpha=eo(tk)*(1-jam*.0);txt('Added on top, year one',CX,860,F(500,26),GR,'center');
  txt(fmtIN(tally)+(tally>=198999?'+':''),CX,930,F(700,72),INK,'center','middle',-2);c.restore()}
 c.save();c.globalAlpha=eo(seg(t,8.6,9.1));txt('Year-one tally at ₹5 lakh a month in direct sales and 500 deliveries a month.',CX,1000,F(400,21),'#9a9a9a','center');c.restore();
 const cut=seg(t,14.18,14.3);if(cut>0){c.fillStyle='#000';c.globalAlpha=cut;c.fillRect(0,0,W,H);c.globalAlpha=1}}

// ---------- S4 · logo, hard cut to black (14.3–16.3) ----------
function logoBuild(t,T0,ink,cy=CY,sz=1){const lk=seg(t,T0,T0+.45);const ls=lerp(150,120,sp(seg(t,T0+.1,T0+.8),7,5))*sz;const rv=seg(t,T0+.35,T0+1.0);
 const wf=F(700,96*sz),wm='GoOrderly',wl=-3*sz,ww=tw(wm,wf,wl);const gw=ls+26*sz+ww;const gx=CX-gw/2;
 c.save();c.globalAlpha=eo(lk);if(lk<1)c.filter=`blur(${(1-lk)*16}px)`;c.drawImage(LOGO,gx,cy-ls/2+(1-eo(lk))*30,ls,ls);c.restore();
 if(rv>0){const tx=gx+ls+26*sz;const edge=160;const px=tx-edge+(ww+edge*2)*eio(rv);
  const L2=document.createElement('canvas');L2.width=W;L2.height=240;const l2=L2.getContext('2d');cSwap(l2,()=>{txt(wm,tx,120,wf,ink,'left','middle',wl)});
  l2.globalCompositeOperation='destination-in';const g=l2.createLinearGradient(px-edge,0,px,0);g.addColorStop(0,'rgba(0,0,0,1)');g.addColorStop(1,'rgba(0,0,0,0)');l2.fillStyle=g;l2.fillRect(0,0,W,240);
  c.drawImage(L2,0,cy-120)}}
function s4(t){bg('#000');logoBuild(t,14.42,'#fff',CY-30);
 const k=seg(t,15.25,15.7);if(k>0){c.save();c.globalAlpha=eo(k);if(k<.6)c.filter=`blur(${(1-k/.6)*6}px)`;txt('flips that.',CX,CY+100+(1-eox(k))*14,F(500,48),'rgba(255,255,255,.62)','center');c.restore()}}

// ---------- S5 · flat fee, zero commission (16.3–19.4) ----------
function s5(t){bg('#fff');const ex=seg(t,19.2,19.4);
 const m=eio(seg(t,16.32,16.95)),q=eio(seg(t,16.95,17.55));
 const box={x:lerp(CH0.x,300,q),y:lerp(CH0.y,990,q),w:lerp(CH0.w,1320,q),h:lerp(CH0.h,230,q)};
 const feeM=u=>lerp(feeR(u),.03,m);const fc=m>.55?OR:'#a9a9a9';
 c.save();c.globalAlpha=1-q*.55;const pr=drawChart(t,box,1,1,feeM,fc,m>.55?'GoOrderly · one flat fee':'2% fee · ₹20k / month',q<.3?'Sales · ₹10L / month':null);c.restore();
 if(m>.55&&m<1){c.save();c.globalAlpha=(1-m)*1.6;c.strokeStyle=OR;c.lineWidth=2;c.beginPath();c.arc(pr[1][0],pr[1][1],13+(m-.55)*160,0,Math.PI*2);c.stroke();c.restore()}
 if(q>0){c.save();c.globalAlpha=q;txt('Your sales',box.x+box.w-10,box.y-box.h-30,F(500,24),'#a9a9a9','right');c.restore()}
 riseAt([['₹3,000',INK]],600,430,200,t,16.85,0,.75,700,'center',-.04);
 c.save();c.globalAlpha=eo(seg(t,17.15,17.6));txt('per outlet, per month',600,575,F(500,38),INK,'center');txt('free setup on an annual plan',600,628,F(400,28),GR,'center');c.restore();
 const vl=eio(seg(t,17.3,17.9));c.fillStyle=HAIR;c.fillRect(CX-1,520-170*vl,2,340*vl);
 riseAt([['0%',OR]],1330,430,200,t,17.66,0,.75,700,'center',-.04);
 c.save();c.globalAlpha=eo(seg(t,17.95,18.4));txt('commission on direct orders',1330,575,F(500,38),INK,'center');txt('website, kiosk and apps',1330,628,F(400,28),GR,'center');c.restore();
 if(ex>0){c.fillStyle='#000';c.globalAlpha=eio(ex);c.fillRect(0,0,W,H);c.globalAlpha=1}}

// ---------- S6 · built around your brand (19.4–24.4) ----------
const SITE={w:1280,h:820,in:22},KIOSK={w:640,h:1080,in:30},PHN={w:430,h:900,in:18};
let _dv=null;function devs(){return _dv||(_dv={
 site:makeDevice({W,H,w:SITE.w,h:SITE.h,r:44,d:28,b:10,screen:{inset:SITE.in,r:24},D:3600}),
 kiosk:makeDevice({W,H,w:KIOSK.w,h:KIOSK.h,r:44,d:70,b:16,screen:{inset:KIOSK.in,r:22},D:3600}),
 phone:makeDevice({W,H,w:PHN.w,h:PHN.h,r:72,d:34,b:12,screen:{inset:PHN.in,r:56},D:3600,body:[.42,.42,.44]})})}
function uiCanvas(w,h,fn){const k=document.createElement('canvas');k.width=w*2;k.height=h*2;const x=k.getContext('2d');x.scale(2,2);cSwap(x,()=>{const _W=w;fn(w,h)});return k}
let _ui=null;function UI(){if(_ui)return _ui;const DK='#0c0c0c',D2='#191919',MUT='#8f8f8f';
 const fade=(x,y,w,h,col)=>{const g=c.createLinearGradient(x,0,x+w,0);g.addColorStop(0,col);g.addColorStop(1,'rgba(12,12,12,0)');c.fillStyle=g;c.fillRect(x,y,w,h)};
 const site=uiCanvas(SITE.w-SITE.in*2,SITE.h-SITE.in*2,(w,h)=>{c.fillStyle=DK;c.fillRect(0,0,w,h);
  photo(PH.dal_pot,470,0,w-470,h,0,{z:1.08,ox:40});fade(470,0,260,h,DK);
  txt('Saffron House',48,58,F(700,28),'#fff','left','middle',-.6);
  [['Menu',w-430],['Reserve',w-340]].forEach(([s,x])=>txt(s,x,58,F(500,20),'rgba(255,255,255,.82)'));
  rr(w-218,34,176,48,24);c.fillStyle='#fff';c.fill();txt('Order now',w-130,59,F(600,20),INK,'center');
  txt('ORDER DIRECT',48,236,F(600,17),OR,'left','middle',3);
  txt('Dal',48,304,F(700,78),'#fff','left','middle',-2.5);txt('Makhani',48,384,F(700,78),'#fff','left','middle',-2.5);
  txt('Slow-cooked overnight. Finished with butter.',48,446,F(400,22),MUT);
  txt('₹329',48,516,F(600,40),'#fff');rr(178,484,250,66,33);c.fillStyle=OR;c.fill();txt('Add to order',303,518,F(600,22),'#fff','center');
  [['Paneer Tikka','₹319','paneer_slate'],['Tandoori Platter','₹429','skewers_dark']].forEach(([n,p,im],i)=>{const x=48+i*214;rr(x,612,200,124,18);c.fillStyle=D2;c.fill();
   photo(PH[im],x+10,622,72,104,12,{z:1.2});txt(n.split(' ')[0],x+96,650,F(600,18),'#fff');txt(n.split(' ')[1],x+96,674,F(600,18),'#fff');txt(p,x+96,706,F(500,17),MUT)})});
 const kiosk=uiCanvas(KIOSK.w-KIOSK.in*2,KIOSK.h-KIOSK.in*2,(w,h)=>{c.fillStyle='#fff';c.fillRect(0,0,w,h);
  photo(PH.spread_slate,0,0,w,440,0,{z:1.05});
  txt('SAFFRON HOUSE',36,488,F(600,17),GR,'left','middle',3);txt('Tap to order',36,540,F(700,56),INK,'left','middle',-2);
  let x=36;[['Mains',1],['Tandoor',0],['Breads',0]].forEach(([s,on])=>{const ww=tw(s,F(600,22))+44;rr(x,600,ww,52,26);c.fillStyle=on?INK:'#f1f1f0';c.fill();txt(s,x+22,627,F(600,22),on?'#fff':INK);x+=ww+12});
  [['Paneer Tikka','₹319','paneer_slate'],['Tandoori Platter','₹429','skewers_dark']].forEach(([n,p,im],i)=>{const y=686+i*116;photo(PH[im],36,y,96,96,20,{z:1.15});txt(n,154,y+34,F(600,26),INK);txt(p,154,y+68,F(500,22),GR);
   rr(w-122,y+25,86,46,23);c.fillStyle=INK;c.fill();txt('Add',w-79,y+49,F(600,20),'#fff','center')});
  rr(36,h-110,w-72,80,22);c.fillStyle=OR;c.fill();txt('Start order',w/2,h-70,F(600,28),'#fff','center')});
 const phone=uiCanvas(PHN.w-PHN.in*2,PHN.h-PHN.in*2,(w,h)=>{c.fillStyle=DK;c.fillRect(0,0,w,h);
  txt('9:41',34,36,F(600,17),'#fff');txt('Good evening',28,104,F(700,32),'#fff','left','middle',-1);txt('Saffron House',28,140,F(500,18),MUT);
  photo(PH.tandoori_chicken,24,176,w-48,300,26,{z:1.12});txt('YOUR USUAL',28,512,F(600,14),MUT,'left','middle',2.5);txt('Tandoori Chicken',28,546,F(700,26),'#fff','left','middle',-.6);txt('₹449',w-28,546,F(600,22),'#fff','right');
  rr(24,588,w-48,64,32);c.fillStyle=OR;c.fill();txt('Reorder',w/2,621,F(600,22),'#fff','center');
  rr(24,676,w-48,96,22);c.fillStyle=D2;c.fill();photo(PH.thali_dark,38,690,68,68,14,{z:1.2});txt('Weekend thali',122,712,F(600,19),'#fff');txt('Free dessert over ₹799',122,742,F(400,16),MUT);
  c.fillStyle='#222';c.fillRect(0,h-84,w,1);['Home','Menu','Orders','Profile'].forEach((s,i)=>txt(s,w/8+i*w/4,h-46,F(i==0?600:500,15),i==0?'#fff':'#666','center'))});
 return _ui={site,kiosk,phone}}
function s6(t){bg('#000');const D=devs(),U=UI();const rv=eio(seg(t,19.4,19.9));const dr=seg(t,19.4,24.4);const rid=eio(seg(t,22.4,23.0));
 // background photo reveal
 const ins=(1-rv)*360;photo(PH.dining_warm,ins*1.78,ins,W-ins*3.56,H-ins*2,lerp(60,0,rv),{z:1.1-dr*.06,blur:8,dim:.5});
 if(rid>0){c.save();c.globalAlpha=rid;photo(PH.rider_night,0,0,W,H,0,{z:1.12-seg(t,22.4,24.4)*.06,ox:-seg(t,22.4,24.4)*40,dim:.42});c.restore()}
 const SH=[[D.site,U.site,960,520,.58,19.75,0],[D.kiosk,U.kiosk,395,600,.6,20.42,.42],[D.phone,U.phone,1535,620,.66,20.98,-.42]];
 c.save();const dz=1-rid*.18;c.globalAlpha=1-rid;if(rid>0)c.filter=`blur(${rid*14}px)`;
 [1,2,0].forEach(i=>{const [dev,ui,x,y,s,T,ry]=SH[i];const k=seg(t,T,T+.9),e=eox(k);if(k<=0)return;const sp_=sp(seg(t,T,T+1.1),6,5);
  const pose={x:CX+(x-CX)*dz,y:y+(1-e)*520-dr*10,s:s*dz*lerp(.9,1,e),rx:lerp(.6,.06,sp_),ry:ry+(1-e)*(ry?ry*.6:-.4)-(dr-.5)*.12,rz:(1-e)*.08,glow:1.15};
  c.save();c.globalAlpha*=cl(k*3);c.filter='blur(40px)';c.fillStyle='rgba(0,0,0,.45)';c.beginPath();c.ellipse(pose.x,pose.y+H*.0+ (i==0?SITE.h:i==1?KIOSK.h:PHN.h)*pose.s*.5+30,(i==0?SITE.w:i==1?KIOSK.w:PHN.w)*pose.s*.45,30,0,0,Math.PI*2);c.fill();c.restore();
  c.save();c.globalAlpha*=cl(k*3);c.drawImage(dev.draw(ui,pose),0,0);c.restore();
  const lk=seg(t,T+.15,T+.6);if(lk>0){c.save();c.globalAlpha*=eo(lk);const lb=['Website','Kiosk','Apps'][i];const ly=pose.y+[SITE.h,KIOSK.h,PHN.h][i]*pose.s*.5+52;
   const f=F(600,24),ww=tw(lb,f)+44;rr(pose.x-ww/2,ly-22,ww,44,22);c.fillStyle='rgba(255,255,255,.14)';c.fill();txt(lb,pose.x,ly+1,f,'#fff','center');c.restore()}});
 c.restore();
 c.save();c.globalAlpha=1-rid;riseAt([['Built',"#fff"],['around',"#fff"],['your',"#fff"],['brand.',OR]],CX,110,58,t,[21.3,21.55,21.75,21.95],0,.7,600,'center');c.restore();
 // rider card
 if(rid>0){const k=seg(t,22.55,23.25),e=eox(k);const cw=760,ch=300,x=CX-cw/2,y=CY-ch/2+(1-e)*80;c.save();c.globalAlpha=cl(k*2.5);
  shadow(x,y,cw,ch,40,.35,60,30);rr(x,y,cw,ch,40);c.fillStyle='#fff';c.fill();
  avatarPhoto(PH.rider_night,x+90,y+92,46);txt('Your rider',x+160,y+76,F(600,34),INK);txt('Order #2041 · on the way',x+160,y+114,F(400,24),GR);
  c.fillStyle='#efefef';c.fillRect(x+48,y+168,cw-96,2);
  const zk=seg(t,23.4,23.85);txt('Per delivery task',x+48,y+232,F(500,28),GR);
  c.save();c.globalAlpha*=eo(zk);const s=lerp(1.4,1,eox(zk));c.translate(x+cw-56,y+232);c.scale(s,s);txt('₹0',0,0,F(700,76),OR,'right','middle',-2);c.restore();c.restore()}
 const wf=seg(t,24.2,24.4);if(wf>0){c.fillStyle='#fff';c.globalAlpha=eio(wf);c.fillRect(0,0,W,H);c.globalAlpha=1}}
function avatarPhoto(img,x,y,r){c.save();c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.clip();const s=Math.max(2*r/img.width,2*r/img.height)*1.4;c.drawImage(img,x-img.width*s/2+10,y-img.height*s/2,img.width*s,img.height*s);c.restore()}

// ---------- S7 · three-year cost (24.4–28.5) ----------
function s7(t){bg('#fff');blurOut(seg(t,28.35,28.6),()=>{
 riseAt([['Three',GR],['years',GR],['·',GR],['₹5',GR],['lakh',GR],['a',GR],['month',GR],['in',GR],['direct',GR],['sales',GR]],CX,150,34,t,24.55,.04,.6,500,'center',0);
 const v=382997*eio(seg(fq(t),25.85,27.3));const ck=seg(t,25.75,26.2);
 if(ck>0){c.save();c.globalAlpha=eo(ck);txt(fmtIN(v),CX,330,F(700,190),INK,'center','middle',-6);c.restore()}
 const sk=seg(t,27.1,27.6);if(sk>0){c.save();c.globalAlpha=eo(sk);txt('saved with GoOrderly',CX,465+(1-eox(sk))*12,F(600,44),OR,'center');c.restore()}
 const BX=600,BW=1000,rows=[['uEngage',490997,'#d6d6d6','#555',24.75],['GoOrderly',108000,OR,INK,25.05]];
 rows.forEach(([n,val,col,lc,T],i)=>{const y=650+i*120;const k=seg(t,T,T+.5);if(k<=0)return;c.save();c.globalAlpha=eo(k);
  txt(n,BX-40,y,F(600,34),lc,'right');const g=eio(seg(t,T+.1,T+1.1));const len=Math.max(56,BW*val/490997*g);rr(BX,y-28,len,56,28);c.fillStyle=col;c.fill();
  txt(fmtIN(val*g),BX+len+24,y,F(600,30),i?OR:'#555');c.restore()});
 c.save();c.globalAlpha=eo(seg(t,25.3,25.8));txt('3-year cost',BX,560,F(500,24),GR);
 txt('One outlet, website + kiosk. uEngage WebXpress + uKiosk incl. 2% charge, prices from uengage.io/pricing on 23 Nov 2026. GoOrderly Core Direct, annual plan. Excludes GST and payment gateway fees.',CX,1030,F(400,19),'#9a9a9a','center');c.restore()},-40)}

// ---------- S8 · end (28.5–32.5) ----------
function s8(t){bg('#000');const col=1-eio(seg(t,29.2,30.1));const up=eio(seg(t,29.7,30.3));
 mosaic(t,{prog:seg(t,28.5,32.5),grey:col,dim:lerp(.36,.55,col)+up*.06,enter:1,blurBase:up*3});
 textGlow(lerp(CY,CY-60,up),820,190,.6);
 riseAt([['The','#fff'],['restaurant,','#fff'],['rebuilt.',OR]],CX,lerp(CY,CY-110,up),96,t,[28.75,28.88,29.25],0,.75,700,'center',-.035);
 if(t>29.85)logoBuild(t,29.9,'#fff',CY+70,.85);
 const d=seg(t,30.9,31.4);if(d>0){c.save();c.globalAlpha=eo(d);txt('goorderly.in',CX,CY+200,F(600,30),'rgba(255,255,255,.7)','center','middle',5);c.restore()}
 const wi=seg(t,28.5,28.9);if(wi<1){c.fillStyle='#fff';c.globalAlpha=1-eio(wi);c.fillRect(0,0,W,H);c.globalAlpha=1}}

const SC=[[0,5.0,s1],[5.0,8.1,s2],[8.1,14.3,s3],[14.3,16.3,s4],[16.3,19.4,s5],[19.4,24.4,s6],[24.4,28.5,s7],[28.5,32.51,s8]];
window.DUR=32.5;
window.renderAt=function(t){reset();for(const [a,b,f] of SC){if(t>=a&&t<b){f(t);break}}};
