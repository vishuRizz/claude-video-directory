// GoOrderly · New Year campaign · Reel 2 "Where your ₹1,000 goes". 1080x1920, pure renderAt(t). Uses ../lib/system.js + device3d.js
const W2='rgba(255,255,255,.58)';
const inr=v=>'₹'+Math.round(v).toLocaleString('en-IN');
// glyph-by-glyph drop, centred. returns total width
function drop(s,y,font,ls,t,t0,st,col,dist=240){const ch=[...s];const ws=ch.map(g=>tw(g,font,ls));const tot=ws.reduce((a,b)=>a+b,0);let x=CX-tot/2;
 ch.forEach((g,i)=>{const k=seg(t,t0+i*st,t0+i*st+.75);if(k>0){const e=eox(k);c.save();c.globalAlpha*=cl(k*2.5);const b=(1-cl(k*1.6))*14;if(b>.3)c.filter=`blur(${b.toFixed(1)}px)`;
  txt(g,x,y-(1-e)*dist,font,col,'left','middle',ls);c.restore()}x+=ws[i]});return tot}

// ---------- S1 · black · ₹1,000 (0–3.25) ----------
function s1(t){bg('#000');chrome('#fff',seg(t,.1,.6));
 const push=seg(t,2.95,3.25);c.save();
 if(push>0){const z=1+ein(push)*2.4;c.translate(CX,CY);c.scale(z,z);c.translate(-CX,-CY);c.globalAlpha=1-ein(push);c.filter=`blur(${(ein(push)*18).toFixed(1)}px)`}
 const z0=1+seg(t,0,3)*.04;c.translate(CX,CY);c.scale(z0,z0);c.translate(-CX,-CY);
 rise([['One',W2],['order.',W2]],760,52,t,.25,.1,.6,500,-.01);
 const tot=drop('₹1,000',CY+10,F(700,250),-12,t,.45,.075,'#fff');
 const u=eio(seg(t,1.55,2.15));if(u>0){c.fillStyle=OR;rr(CX-tot/2,CY+150,tot*u,12,6);c.fill()}
 const p=seg(t,2.0,2.5);if(p>0){c.save();c.globalAlpha=eo(p);txt('paid by your customer',CX,CY+222,F(500,40),W2,'center','middle',.5);c.restore()}
 c.restore()}

// ---------- S2 · black · 3D phone checkout (3.25–6.85) ----------
const PW=394,PH=864;const PC=document.createElement('canvas');PC.width=PW*2;PC.height=PH*2;
const ITEMS=[['Butter Chicken','Full · Medium spicy',480],['Dal Makhani','Half',320],['Garlic Naan','× 2',200]];
function phoneUI(t){cSwap(PC.getContext('2d'),()=>{reset();c.setTransform(2,0,0,2,0,0);c.fillStyle='#fff';c.fillRect(0,0,PW,PH);
 txt('9:41',34,30,F(600,16),INK,'left');rr(PW-66,23,28,13,4);c.lineWidth=1.4;c.strokeStyle=INK;c.stroke();c.fillStyle=INK;rr(PW-64,25,20,9,2);c.fill();
 txt('Checkout',24,92,F(600,28,1),INK,'left','middle',-.6);txt('Spice Route · Indiranagar',24,124,F(400,15),GR);
 ITEMS.forEach((it,i)=>{const IT=[3.6,4.42,5.12];const k=eox(seg(RT,IT[i],IT[i]+.55));const y=168+i*86;c.save();c.globalAlpha=k;c.translate((1-k)*30,0);
  rr(24,y,58,58,14);c.fillStyle='#f2f2f2';c.fill();c.fillStyle=i==0?OR:'#d9d9d9';c.beginPath();c.arc(53,y+29,15,0,Math.PI*2);c.fill();
  txt(it[0],98,y+20,F(600,17),INK);txt(it[1],98,y+43,F(400,14),GR);txt(inr(it[2]),PW-24,y+30,F(600,17),INK,'right');c.restore()});
 c.fillStyle='#ededed';c.fillRect(24,436,PW-48,1.5);
 const tk=eox(seg(t,4.0,4.5));c.save();c.globalAlpha=tk;txt('Total',24,478,F(500,17),GR);txt('₹1,000',PW-24,478,F(700,30,1),INK,'right','middle',-.8);
 txt('Delivery in 30–35 min',24,512,F(400,14),GR);c.restore();
 // place order button + press
 const press=seg(t,5.05,5.2),rel=seg(t,5.2,5.45),done=seg(t,5.35,5.9);const bs=1-.04*Math.sin(Math.PI*cl(press+rel*.999));
 c.save();c.translate(PW/2,PH-86);c.scale(bs,bs);rr(-PW/2+24,-30,PW-48,60,30);c.fillStyle=press>0?OR:INK;c.fill();
 txt(press>0?'Placing order…':'Place order · ₹1,000',0,1,F(600,17),'#fff','center');c.restore();
 if(press>0&&press<1||rel>0&&rel<1){const r=seg(t,5.05,5.6);c.save();c.globalAlpha=(1-r)*.35;c.fillStyle='#fff';c.beginPath();c.arc(PW/2+40,PH-86,8+r*120,0,Math.PI*2);c.fill();c.restore()}
 // order placed sheet
 if(done>0){const e=eox(done);c.save();c.fillStyle=`rgba(0,0,0,${.25*e})`;c.fillRect(0,0,PW,PH);c.translate(0,(1-e)*360);rr(0,PH-330,PW,360,30);c.fillStyle='#fff';c.fill();
  const ck=seg(t,5.55,5.95);c.strokeStyle=OR;c.lineWidth=5;c.lineCap='round';c.beginPath();c.arc(PW/2,PH-250,32,-Math.PI/2,-Math.PI/2+Math.PI*2*eio(ck));c.stroke();
  if(ck>.5){const q=eio(seg(t,5.75,5.95));c.beginPath();c.moveTo(PW/2-13,PH-250);c.lineTo(PW/2-13+9*cl(q*2),PH-250+9*cl(q*2));if(q>.5)c.lineTo(PW/2-4+18*(q-.5)*2,PH-241-20*(q-.5)*2);c.stroke()}
  txt('Order placed',PW/2,PH-185,F(600,24,1),INK,'center','middle',-.5);txt('₹1,000 paid · Arriving in 32 min',PW/2,PH-152,F(400,15),GR,'center');c.restore()}})}
