// GoOrderly · New Year campaign · Reel 1 "The Restaurant, Rebuilt." 1080x1920, pure renderAt(t).
// ---------- S1 · white · "Indian restaurants run on passion." (0–3.05) ----------
function s1(t){bg('#fff');const z=1+seg(t,0,3.05)*.03;c.save();c.translate(CX,CY);c.scale(z,z);c.translate(-CX,-CY);
 const ex=seg(t,2.72,3.05);c.translate(0,-eio(ex)*180);
 rise([['Indian',INK],['restaurants',INK]],890,118,t,.45,.11);
 rise([['run',INK],['on',INK],['passion.',OR]],1035,118,t,1.62,.14);c.restore();
 chrome(INK,seg(t,.2,.8));
 // black panel rises
 if(ex>0){const y=H*(1-eio(ex));const r=90*(1-ex);c.fillStyle='#000';c.beginPath();c.moveTo(0,y+r);c.arcTo(0,y,r,y,r);c.lineTo(W-r,y);c.arcTo(W,y,W,y+r,r);c.lineTo(W,H);c.lineTo(0,H);c.closePath();c.fill();
  c.save();c.beginPath();c.rect(0,y,W,H);c.clip();chrome('#fff');c.restore()}}

// ---------- S2 · black · broken tech (3.05–8.85) ----------
const NOTE=[['T1','Tablet 1','New order #2211 · Accept in 30s'],['T2','Tablet 2','New order #8840 · Ringing'],['T3','Tablet 3','New order #0937 · Accept now'],
 ['A1','Aggregator app','Commission deducted · ₹160'],['A2','Second app','Menu out of sync · 4 items'],['A3','Third app','Rider not assigned'],
 ['P','Kitchen printer','Offline · Check paper'],['T1','Tablet 1','Missed order #2212'],['P','Kitchen printer','Offline'],['T4','Tablet 4','New order #5521'],['T2','Tablet 2','Ringing']];
const NT=[5.65,5.95,6.25,6.72,6.97,7.2,7.48,7.66,7.82,7.96,8.08];
const NW=860,NH=158;
function notif(n,x,y,s,a,dim){c.save();c.globalAlpha=a;c.translate(x,y);c.scale(s,s);
 rr(-NW/2,-NH/2,NW,NH,42);c.fillStyle=`rgb(${255-dim*120},${255-dim*120},${255-dim*120})`;c.fill();
 rr(-NW/2+30,-44,88,88,24);c.fillStyle=n[0]=='P'?OR:INK;c.fill();txt(n[0],-NW/2+74,1,F(700,30,1),'#fff','center');
 txt(n[1],-NW/2+146,-24,F(600,31),INK);txt('now',NW/2-36,-24,F(500,24),GR,'right');txt(n[2],-NW/2+146,24,F(400,28),'#4a4a4a');c.restore()}
function s2(t){bg('#000');chrome('#fff',1-seg(t,8.3,8.6));
 // line A
 blurOut(seg(t,5.3,5.6),()=>{rise([['But',"#fff"],['the',"#fff"],['tech',"#fff"],['behind',"#fff"],['them',"#fff"]],890,84,t,3.15,.08,.7);
  rise([['was',"#fff"],['never',OR],['built',"#fff"],['for',"#fff"],['them.',"#fff"]],1000,84,t,4.25,.08,.7)},-80);
 // notification jam
 const col=seg(t,8.32,8.75);const jam=eio(seg(t,7.4,8.2));const gap=lerp(170,92,jam);
 const shown=NT.filter(x=>t>=x).length;
 if(shown>0){c.save();{const z=1+eio(seg(t,7.2,8.3))*.045;c.translate(CX,760);c.scale(z,z);c.translate(-CX,-760)}if(col>0){c.globalAlpha=1-eo(col);c.filter=`blur(${eo(col)*20}px)`}
  for(let j=shown-1;j>=0;j--){const age=shown-1-j;const k=seg(t,NT[j],NT[j]+.42);const e=eox(k);
   const y0=372+age*gap;const cut=cl((y0-lerp(1140,1010,jam))/120);const shake=0;const fall=lerp(.012,.034,jam);
   const yC=lerp(y0,CY-120,ein(col));const sc=lerp(1-age*fall,1-age*fall-.5,ein(col));
   notif(NOTE[j],CX+shake,yC+(1-e)*-120,(.9+.1*sp(k,8,6.5))*sc,cl(k*3)*(1-cut),cl(age*lerp(.07,.11,jam)))}
  c.restore()}
 // captions bottom
 const CAP=[[5.7,6.62,[['Five',"#fff"],['tablets.',"#fff"]]],[6.7,7.42,[['Three',"#fff"],['apps.',"#fff"]]],[7.5,8.4,null]];
 for(const [a,b,p] of CAP){if(t<a||t>b+.3)continue;blurOut(seg(t,b,b+.25),()=>{if(p)rise(p,1400,92,t,a,.1,.6);
  else{rise([['One',"#fff"],['printer',"#fff"],['that',"#fff"]],1350,84,t,a,.07,.6);rise([['never',OR],['works.',OR]],1450,84,t,a+.62,.1,.6)}},-30)}
 // white reveal circle
 const wr=seg(t,8.5,8.85);if(wr>0){c.fillStyle='#fff';c.beginPath();c.arc(CX,CY,eio(wr)*1150,0,Math.PI*2);c.fill()}}

