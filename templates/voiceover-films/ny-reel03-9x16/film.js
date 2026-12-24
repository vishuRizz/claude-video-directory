// GoOrderly · New Year campaign · Reel 3 "Your customers aren't yours". 1080x1920. Uses ../lib/system.js, device3d.js, plaster.js
const OFF='#f4f4f3';
let _pl=null;function plaster(){return _pl||(_pl=makePlaster(W,H))}
function spinner(x,y,r,t,col){c.save();c.translate(x,y);c.rotate(t*5);c.strokeStyle=col;c.lineWidth=3;c.lineCap='round';
 for(let i=0;i<8;i++){c.globalAlpha=(i+1)/8;c.beginPath();const a=i/8*Math.PI*2;c.moveTo(Math.cos(a)*r*.55,Math.sin(a)*r*.55);c.lineTo(Math.cos(a)*r,Math.sin(a)*r);c.stroke()}c.restore()}
function avatar(x,y,r,ini,bgc,fg='#fff'){c.fillStyle=bgc;c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fill();txt(ini,x,y+1,F(600,r*.9),fg,'center')}
function shadowCard(x,y,w,h,r,a=1,blur=40,dy=18,op=.10){c.save();c.globalAlpha=a*op;c.filter=`blur(${blur}px)`;rr(x+10,y+dy,w-20,h,r);c.fillStyle='#000';c.fill();c.restore()}
// word-swap status line: old moves up/fades, new rises in
function swapLine(items,t,x,y,font,col,al='left'){for(let i=0;i<items.length;i++){const [t0,s,cc]=items[i];const t1=i+1<items.length?items[i+1][0]:1e9;
 const kin=seg(t,t0,t0+.4),kout=seg(t,t1,t1+.35);if(kin<=0||kout>=1)continue;c.save();c.globalAlpha=eo(kin)*(1-eo(kout));
 const b=(1-kin)*6+kout*6;if(b>.3)c.filter=`blur(${b.toFixed(1)}px)`;txt(s,x,y+(1-eox(kin))*22-eo(kout)*22,font,cc||col,al);c.restore()}}

// ---------- S1 · typed message hook (0–3.7) ----------
const MSG='Same as last Friday, please.';
function chatCard(cx,cy,w,t,typed,a=1,tint=0,outline=0){const h=210;const x=cx-w/2,y=cy-h/2;c.save();c.globalAlpha*=a;shadowCard(x,y,w,h,36,1,40,22,.09);
 rr(x,y,w,h,36);c.fillStyle='#fff';c.fill();if(tint>0){c.fillStyle=`rgba(255,68,1,${.10*tint})`;c.fill()}
 if(outline>0){c.lineWidth=3;c.strokeStyle=`rgba(255,68,1,${outline})`;c.stroke()}else{c.lineWidth=1.5;c.strokeStyle='#ececec';c.stroke()}
 avatar(x+70,y+70,34,'R',OR);txt('Riya',x+124,y+58,F(600,34),INK);txt('Regular · 6 orders',x+124,y+92,F(400,24),GR);txt('8:02 PM',x+w-40,y+62,F(500,22),GR,'right');
 const s=MSG.slice(0,typed);txt(s,x+44,y+158,F(500,38),tint>.5?'#b33000':INK,'left','middle',-.4);
 if(typed<MSG.length||Math.floor(t*2.2)%2==0){const cw=tw(s,F(500,38),-.4);c.fillStyle=OR;c.fillRect(x+46+cw,y+138,3,40)}c.restore()}
function s1(t){bg(OFF);chrome(INK,seg(t,.1,.6));const z=1+seg(t,0,3.7)*.03;c.save();c.translate(CX,CY);c.scale(z,z);c.translate(-CX,-CY);
 const k=eox(seg(t,.2,.8));const typed=Math.floor(cl((t-.75)/.055,0,MSG.length));chatCard(CX,CY-40+(1-k)*40,860,t,typed,k);c.restore()}

// ---------- S2 · collage → focus (3.7–9.1) ----------
const CL=[['A','Arjun','Order #4412 · ₹640',-310,-560],['K','Kavya','Order #4410 · ₹1,240',250,-610],['M','Meera','Order #4407 · ₹380',-260,-330],
 ['D','Dev','Order #4405 · ₹720',300,-380],['S','Sneha','Order #4401 · ₹960',-330,-80],['V','Vikram','Order #4398 · ₹480',320,-140],
 ['P','Priya','Order #4396 · ₹820',-300,380],['N','Neel','Order #4393 · ₹1,100',290,330],['T','Tara','Order #4390 · ₹450',-250,590],['Y','Yash','Order #4388 · ₹560',300,600]];