let _ph=null;const PHONE={w:430,h:900};function phone(){return _ph||(_ph=makeDevice({W,H,w:PHONE.w,h:PHONE.h,r:72,d:34,b:12,screen:{inset:18,r:56},D:3200,body:[.42,.42,.44]}))}
function s2(t){bg('#000');chrome('#fff',1);
 const k=seg(t,3.2,4.35),e=eox(k),out=seg(t,6.45,6.85),eo_=ein(out),dr=seg(t,3.2,6.85);phoneUI(t);
 const pose={x:CX+(1-e)*120,y:CY+40+(1-e)*700-eo_*1500,s:1.16*(1-(1-e)*.15),rx:lerp(.55,.1,e)-dr*.04-eo_*.5,ry:lerp(.7,-.2,e)+dr*.22+eo_*.4,rz:lerp(.12,0,e)-eo_*.15,glow:1.16};
 // soft orange floor glow under phone (only accent light)
 c.save();c.globalAlpha=.22*cl(k*2)*(1-out);c.filter='blur(70px)';c.fillStyle=OR;c.beginPath();c.ellipse(pose.x,pose.y+560,260,40,0,0,Math.PI*2);c.fill();c.restore();
 c.drawImage(phone().draw(PC,pose),0,0);
 // white flood into S3
 const wf=seg(t,6.6,6.85);if(wf>0){c.fillStyle='#fff';c.beginPath();c.arc(CX,CY,eio(wf)*1150,0,Math.PI*2);c.fill()}}