// ---------- S3 · white · 2026 -> 2027 (8.85–11.2) ----------
const YF=F(700,380,1),YL=-380*.06;
function year(t,cx,cy,sc){const roll=seg(t,9.25,9.75);const base='202',bw=tw(base,YF,YL),dw=tw('6',YF,YL),tot=bw+dw;
 c.save();c.translate(cx,cy);c.scale(sc,sc);const x0=-tot/2;txt(base,x0,0,YF,INK,'left','middle',YL);
 c.save();c.beginPath();c.rect(x0+bw-10,-195,dw+60,390);c.clip();const e=eio(roll);const vb=Math.sin(roll*Math.PI)*16;
 if(vb>.5)c.filter=`blur(${vb.toFixed(1)}px)`;txt('6',x0+bw,-e*400,YF,INK,'left','middle',YL);txt('7',x0+bw,(1-e)*400,YF,OR,'left','middle',YL);c.restore();c.restore()}
let YS=null;// year transform shared into S4
function yearPos(t){const k=eio(seg(t,10.95,11.55));return{y:lerp(CY-40,336,k),s:lerp(1,.19,k)}}
function s3(t){bg('#fff');const ink=seg(t,8.85,9.2);const p=yearPos(t);c.save();c.globalAlpha=eo(ink);if(ink<1)c.filter=`blur(${(1-ink)*20}px)`;
 const z=lerp(1.06,1,eo(ink))*(1+seg(t,9,11)*.02);year(t,CX,p.y,p.s*z);c.restore();
 blurOut(seg(t,10.9,11.15),()=>rise([['changes',INK],['that.',INK]],1230,78,t,10.0,.1,.6,500),-40);
 chrome(INK,seg(t,8.9,9.3))}