function mcard(x,y,it,a,blur){if(a<=0)return;c.save();c.globalAlpha=a;if(blur>.3)c.filter=`blur(${blur.toFixed(1)}px)`;const w=400,h=120;
 rr(x-w/2,y-h/2,w,h,24);c.fillStyle='#fff';c.fill();c.lineWidth=1.2;c.strokeStyle='#ebebeb';c.stroke();
 avatar(x-w/2+46,y-10,22,it[0],'#1a1a1a');txt(it[1],x-w/2+82,y-22,F(600,24),INK);txt(it[2],x-w/2+82,y+8,F(400,19),GR);txt('via app',x+w/2-24,y-22,F(500,17),GR,'right');
 rr(x-w/2+82,y+30,120,8,4);c.fillStyle='#efefef';c.fill();c.restore()}
function s2(t){bg(OFF);chrome(INK,1);
 const foc=eio(seg(t,6.45,7.25));const dr=seg(t,3.7,9.1);
 CL.forEach((it,i)=>{const k=seg(t,3.75+i*.09,4.35+i*.09);const e=eox(k);const x=CX+it[3]*(1+dr*.04),y=CY+it[4]*(1+dr*.04)-dr*30;
  mcard(x,y+(1-e)*40,it,cl(k*2.5)*(1-foc*.94),foc*14+(1-cl(k*1.5))*8)});
 // Riya's card: from typed-card to a member of the cloud, then focus
 const intoCloud=eio(seg(t,3.7,4.3));const w=lerp(860,640,intoCloud);const cy=lerp(CY-40,CY+100,intoCloud);
 const zoom=lerp(1,1.18,foc);c.save();c.translate(CX,cy-foc*120);c.scale(zoom,zoom);c.translate(-CX,-(cy-foc*120));
 chatCard(CX,cy-foc*120,w,t,MSG.length,1,eio(seg(t,6.6,7.0))*(1-seg(t,7.0,7.5)),seg(t,7.0,7.5));c.restore();
 // status line under focused card
 const sy=cy-foc*120+190;const sk=seg(t,6.9,7.3);if(sk>0){c.save();c.globalAlpha=eo(sk);
  const res=seg(t,8.05,8.3);
  swapLine([[6.9,'Contact hidden by the app',GR],[8.05,'Not yours.',OR]],t,CX-300,sy,F(500,36),GR);
  if(res<1){c.globalAlpha*=1-res;spinner(CX+190,sy,14,t,GR)}else{txt('Just now',CX+300,sy,F(500,26),GR,'right')}
  c.restore()}
 const ex=seg(t,8.8,9.1);if(ex>0){c.fillStyle=OFF;c.globalAlpha=eio(ex);c.fillRect(0,0,W,H);c.globalAlpha=1}}

// ---------- S3 · "Your regulars" list (9.1–12.75) ----------
const RW=[['Arjun M.','9 orders'],['Kavya R.','7 orders'],['Riya S.','6 orders'],['Rahul D.','6 orders'],['Sneha P.','5 orders'],['Vikram T.','5 orders'],['Neel K.','4 orders']];
function s3(t){bg(OFF);chrome(INK,1);const dr=seg(t,9.1,12.75);
 rise([['Your',INK],['regulars.',INK]],380,72,t,9.2,.1,.7);
 const hk=eox(seg(t,9.5,10.0));c.save();c.globalAlpha=hk;txt('Customer',96,520,F(500,24),GR);txt('Orders',540,520,F(500,24),GR);txt('Contact',984,520,F(500,24),GR,'right');c.fillStyle='#e6e6e6';c.fillRect(96,550,888,2);c.restore();
 RW.forEach((r,i)=>{const k=seg(t,9.6+i*.08,10.2+i*.08);if(k<=0)return;const e=eox(k);const y=620+i*104-dr*26;const hot=i==2;const hl=seg(t,10.5,10.9);
  c.save();c.globalAlpha=cl(k*2)*(hot?1:lerp(1,.45,hl));c.translate(0,(1-e)*30);
  if(hot&&hl>0){c.save();c.globalAlpha*=eo(hl);rr(76,y-44,928,88,22);c.fillStyle='#fff';c.fill();shadowCard(76,y-44,928,88,22,1,30,10,.06);rr(76,y-44,928,88,22);c.fillStyle='#fff';c.fill();c.restore()}
  txt(r[0],96,y,F(hot?600:500,32),hot?INK:'#3c3c3c');txt(r[1],540,y,F(500,30),hot?INK:'#6a6a6a');
  const chip=hot&&hl>.5?'Not yours':'Hidden',cf=F(600,24),cw=tw(chip,cf)+56;rr(984-cw,y-24,cw,48,24);c.fillStyle=hot&&hl>.5?OR:'#e9e9e9';c.fill();
  c.strokeStyle=hot&&hl>.5?'#fff':'#9a9a9a';c.lineWidth=2.4;c.beginPath();c.arc(984-cw+24,y,7,0,Math.PI*2);c.stroke();
  txt(chip,984-cw+40,y+1,cf,hot&&hl>.5?'#fff':'#7a7a7a');c.restore()});
 const cap=seg(t,11.0,11.5);if(cap>0){rise([['Earned',INK],['by',INK],['you.',INK]],1420,56,t,11.0,.08,.6,500);rise([['Owned',GR],['by',GR],['them.',OR]],1495,56,t,11.45,.08,.6,500)}
 }