// ---------- S3 · white · the breakdown (6.85–11.6) ----------
const BX=96,BW=888,BY=1010,BHt=88,PX=BW/1000;
const SL=[['Commission','25% of order',250,OR,8.15],['Delivery fee','charged to you',45,INK,8.75],['Ads & boosts','to stay visible',35,INK,9.25],['Taxes on fees','18% GST',20,INK,9.7]];
function s3(t){bg('#fff');chrome(INK,1);const z=1+seg(t,6.85,11.6)*.03;c.save();c.translate(CX,CY);c.scale(z,z);c.translate(-CX,-CY);
 blurOut(seg(t,11.25,11.55),()=>{
 rise([['Where',INK],['your',INK],['₹1,000',OR],['goes.',INK]],420,72,t,6.95,.09,.7);
 // amount
 let lost=0;SL.forEach(s=>{lost+=s[2]*eio(seg(fq(t),s[4]+.2,s[4]+.65))});const keep=1000-lost;
 const ak=eox(seg(t,7.2,7.8));c.save();c.globalAlpha=ak;const kp=seg(t,10.45,10.9);
 if(kp>0){c.save();c.globalAlpha=eo(kp);txt('You keep',CX,640-(1-eo(kp))*10,F(500,40),GR,'center');c.restore()}
 txt(inr(keep),CX,790+(1-ak)*30,F(700,190),keep<999?(kp>0?INK:INK):INK,'center','middle',-8);c.restore();
 // bar
 const bk=eox(seg(t,7.45,8.05));if(bk>0){c.save();c.globalAlpha=bk;
  // kept part
  let x=BX;const keptW=BW*.65;let rem=.65;SL.forEach(s=>{rem+=s[2]/1000*(1-eio(seg(t,s[4]+.2,s[4]+.5)))});c.save();rr(BX,BY,BW*Math.min(bk,rem),BHt,BHt/2);c.clip();c.fillStyle=INK;c.fillRect(BX,BY,keptW,BHt);
  let sx=BX+keptW;const order=[3,2,1,0];const rects=[];order.forEach(j=>{const s=SL[j],w=s[2]*PX;rects[j]=[sx,w];sx+=w});
  SL.forEach((s,j)=>{const hi=seg(t,s[4]-.05,s[4]+.12),go=seg(t,s[4]+.2,s[4]+.65);if(go<=0){c.fillStyle=hi>0?OR:INK;c.globalAlpha=1;c.fillRect(rects[j][0],BY,rects[j][1],BHt)}});
  c.restore();
  // separators
  c.fillStyle='#fff';SL.forEach((s,j)=>{if(seg(t,s[4]+.2,s[4]+.65)<=0)c.fillRect(rects[j][0]-2,BY,4,BHt)});
  // detaching slices fly to rows
  SL.forEach((s,j)=>{const go=seg(t,s[4]+.2,s[4]+.75);if(go<=0)return;const e=eio(go);const ry=BY+180+j*104;
   const x0=rects[j][0],w0=rects[j][1],tx=BX,tw_=34;const xx=lerp(x0,tx,e),yy=lerp(BY,ry-17,e),ww=lerp(w0,tw_,e),hh=lerp(BHt,34,e);
   c.save();rr(xx,yy,ww,hh,Math.min(hh,ww)/2*lerp(.2,1,e));c.fillStyle=s[3];c.fill();c.restore();
   const lk=seg(t,s[4]+.45,s[4]+.9);if(lk>0){c.save();c.globalAlpha=eo(lk);c.translate((1-eox(lk))*24,0);
    txt('−'+inr(s[2]),BX+58,ry,F(600,46,1),s[3]==OR?OR:INK,'left','middle',-1.5);txt(s[0],BW+BX,ry-14,F(600,30),INK,'right');txt(s[1],BW+BX,ry+20,F(400,24),GR,'right');c.restore()}});
  c.restore()}
 // keep % label on bar
 const kl=seg(t,10.55,11.0);if(kl>0){c.save();c.globalAlpha=eo(kl);txt('65%',BX+30,BY+BHt/2+1,F(600,34),'#fff','left');c.restore()}
 },-60);c.restore()
 const tr=seg(t,11.35,11.6);if(tr>0){const y=H*(1-eio(tr));c.fillStyle='#000';c.fillRect(0,y,W,H-y)}}

// ---------- S4 · black · multiply (11.6–15.25) ----------
const GC=5,GRW=6,CWd=160,CHd=100,GAP=16,GX=CX-(GC*CWd+(GC-1)*GAP)/2,GY=540;
function mini(x,y,a,k){c.save();c.globalAlpha=a;rr(x,y,CWd,CHd,16);c.fillStyle='#151515';c.fill();txt('₹1,000',x+16,y+32,F(600,24),'#fff','left','middle',-.4);
 rr(x+16,y+64,CWd-32,10,5);c.fillStyle='#3a3a3a';c.fill();c.fillStyle=OR;rr(x+16+(CWd-32)*.65,y+64,(CWd-32)*.35*k,10,5);c.fill();c.restore()}