// ---------- S4 · console builds · "The restaurant, rebuilt." (11.2–15.0) ----------
const KW=880,KH=1120;const KC=document.createElement('canvas');KC.width=KW;KC.height=KH;
const ROWS=[['A','Aarav S.','Butter Chicken · 2','Website','New',OR,'#fff'],['M','Meera K.','Masala Dosa · 1','Kiosk','Preparing',INK,'#fff'],['R','Rohan P.','Paneer Tikka · 3','App','Ready','#f1f1f1',INK]];
function consoleCard(t){cSwap(KC.getContext('2d'),()=>{reset();c.clearRect(0,0,KW,KH);rr(1,1,KW-2,KH-2,52);c.fillStyle='#fff';c.fill();c.lineWidth=2;c.strokeStyle=HAIR;c.stroke();
 const a=(t0,d=.5)=>seg(t,t0,t0+d);
 // header
 const h=a(11.55);c.save();c.globalAlpha=eo(h);c.translate((1-eo(h))*-20,0);c.drawImage(LOGO,48,44,64,64);txt('GoOrderly',128,77,F(700,34,1),INK,'left','middle',-.6);c.restore();
 const lv=a(12.35,.45);if(lv>0){const s=sp(lv,8,6);c.save();c.translate(KW-118,76);c.scale(s,s);rr(-70,-26,140,52,26);c.fillStyle=OR;c.fill();
  c.fillStyle='#fff';c.beginPath();c.arc(-38,0,7,0,Math.PI*2);c.fill();txt('Live',10,1,F(600,26),'#fff','center');c.restore()}
 c.fillStyle=HAIR;c.fillRect(48,138,(KW-96)*eio(a(11.6,.7)),2);
 // revenue
 const r=a(11.75,.5);c.save();c.globalAlpha=eo(r);txt('Today',48,196,F(500,28),GR);txt('212 orders',KW-48,196,F(500,28),GR,'right');
 const v=Math.round(48320*eo(seg(fq(t),11.75,12.9))/10)*10;txt('₹'+v.toLocaleString('en-IN'),44,286+(1-eo(r))*20,F(600,116,1),INK,'left','middle',-4.5);c.restore();
 // bars
 const BH=[.32,.4,.36,.52,.48,.6,.55,.7,.64,.8,.74,1];for(let i=0;i<12;i++){const k=eox(a(11.95+i*.035,.55));const hh=150*BH[i]*k;
  rr(48+i*66,520-hh,44,Math.max(hh,.1),10);c.fillStyle=i==11?OR:(i>=9?INK:'#dcdcdc');c.fill()}
 c.fillStyle=HAIR;c.fillRect(48,544,KW-96,2);
 // live orders
 txt('Live orders',48,602,F(600,30),INK);
 ROWS.forEach((rw,i)=>{const k=a(12.45+i*.14,.6);if(k<=0)return;const e=eox(k);const y=650+i*114;c.save();c.globalAlpha=cl(k*2.5);c.translate((1-e)*120,0);
  c.fillStyle=i==0?OR:INK;c.beginPath();c.arc(84,y+48,34,0,Math.PI*2);c.fill();txt(rw[0],84,y+49,F(600,28,1),'#fff','center');
  txt(rw[1],140,y+30,F(600,30),INK);txt(rw[2]+'  ·  '+rw[3],140,y+70,F(400,26),GR);
  const cf=F(600,24),cw=tw(rw[4],cf)+44;rr(KW-48-cw,y+26,cw,46,23);c.fillStyle=rw[5];c.fill();txt(rw[4],KW-48-cw/2,y+50,cf,rw[6],'center');
  if(i<2){c.fillStyle='#f3f3f3';c.fillRect(140,y+106,KW-188,2)}c.restore()});
 // bottom tabs
 const bt=a(12.9,.5);c.save();c.globalAlpha=eo(bt);c.fillStyle=HAIR;c.fillRect(0,KH-110,KW,2);
 ['Orders','Menu','Customers','Reports'].forEach((s,i)=>{txt(s,KW*(i+.5)/4,KH-55,F(i==0?600:500,26),i==0?INK:GR,'center')});c.restore()})}