// ---------- S4 · hard cut to black, logo build (12.75–14.75) ----------
function logoBuild(t,T0,ink,bgc,cy=CY){const lk=seg(t,T0,T0+.45);const ls=lerp(150,120,sp(seg(t,T0+.1,T0+.8),7,5));const rv=seg(t,T0+.35,T0+1.0);
 const wf=F(700,96,1),wm='GoOrderly',wl=-3,ww=tw(wm,wf,wl);const gw=ls+26+ww;const gx=CX-gw/2;
 c.save();c.globalAlpha=eo(lk);if(lk<1)c.filter=`blur(${(1-lk)*16}px)`;c.drawImage(LOGO,gx,cy-ls/2+(1-eo(lk))*30,ls,ls);c.restore();
 if(rv>0){// soft-edge gradient mask wipe L→R
  const tx=gx+ls+26;const edge=160;const px=tx-edge+(ww+edge*2)*eio(rv);
  const L2=document.createElement('canvas');L2.width=W;L2.height=220;const l2=L2.getContext('2d');cSwap(l2,()=>{txt(wm,tx,110,wf,ink,'left','middle',wl)});
  l2.globalCompositeOperation='destination-in';const g=l2.createLinearGradient(px-edge,0,px,0);g.addColorStop(0,'rgba(0,0,0,1)');g.addColorStop(1,'rgba(0,0,0,0)');l2.fillStyle=g;l2.fillRect(0,0,W,220);
  c.drawImage(L2,0,cy-110)}}
function s4(t){bg('#000');logoBuild(t,12.8,'#fff','#000',CY-20);
 const k=seg(t,13.75,14.2);if(k>0){c.save();c.globalAlpha=eo(k);txt('changes that.',CX,CY+110,F(500,44),'rgba(255,255,255,.6)','center');c.restore()}}