function s4(t){bg('#000');chrome('#fff',1);
 const pull=eio(seg(t,11.6,12.9));const z=lerp(2.6,1,pull);const fade=seg(t,13.0,13.5);
 c.save();c.translate(CX,GY+340);c.scale(z,z);c.translate(-CX,-(GY+340));
 const cells=[];for(let r=0;r<GRW;r++)for(let q=0;q<GC;q++){const x=GX+q*(CWd+GAP),y=GY+r*(CHd+GAP);cells.push([x,y,Math.hypot(q-2,r-2.5)])}
 cells.forEach(([x,y,d],i)=>{const k=seg(t,11.75+d*.13,12.2+d*.13);if(k<=0)return;const e=eox(k);const ok=seg(t,12.3+d*.1,12.7+d*.1);
  c.save();c.translate(x+CWd/2,y+CHd/2);c.scale(.85+.15*e,.85+.15*e);c.translate(-x-CWd/2,-y-CHd/2);mini(x,y,cl(k*2)*(1-fade*.82),eio(ok));c.restore()});
 c.restore();
 rise([['30',OR],['orders',"#fff"],['a',"#fff"],['day.',"#fff"]],380,76,t,12.45,.09,.7);
 // counter
 const ck=seg(t,13.05,14.35);if(ck>0){const v=315000*eio(seg(fq(t),13.05,14.35));c.save();c.globalAlpha=eo(seg(t,13.0,13.3));
  txt(inr(v),CX,CY-10,F(700,150),OR,'center','middle',-6);c.restore();
  const lk=seg(t,13.6,14.0);if(lk>0){c.save();c.globalAlpha=eo(lk);txt('lost every month',CX,CY+100,F(500,44),'#fff','center');c.restore()}}
 const gk=seg(t,14.55,14.95);if(gk>0){rise([['Gone.',"#fff"]],CY+250,64,t,14.55,.1,.6)}
 // strike-through on counter
 const st=eio(seg(t,14.6,14.9));if(st>0){c.fillStyle='#fff';const ww=tw(inr(315000),F(700,150),-6);c.fillRect(CX-ww/2-10,CY-16,(ww+20)*st,8)}
 const tr=seg(t,15.0,15.25);if(tr>0){c.fillStyle='#fff';c.beginPath();c.arc(CX,CY,eio(tr)*1150,0,Math.PI*2);c.fill()}}

// ---------- S5 · white · 3D tablet: commission ₹0 (15.25–18.45) ----------
const KW=880,KH=1120;const KC=document.createElement('canvas');KC.width=KW;KC.height=KH;
function tabUI(t){cSwap(KC.getContext('2d'),()=>{reset();c.fillStyle='#fff';c.fillRect(0,0,KW,KH);const a=(t0,d=.5)=>seg(t,t0,t0+d);
 c.drawImage(LOGO,48,44,64,64);txt('GoOrderly',128,77,F(700,34,1),INK,'left','middle',-.8);
 rr(KW-196,50,148,54,27);c.fillStyle=OR;c.fill();txt('Direct',KW-122,78,F(600,26),'#fff','center');
 c.fillStyle='#ececec';c.fillRect(48,140,KW-96,2);
 txt('New order · Website',48,198,F(500,28),GR);txt('#3021',KW-48,198,F(500,28),GR,'right');
 ITEMS.forEach((it,i)=>{const k=eox(a(15.7+i*.1,.5));const y=260+i*92;c.save();c.globalAlpha=k;c.translate((1-k)*40,0);
  txt(it[0],48,y,F(600,34),INK);txt(it[1],48,y+40,F(400,26),GR);txt(inr(it[2]),KW-48,y+18,F(600,34),INK,'right');c.restore()});
 c.fillStyle='#ececec';c.fillRect(48,560,KW-96,2);
 const r1=eox(a(16.1));c.save();c.globalAlpha=r1;txt('Order total',48,620,F(500,32),GR);txt('₹1,000',KW-48,620,F(600,36),INK,'right');c.restore();
 const r2=eox(a(16.35));c.save();c.globalAlpha=r2;txt('Commission',48,690,F(500,32),GR);
  const zp=a(16.55,.45);if(zp>0){const s=sp(zp,8,6);c.save();c.translate(KW-90,690);c.scale(s,s);rr(-60,-30,120,60,30);c.fillStyle=OR;c.fill();txt('₹0',0,2,F(700,34),'#fff','center');c.restore()}c.restore();
 c.fillStyle='#ececec';c.fillRect(48,750,KW-96,2);
 const r3=eox(a(16.85));c.save();c.globalAlpha=r3;txt('You keep',48,830,F(600,40,1),INK,'left','middle',-.6);
  const v=lerp(650,1000,eio(seg(fq(t),16.95,17.75)));txt(inr(v),KW-48,830,F(700,92,1),OR,'right','middle',-3.5);c.restore();
 const bt=eox(a(17.3));c.save();c.globalAlpha=bt;rr(48,KH-150,KW-96,96,48);c.fillStyle=INK;c.fill();txt('Accept order',KW/2,KH-101,F(600,32),'#fff','center');c.restore()})}