const TAB={w:968,h:1208};let _tab=null;function tablet(){return _tab||(_tab=makeDevice({W,H,w:TAB.w,h:TAB.h,r:78,d:54,b:18,screen:{inset:40,r:42},D:3400}))}
function s4(t){bg('#fff');const z=1+seg(t,11.2,15)*.025;const ex=seg(t,14.72,15.05);
 c.save();c.translate(CX,CY);c.scale(z,z);c.translate(-CX,-CY);
 blurOut(ex,()=>{
  const p=yearPos(t);year(t,CX,p.y,p.s);
  rise([['The',INK],['restaurant,',INK]],446,96,t,11.42,.1,.7);rise([['rebuilt.',OR]],550,96,t,11.95,.1,.8);
  // console
  const k=seg(t,11.25,12.7);const e=eox(k);consoleCard(t);const dr=seg(t,11.25,14.9);
  const pose={x:CX,y:1112+(1-e)*420,s:.62*(1-(1-e)*.12),rx:lerp(.42,.13,e)-dr*.05,ry:lerp(-.75,-.2,e)+dr*.3,rz:lerp(-.1,0,e),glow:1};
  // contact + ambient shadow on the white floor
  c.save();c.globalAlpha=cl(k*2);const sy=pose.y+TAB.h*pose.s*.5+36;
  c.filter='blur(38px)';c.fillStyle='rgba(0,0,0,.16)';c.beginPath();c.ellipse(pose.x+20,sy,TAB.w*pose.s*.46,34,0,0,Math.PI*2);c.fill();
  c.filter='blur(12px)';c.fillStyle='rgba(0,0,0,.18)';c.beginPath();c.ellipse(pose.x+8,sy-18,TAB.w*pose.s*.36,10,0,0,Math.PI*2);c.fill();c.restore();
  c.save();c.globalAlpha=cl(k*3);c.drawImage(tablet().draw(KC,pose),0,0);c.restore();
  // surface pills
  const P=['Website','App','Kiosk','Console'],pf=F(500,28),pw=P.map(s=>tw(s,pf)+56),g=18,tot=pw.reduce((a,b)=>a+b,0)+g*3;let x=CX-tot/2;
  P.forEach((s,i)=>{const PT=[14.0,14.8,15.3,16.0];const pk=seg(RT,PT[i],PT[i]+.45);if(pk>0){const s_=sp(pk,8,6.5);const fill=i==3?seg(RT,16.9,17.02):0;c.save();c.translate(x+pw[i]/2,652);c.scale(s_,s_);c.globalAlpha=cl(pk*3);
   rr(-pw[i]/2,-29,pw[i],58,29);c.fillStyle=fill>0?INK:'#fff';c.fill();c.lineWidth=2;c.strokeStyle=INK;c.stroke();txt(s,0,1,pf,fill>0?'#fff':INK,'center');c.restore()}x+=pw[i]+g})
 },-120);c.restore();chrome(INK,1-seg(t,14.6,14.9))}

// ---------- S5 · end card (15.0–17.5) ----------
function s5(t){bg('#fff');const lk=seg(t,15.05,15.55);const ls=lerp(170,128,sp(seg(t,15.2,15.9),7,5));const rv=seg(t,15.65,16.2);
 const wf=F(700,92,1),wm='GoOrderly',wl=-2.5,ww=tw(wm,wf,wl);const gw=ls+26+ww*eio(rv);const gx=CX-gw/2,gy=CY-70;
 c.save();c.globalAlpha=eo(lk);if(lk<1)c.filter=`blur(${(1-lk)*18}px)`;c.drawImage(LOGO,gx,gy-ls/2+(1-eo(lk))*40,ls,ls);c.restore();
 if(rv>0){c.save();c.beginPath();c.rect(gx+ls+26,0,ww*eio(rv)+6,H);c.clip();txt(wm,gx+ls+26,gy+2,wf,INK,'left','middle',wl);c.restore()}
 rise([['The',INK],['Restaurant,',INK],['Rebuilt.',INK]],CY+90,46,t,16.1,.07,.6,500,-.01);
 const d=seg(t,16.45,16.95);if(d>0){c.save();c.globalAlpha=eo(d);c.translate(0,(1-eo(d))*14);txt('1 · 1 · 2027',CX,CY+170,F(600,34),OR,'center','middle',6);c.restore()}}

// ---------- timeline ----------
const SC=[[0,3.05,s1],[3.05,8.85,s2],[8.85,11.2,s3],[11.2,15.0,s4],[15.0,17.51,s5]];
const KO=[0,5.6,5.7,6.7,7.5,8.3,8.85,9.25,10.0,10.95,11.42,11.95,13.5,14.72,15.0,15.65,16.1,16.45,17.5],KNW=[0,5.6,5.95,6.9,7.75,8.95,9.45,9.9,10.55,11.3,11.87,12.85,13.82,17.3,17.45,17.75,18.2,18.75,20.4];
function toOld(t){for(let i=1;i<KNW.length;i++)if(t<=KNW[i])return lerp(KO[i-1],KO[i],(t-KNW[i-1])/(KNW[i]-KNW[i-1]));return 17.5}let RT=0;
window.DUR=20.4;
window.renderAt=function(T){RT=T;const t=toOld(T);reset();for(const [a,b,f] of SC){if(t>=a&&t<b){f(t);break}}
 if(t>=15&&t<15.2){c.save();c.globalAlpha=1-seg(t,15,15.2);c.fillStyle='#fff';c.fillRect(0,0,W,H);c.restore()}};