// ---------- S5 · plaster + Riya saved (14.75–20.55) ----------
const LOG=[[15.35,'Order received · ₹1,000','0:01',INK],[15.95,'Saved to your customers','0:02',OR],[17.05,'Favourite · Butter Chicken, extra spicy','0:03',INK],[17.75,'Usually orders · Fridays, 8 PM','0:04',INK]];
function s5(t){const pl=seg(t,14.75,15.3);const plOut=seg(t,19.9,20.4);
 bg(OFF);c.save();c.globalAlpha=eo(pl)*(1-eio(plOut));c.drawImage(plaster().draw(t,{scale:2.4-seg(t,14.75,20.5)*.25,off:[.4+t*.015,.2]}),0,0);c.restore();
 chrome(INK,1);
 const k=seg(t,14.95,15.7),e=eox(k);const cw=880,ch=590,x=CX-cw/2,y=640+(1-e)*120;c.save();c.globalAlpha=cl(k*2.5);
 shadowCard(x,y,cw,ch,40,1,60,40,.16);rr(x,y,cw,ch,40);c.fillStyle='#fff';c.fill();
 avatar(x+78,y+80,38,'R',OR);txt('Riya Sharma',x+136,y+66,F(600,36),INK);txt('Direct order · Website',x+136,y+104,F(400,26),GR);
 const lv=seg(t,15.35,15.7);if(lv>0){c.save();c.globalAlpha*=eo(lv);txt('Live',x+cw-44,y+70,F(600,24),OR,'right');c.restore()}
 c.fillStyle='#efefef';c.fillRect(x+44,y+156,cw-88,2);
 LOG.forEach((l,i)=>{const lk=seg(t,l[0],l[0]+.45);if(lk<=0)return;const ly=y+214+i*72;c.save();c.globalAlpha*=eo(lk);c.translate(0,(1-eox(lk))*16);
  if(l[3]==OR){c.fillStyle=OR;c.beginPath();c.arc(x+56,ly,12,0,Math.PI*2);c.fill();c.strokeStyle='#fff';c.lineWidth=3;c.beginPath();c.moveTo(x+50,ly);c.lineTo(x+55,ly+5);c.lineTo(x+63,ly-5);c.stroke()}
  else{c.fillStyle='#d6d6d6';c.beginPath();c.arc(x+56,ly,7,0,Math.PI*2);c.fill()}
  txt(l[1],x+86,ly,F(l[3]==OR?600:500,30),l[3]==OR?OR:INK);txt(l[2],x+cw-44,ly,F(500,24),GR,'right');c.restore()});
 // agent status bar at the bottom of card
 const by=y+ch-112;c.fillStyle='#f6f6f6';rr(x+30,by,cw-60,82,22);c.fill();c.drawImage(LOGO,x+52,by+17,48,48);
 c.save();c.beginPath();c.rect(x+110,by,cw-160,82);c.clip();
 swapLine([[15.1,'Watching for new orders…',INK],[15.9,'Saving Riya to your customers…',INK],[17.0,'Learning her favourites…',INK],[18.3,'Ready to reach her directly.',INK],[19.25,'Offer sent to Riya.',OR]],t,x+116,by+42,F(500,28),INK);c.restore();
 // send offer button
 const bt=seg(t,18.55,18.95);if(bt>0){const pr=seg(t,19.0,19.15),rl=seg(t,19.15,19.35);const s=1-.05*Math.sin(Math.PI*cl(pr+rl));
  c.save();c.globalAlpha*=eo(bt);c.translate(CX,y+ch+90+(1-eox(bt))*30);c.scale(s,s);rr(-300,-46,600,92,46);c.fillStyle=pr>0?OR:INK;c.fill();
  txt(pr>0?'Offer sent ✓':'Send Riya an offer',0,2,F(600,32),'#fff','center');c.restore()}
 c.restore();
 const ex=seg(t,20.2,20.55);if(ex>0){c.fillStyle='#fff';c.globalAlpha=eio(ex);c.fillRect(0,0,W,H);c.globalAlpha=1}}

// ---------- S6 · end (20.55–23.5) ----------
function s6(t){bg('#fff');logoBuild(t,20.6,INK,'#fff',CY-80);
 const T=21.5;const words=['Your','customers,','finally','yours.'];const f=F(600,52,1),ls=-1.5;const ws=words.map(w=>tw(w+' ',f,ls));let x=CX-ws.reduce((a,b)=>a+b,0)/2;
 const WT=[24.25,24.45,25.35,25.7];words.forEach((w,i)=>{const k=seg(RT,WT[i],WT[i]+.5);if(k>0){c.save();c.globalAlpha=eo(k);const col=i==3?(seg(RT,25.75,26.1)>0?OR:GR):INK;
  if(k<.6)c.filter=`blur(${((1-k/.6)*5).toFixed(1)}px)`;txt(w,x,CY+60+(1-eox(k))*16,f,col,'left','middle',ls);c.restore()}x+=ws[i]});
 const d=seg(t,22.4,22.9);if(d>0){c.save();c.globalAlpha=eo(d);txt('1 · 1 · 2027',CX,CY+150,F(600,32),OR,'center','middle',6);c.restore()}}

const SC=[[0,3.7,s1],[3.7,9.1,s2],[9.1,12.75,s3],[12.75,14.75,s4],[14.75,20.55,s5],[20.55,23.51,s6]];
// VO sync: knots old-time -> VO-time
const KO=[0,3.7,6.45,6.9,8.05,9.1,9.2,10.5,11.0,11.45,12.75,12.8,13.75,14.75,15.35,15.95,17.05,17.75,18.3,18.55,19.0,19.25,20.55,20.6,22.4,23.5];
const KN=[0,3.95,6.9,7.5,9.45,10.35,10.45,11.6,12.0,12.4,14.1,14.15,15.1,16.0,16.6,17.45,19.1,19.9,21.2,21.4,22.3,22.55,23.15,23.2,26.3,27.6];
function toOld(T){for(let i=1;i<KN.length;i++)if(T<=KN[i])return KO[i-1]+(T-KN[i-1])/(KN[i]-KN[i-1])*(KO[i]-KO[i-1]);return KO[KO.length-1]}
let RT=0;window.DUR=27.6;
window.renderAt=function(T){RT=T;const t=Math.min(toOld(T),23.5);reset();for(const [a,b,f] of SC){if(t>=a&&t<b){f(t);break}}};