let _tb=null;const TAB={w:968,h:1208};function tablet(){return _tb||(_tb=makeDevice({W,H,w:TAB.w,h:TAB.h,r:78,d:54,b:18,screen:{inset:40,r:42},D:3400}))}
function s5(t){bg('#fff');chrome(INK,1-seg(t,18.1,18.4));const ex=seg(t,18.15,18.45);
 blurOut(ex,()=>{
 rise([['With',INK],['GoOrderly,',INK]],400,84,t,15.45,.1,.7);rise([['every',INK],['rupee',INK],['stays',OR],['yours.',OR]],500,84,t,16.0,.09,.7);
 const k=seg(t,15.3,16.6),e=eox(k),dr=seg(t,15.3,18.4);tabUI(t);
 const pose={x:CX,y:1085+(1-e)*460,s:.6*(1-(1-e)*.1),rx:lerp(.5,.12,e)-dr*.04,ry:lerp(.8,.2,e)-dr*.3,rz:lerp(.12,0,e),glow:1.14};
 c.save();c.globalAlpha=cl(k*2);const sy=pose.y+TAB.h*pose.s*.5+36;c.filter='blur(38px)';c.fillStyle='rgba(0,0,0,.16)';c.beginPath();c.ellipse(pose.x-20,sy,TAB.w*pose.s*.46,34,0,0,Math.PI*2);c.fill();
 c.filter='blur(12px)';c.fillStyle='rgba(0,0,0,.18)';c.beginPath();c.ellipse(pose.x-8,sy-18,TAB.w*pose.s*.36,10,0,0,Math.PI*2);c.fill();c.restore();
 c.save();c.globalAlpha=cl(k*3);c.drawImage(tablet().draw(KC,pose),0,0);c.restore()},-120)}

// ---------- S6 · end card (18.45–21) ----------
function s6(t){bg('#fff');const T0=18.45;const lk=seg(t,T0+.05,T0+.55);const ls=lerp(170,128,sp(seg(t,T0+.2,T0+.9),7,5));const rv=seg(t,T0+.5,T0+1.05);
 const wf=F(700,92,1),wm='GoOrderly',wl=-3,ww=tw(wm,wf,wl);const gw=ls+26+ww*eio(rv);const gx=CX-gw/2,gy=CY-70;
 c.save();c.globalAlpha=eo(lk);if(lk<1)c.filter=`blur(${(1-lk)*18}px)`;c.drawImage(LOGO,gx,gy-ls/2+(1-eo(lk))*40,ls,ls);c.restore();
 if(rv>0){c.save();c.beginPath();c.rect(gx+ls+26,0,ww*eio(rv)+6,H);c.clip();txt(wm,gx+ls+26,gy+2,wf,INK,'left','middle',wl);c.restore()}
 rise([['The',INK],['Restaurant,',INK],['Rebuilt.',INK]],CY+90,46,t,T0+.95,.07,.6,500,-.01);
 const d=seg(t,T0+1.3,T0+1.8);if(d>0){c.save();c.globalAlpha=eo(d);c.translate(0,(1-eo(d))*14);txt('1 · 1 · 2027',CX,CY+170,F(600,34),OR,'center','middle',6);c.restore()}}

const SC=[[0,3.25,s1],[3.25,6.85,s2],[6.85,11.6,s3],[11.6,15.25,s4],[15.25,18.45,s5],[18.45,21.01,s6]];
const KO=[0,0.45,2.95,3.25,4.35,5.05,5.9,6.45,6.85,6.95,8.15,8.75,9.25,9.7,10.45,11.6,12.45,13.05,14.35,14.55,15.0,15.25,15.45,16.0,16.55,16.85,16.95,17.75,18.15,18.45,19.75,21.0],KNW=[0,1.25,3.35,3.55,4.6,6.0,6.75,7.0,7.25,7.3,8.7,9.55,10.6,11.5,12.75,13.95,14.3,16.1,17.25,17.8,18.35,18.6,18.75,19.95,20.45,20.85,20.95,21.75,21.95,22.0,23.1,24.6];
function toOld(t){for(let i=1;i<KNW.length;i++)if(t<=KNW[i])return lerp(KO[i-1],KO[i],(t-KNW[i-1])/(KNW[i]-KNW[i-1]));return 21}let RT=0;
window.DUR=24.6;
window.renderAt=function(T){RT=T;const t=toOld(T);reset();for(const [a,b,f] of SC){if(t>=a&&t<b){f(t);break}}};
