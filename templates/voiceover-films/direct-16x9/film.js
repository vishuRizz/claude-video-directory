// GoOrderly — "Direct". 1920x1080, pure function renderAt(t).
const cv=document.getElementById('cv');let c=cv.getContext('2d');const W=1920,H=1080,CX=960,CY=540;
const OR='#FF4401',OR2='#FF4401',INK='#0b0b0b',RED='#FF4401';
// ---------- helpers ----------
const cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),lerp=(a,b,k)=>a+(b-a)*k,seg=(t,a,b)=>cl((t-a)/(b-a));
const eo=k=>1-Math.pow(1-k,3),eio=k=>k<.5?4*k*k*k:1-Math.pow(-2*k+2,3)/2,ein=k=>k*k*k,eox=k=>k>=1?1:1-Math.pow(2,-10*k);
const sp=(k,f=9,d=6)=>k<=0?0:1-Math.exp(-d*k)*Math.cos(f*k); // spring 0->1 with overshoot
function rr(x,y,w,h,r){r=Math.min(r,w/2,h/2);c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath()}
const F=(w,s,d)=>`${w} ${s}px ${d?'"Inter Display",':''}Inter,sans-serif`;
function txt(s,x,y,font,col,al='left',bl='middle'){c.font=font;c.fillStyle=col;c.textAlign=al;c.textBaseline=bl;c.fillText(s,x,y)}
function tw(s,font){c.font=font;return c.measureText(s).width}
function reset(){c.setTransform(1,0,0,1,0,0);c.globalAlpha=1;c.filter='none';c.globalCompositeOperation='source-over';c.shadowColor='transparent';c.shadowBlur=0;c.letterSpacing='0px'}
function rnd(i){const x=Math.sin(i*127.1+311.7)*43758.5453;return x-Math.floor(x)}
// word with blur/alpha/offset
function word(s,x,y,font,col,k,blurMax=16,dy=14){if(k<=0.001)return;c.save();c.globalAlpha*=cl(k);const b=(1-k)*blurMax;if(b>.3)c.filter=`blur(${b.toFixed(1)}px)`;txt(s,x,y+(1-k)*dy,font,col);c.restore()}
// ---------- noise backgrounds ----------
function h2(x,y){const s=Math.sin(x*127.1+y*311.7)*43758.5453;return s-Math.floor(s)}
function vn(x,y){const ix=Math.floor(x),iy=Math.floor(y),fx=x-ix,fy=y-iy,u=fx*fx*(3-2*fx),v=fy*fy*(3-2*fy);
 const a=h2(ix,iy),b=h2(ix+1,iy),d=h2(ix,iy+1),e=h2(ix+1,iy+1);return a+(b-a)*u+(d-a)*v+(a-b-d+e)*u*v}
function fbm(x,y){let s=0,a=.5;for(let i=0;i<4;i++){s+=a*vn(x,y);x*=2.03;y*=2.03;a*=.5}return s}
const NB=document.createElement('canvas');NB.width=240;NB.height=135;const nb=NB.getContext('2d');const NID=nb.createImageData(240,135);
const PEACH=[[0,[255,250,246]],[.38,[255,236,224]],[.58,[255,214,190]],[.78,[255,184,146]],[1,[255,160,112]]];
const SMOKE=[[0,[8,4,4]],[.4,[40,6,6]],[.62,[110,14,16]],[.82,[190,60,62]],[1,[235,150,150]]];
function ramp(P,v){for(let i=1;i<P.length;i++)if(v<=P[i][0]){const k=(v-P[i-1][0])/(P[i][0]-P[i-1][0]);return P[i-1][1].map((q,j)=>q+(P[i][1][j]-q)*k)}return P[P.length-1][1]}
function field(t,P,mask){const d=NID.data;let o=0;for(let y=0;y<135;y++)for(let x=0;x<240;x++){const px=x/60,py=y/60;
 const qx=fbm(px+t*.05,py),qy=fbm(px+5.2,py+1.3-t*.04);const r=fbm(px+3.5*qx+1.7,py+3.5*qy+9.2+t*.03);
 let v=cl((r-.25)*1.9);const ridge=1-Math.abs(fbm(px*1.6+2*qx,py*1.6+2*qy)-.5)*2;v=cl(v*.85+Math.pow(ridge,6)*.25);
 const m=mask?mask(x/240,y/135):1;const col=ramp(P,v*m);d[o]=col[0];d[o+1]=col[1];d[o+2]=col[2];d[o+3]=255;o+=4}
 nb.putImageData(NID,0,0);c.save();c.imageSmoothingQuality='high';c.filter='blur(6px)';c.drawImage(NB,-30,-20,W+60,H+40);c.restore()}
function marble(t){c.fillStyle='#fff';c.fillRect(0,0,W,H)}
function smoke(){}
// ---------- cursor ----------
function cursor(x,y,s=1,a=1,vx=0,vy=0){const pts=[[0,0],[0,36],[9,27.5],[16,42],[22.5,39],[15.5,25],[27.5,25]];
 const ghost=Math.min(6,Math.hypot(vx,vy)/120|0);
 for(let g=ghost;g>=0;g--){c.save();c.globalAlpha=a*(g?0.18:1);c.translate(x-vx*g*.006,y-vy*g*.006);c.scale(1.5*s,1.5*s);
  c.beginPath();pts.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.closePath();c.lineJoin='round';c.lineWidth=2.6;c.strokeStyle='#fff';c.stroke();c.fillStyle='#0d0d0d';c.fill();c.restore()}}
// path helper: returns [x,y,vx,vy] on cubic bezier
function bez(p,k){const u=1-k;const x=u*u*u*p[0]+3*u*u*k*p[2]+3*u*k*k*p[4]+k*k*k*p[6],y=u*u*u*p[1]+3*u*u*k*p[3]+3*u*k*k*p[5]+k*k*k*p[7];return[x,y]}
// sparkle (4-point star)
function star(x,y,r,col,rot=0){c.save();c.translate(x,y);c.rotate(rot);c.beginPath();for(let i=0;i<4;i++){const a=i*Math.PI/2;c.quadraticCurveTo(Math.cos(a-Math.PI/4)*r*.18,Math.sin(a-Math.PI/4)*r*.18,Math.cos(a)*r,Math.sin(a)*r)}
 c.quadraticCurveTo(r*.18*Math.cos(-Math.PI/4),r*.18*Math.sin(-Math.PI/4),r,0);c.closePath();c.fillStyle=col;c.fill();c.restore()}
function sparkles(x,y,s,col,rot=0){star(x-s*.15,y+s*.05,s*.55,col,rot);star(x+s*.42,y-s*.38,s*.28,col,-rot);star(x+s*.42,y+s*.4,s*.22,col,rot)}
// ===================== SCENES =====================
// ===== OPENING (0-5.75) — rebuilt for depth: big type, floating code glyphs, orange smoke, 3D frosted till card =====
const LINE='Paying 25% on every single order';
const TY0=1.0,TYD=.058;
const HOT=['every','single','order'];
// background glyphs: [text, x, y, size, depth]
const GLY=[['₹ 640',.30,.10,46,1],['#',.10,.08,40,.8],['−25%',.60,.28,46,.9],['#',.92,.09,40,.7],['ORD #4821',.17,.28,46,1],
 ['₹ 1,240',.78,.30,46,1],['+',.08,.66,40,.8],['%',.75,.64,40,.7],['₹ 380',.48,.74,46,.9],['{ *',.66,.72,40,.8],['#',.05,.84,40,.6],
 ['= ₹',.24,.88,42,.8],['<',.88,.87,40,.7],['−₹160',.86,.52,40,.6],['*',.40,.18,36,.5],['ORD #3317',.14,.50,40,.6]];
function bgDark(){c.fillStyle='#070606';c.fillRect(0,0,W,H)}
function glyphs(t,a){if(a<=0)return;c.save();c.letterSpacing='-1px';
 GLY.forEach((g,i)=>{const k=eo(seg(t,1.55+rnd(i)*1.0,2.05+rnd(i)*1.0));if(k<=0)return;const d=g[4];
  const x=g[1]*W+(t-2)*14*d*(i%2?1:-1),y=g[2]*H-(t-2)*10*d;c.save();c.globalAlpha=a*k*(.16+.10*d);
  const b=(1-d)*5+(1-k)*8;if(b>.4)c.filter=`blur(${b.toFixed(1)}px)`;txt(g[0],x,y,F(500,g[3]*(.8+.3*d),1),'#bdb6b2','center');c.restore()});c.restore()}
// smoke: dedicated higher-res buffer, orange on black, rising from the bottom
const SB=document.createElement('canvas');SB.width=320;SB.height=180;const sbx=SB.getContext('2d');const SID=sbx.createImageData(320,180);
const SMK=[[0,[7,6,6]],[.35,[26,9,4]],[.58,[78,22,6]],[.78,[150,50,16]],[.92,[205,104,66]],[1,[236,160,128]]];
function smoke(t,amt){if(amt<=0)return;const d=SID.data;let o=0;const T=t*.55;
 for(let y=0;y<180;y++)for(let x=0;x<320;x++){const px=x/70,py=y/70;
  const qx=fbm(px+T*.12,py-T*.10),qy=fbm(px+5.2-T*.05,py+1.3-T*.14);const r=fbm(px+3.2*qx+1.7,py+3.2*qy+9.2-T*.08);
  const fx=x/320,fy=y/180;const m=Math.pow(fy,1.8)*1.15+(1-fx)*.22*Math.pow(fy,1.4)-(fx>.6?(fx-.6)*.5*fy:0);
  const v=cl((r-.12)*1.35*cl(m)*amt+ cl(m)*amt*.18);const col=ramp(SMK,v);d[o]=col[0];d[o+1]=col[1];d[o+2]=col[2];d[o+3]=255;o+=4}
 sbx.putImageData(SID,0,0);c.save();c.imageSmoothingQuality='high';c.filter='blur(14px)';c.drawImage(SB,-40,-24,W+80,H+48);c.restore()}
function s1(t){bgDark();const dim=seg(t,3.05,3.4);glyphs(t,1-dim);
 const n=cl(Math.floor((t-TY0)/TYD),0,LINE.length);const font=F(500,104,1);const scr=seg(t,3.0,3.3);
 const zoom=1+seg(t,0,3.3)*.05;c.save();c.translate(CX,CY);c.scale(zoom,zoom);c.translate(-CX,-CY);c.letterSpacing='-2px';
 if(scr<=0){const full=LINE.slice(0,n);const w=tw(full,font);let x=CX-w/2;const ws=LINE.split(' ');let ci=0;
  for(const wd of ws){const a=ci,b=ci+wd.length;ci=b+1;if(a>=n)break;const part=wd.slice(0,Math.max(0,n-a));const ww=tw(part,font);
   const typedAt=TY0+(b-1)*TYD,cur=(n>a&&n<=b+1)||(wd==='order'&&n>=LINE.length),hot=HOT.includes(wd)&&cur&&t<typedAt+.55;
   if(hot){c.save();c.strokeStyle='rgba(255,255,255,.16)';c.lineWidth=2;c.strokeRect(x-14,CY-66,ww+28,132);c.restore()}
   txt(part,x,CY,font,hot?OR:'#f4f1ef');x+=ww+tw(' ',font)}
  const on=(n<LINE.length&&t>TY0)||Math.floor(t*2.2)%2===0;if(on){c.fillStyle=t<TY0?OR:'#fff';c.fillRect(CX+w/2+10,CY-56,8,112)}}
 else{const Lc=Math.round(lerp(LINE.length,9,eio(scr)));let s='';const ch='**##%₹#*';for(let i=0;i<Lc;i++)s+=ch[(i*5+Math.floor(t*30))%ch.length];
  const f2=F(600,lerp(104,46,eio(scr)),1);const w=tw(s,f2);c.save();c.globalAlpha=eio(scr);c.fillStyle='rgba(255,255,255,.06)';c.strokeStyle='rgba(255,255,255,.18)';c.lineWidth=2;rr(CX-w/2-30,CY-44,w+60,88,14);c.fill();c.stroke();c.restore();
  txt(s,CX,CY,f2,mix('#f4f1ef',OR,eio(scr)),'center')}
 c.restore()}
// ---------- 3D frosted till card ----------
const CW=660,CH=900;const CD=document.createElement('canvas');CD.width=CW;CD.height=CH;
const ORDERS=[640,480,1240,380,720,960,560,820,1100,450];
const PJ=document.createElement('canvas');PJ.width=W;PJ.height=H;const pj=PJ.getContext('2d');
function persp(img,cx,cy,sc,ry,rx,alpha=1){const w=img.width,h=img.height;
 if(Math.abs(ry)<.003&&Math.abs(rx)<.003){c.save();c.globalAlpha=alpha;c.drawImage(img,cx-w*sc/2,cy-h*sc/2,w*sc,h*sc);c.restore();return}
 pj.setTransform(1,0,0,1,0,0);pj.clearRect(0,0,W,H);pj.imageSmoothingQuality='high';const N=140,f=1500;let prev=null;
 for(let i=0;i<N;i++){const u0=i/N,u1=(i+1)/N;const x0=(u0-.5)*w*sc,x1=(u1-.5)*w*sc;const z0=x0*Math.sin(ry),z1=x1*Math.sin(ry);
  const s0=f/(f+z0),s1=f/(f+z1);const X0=Math.round(cx+x0*Math.cos(ry)*s0),X1=Math.round(cx+x1*Math.cos(ry)*s1);if(X1<=X0)continue;
  const hh=h*sc*(s0+s1)/2*Math.cos(rx);const sh=(u0-.5)*Math.sin(rx)*h*sc*.12;pj.drawImage(img,u0*w,0,(u1-u0)*w,h,X0,cy-hh/2+sh,X1-X0,hh)}
 c.save();c.globalAlpha=alpha;c.drawImage(PJ,0,0);c.restore()}
function frost(cx,cy,w,h,a){if(a<=0)return;c.save();c.globalAlpha=a;rr(cx-w/2+6,cy-h/2+6,w-12,h-12,54*w/CW);c.clip();c.filter='blur(26px)';c.drawImage(SB,-40,-24,W+80,H+48);c.restore()}
// ---------- clean receipt stack (3.25-5.75): white cards on black ----------
const RW=560,RH=760;const RC={};
function receipt(k){if(RC[k])return RC[k];const cv2=document.createElement('canvas');cv2.width=RW;cv2.height=RH;
 cSwap(cv2.getContext('2d'),()=>{const sub=ORDERS[k%ORDERS.length];const L=[['Commission (25%)',Math.round(sub*.25),1],['Delivery fee',Math.round(30+sub*.05),0],['Ad boost',Math.round(18+sub*.03),0],['Packaging',12,0]];
  const lost=L.reduce((s,l)=>s+l[1],0);
  rr(0,0,RW,RH,34);c.fillStyle='#fff';c.fill();
  txt(`Payout  ·  Order #${4800+((k*373)%900)}`,44,62,F(500,21),'#8a8a8a');rr(RW-158,44,114,36,18);c.fillStyle='#f2f2f2';c.fill();txt('Delivered',RW-101,63,F(500,17),'#5a5a5a','center');
  c.letterSpacing='-3px';txt('₹'+sub.toLocaleString('en-IN'),40,158,F(600,96,1),'#0b0b0b');c.letterSpacing='0px';
  // split bar
  const bw=RW-88,by=240;rr(44,by,bw,14,7);c.fillStyle='#0b0b0b';c.fill();c.save();rr(44,by,bw,14,7);c.clip();c.fillStyle=OR;c.fillRect(44+bw*.75,by,bw*.25,14);c.fillStyle='#fff';c.fillRect(44+bw*.75-2,by,4,14);c.restore();
  txt('You 75%',44,by+42,F(500,18),'#0b0b0b');txt('App 25%',RW-44,by+42,F(600,18),OR,'right');
  L.forEach((l,i)=>{const y=360+i*62;txt(l[0],44,y,F(400,23),'#3a3a3a');txt('−₹'+l[1],RW-44,y,F(600,24),l[2]?OR:'#0b0b0b','right');if(i<3){c.fillStyle='#ececec';c.fillRect(44,y+31,RW-88,1.5)}});
  // tear line + notches
  c.save();c.setLineDash([8,8]);c.strokeStyle='#d6d6d6';c.lineWidth=2;c.beginPath();c.moveTo(40,618);c.lineTo(RW-40,618);c.stroke();c.restore();
  c.save();c.globalCompositeOperation='destination-out';c.beginPath();c.arc(0,618,18,0,7);c.arc(RW,618,18,0,7);c.fill();c.restore();
  txt('You keep',44,688,F(500,24),'#8a8a8a');c.letterSpacing='-2px';txt('₹'+(sub-lost).toLocaleString('en-IN'),RW-44,688,F(700,52,1),'#0b0b0b','right');c.letterSpacing='0px'});
 return RC[k]=cv2}
const DROP0=3.25,DT=.38;
function s2(t){c.fillStyle='#000';c.fillRect(0,0,W,H);
 const cur=Math.max(0,Math.floor((t-DROP0)/DT));const z=1+seg(t,3.25,5.75)*.06;c.save();c.translate(CX,CY+10);c.scale(z,z);c.translate(-CX,-CY-10);
 // first card arrives with real perspective
 const e0=seg(t,DROP0,DROP0+.65);
 for(let k=Math.max(0,cur-4);k<=cur;k++){const tk=DROP0+k*DT;const a=seg(t,tk,tk+.3);const age=cur-k;
  const rot=(rnd(k+3)-.5)*.09,ox=(rnd(k+11)-.5)*40,oy=(rnd(k+17)-.5)*24;
  if(k===0&&e0<1){const s=sp(e0,7,5.2);persp(receipt(0),CX+(1-eo(e0))*180,CY+20+(1-eo(e0))*50,lerp(.5,1,s),lerp(.95,0,eo(e0)),lerp(.35,0,eo(e0)),cl(e0*3));continue}
  const s=k===0?1:sp(a,8,6.5);const e=k===0?1:eox(a);c.save();c.translate(CX+ox+(1-e)*(k%2?260:-260),CY+oy+(1-e)*900);c.rotate(rot+(1-cl(s))*(k%2?.35:-.35));
  if(age>0){c.filter=`brightness(${1-Math.min(.6,age*.14)})`}
  c.shadowColor='rgba(0,0,0,.55)';c.shadowBlur=50;c.shadowOffsetY=20;c.drawImage(receipt(k),-RW/2,-RH/2);c.restore()}
 c.restore()}
// iris transition (old scene inside shrinking ring)
function iris(t,a,b,oldF,newF){newF(t);const k=seg(t,a,b);const R=lerp(1250,0,eio(k));if(R<=1)return;c.save();c.beginPath();c.arc(CX,CY,R,0,7);c.clip();oldF(t);c.restore();
 c.save();c.filter=`blur(${18+20*(1-k)}px)`;c.beginPath();c.arc(CX,CY,R,0,7);c.lineWidth=60+120*k;c.strokeStyle='#000';c.stroke();c.restore()}
// S3 words on marble
const PH=[[6.6,'order again.'],[8.0,'remember you.'],[9.35,'leave their number.']];
function wordsLayout(ph,font){const ws=['Few',...ph.split(' ')];const sw=tw(' ',font);const wd=ws.map(w=>tw(w,font));const tot=wd.reduce((a,b)=>a+b,0)+sw*(ws.length-1);let x=CX-tot/2;return ws.map((w,i)=>{const r={w,x};x+=wd[i]+sw;return r})}
function fewWords(t){const font=F(600,76,1);let cur=0;for(let i=0;i<PH.length;i++)if(t>=PH[i][0]-.05)cur=i;
 const L=wordsLayout(PH[cur][1],font),P=cur?wordsLayout(PH[cur-1][1],font):L;const mv=eio(seg(t,PH[cur][0]-.05,PH[cur][0]+.35));
 // "Few"
 const fk=seg(t,6.35,6.75);word('Few',lerp(P[0].x,L[0].x,mv),CY,font,INK,eo(fk));
 // outgoing previous phrase
 if(cur){const ok=seg(t,PH[cur][0]-.05,PH[cur][0]+.25);P.slice(1).forEach((p,i)=>word(p.w,p.x,CY,font,INK,1-ok,14,-14))}
 const end=seg(t,10.3,10.55);
 L.slice(1).forEach((p,i)=>{const k=eo(seg(t,PH[cur][0]+.08+i*.09,PH[cur][0]+.5+i*.09));const settle=seg(t,PH[cur][0]+.55,PH[cur][0]+1.0);
  const col=settle>=1?INK:mix(OR,INK,eio(settle));word(p.w,p.x,CY,font,col,k*(1-end))})}
function mix(a,b,k){const pa=[1,3,5].map(i=>parseInt(a.substr(i,2),16)),pb=[1,3,5].map(i=>parseInt(b.substr(i,2),16));return`rgb(${pa.map((v,i)=>Math.round(v+(pb[i]-v)*k)).join(',')})`}
function s3(t){marble(t);c.save();const z=1+seg(t,6.4,10)*.04;c.translate(CX,CY);c.scale(z,z);c.translate(-CX,-CY);fewWords(t);c.restore()}
// brand wipe 9.95-10.95: orange swoosh sweeps, then logo on white
function swoosh(k){c.save();c.translate(lerp(2300,-700,eio(k)),lerp(1500,-500,eio(k)));c.rotate(-.65);
 c.fillStyle=OR;rr(-1400,-560,2800,1120,560);c.fill();c.restore()}
function s4(t){c.fillStyle='#fff';c.fillRect(0,0,W,H);
 // logo + wordmark
 const lk=sp(seg(t,10.95,11.55),7,5);const ls=lerp(300,120,lk);const reveal=seg(t,11.45,12.0);const sub=seg(t,12.15,12.9);
 const wmF=F(700,86,1),wm='GoOrderly',subF=F(500,48,1),subS='Direct Ordering';const wmW=tw(wm,wmF),subW=tw(subS,subF);
 const groupW=120+24+wmW*eio(reveal)+(sub>0?40+subW:0)*eio(seg(t,12.05,12.4));const gx=CX-groupW/2;const out=seg(t,13.25,13.6);
 c.save();c.translate(-eio(out)*900,0);if(out>0){c.filter=`blur(${out*24}px)`;c.globalAlpha=1-out}
 const lx=lerp(CX,gx+60,eio(seg(t,11.35,11.85)));c.drawImage(LOGO,lx-ls/2,CY-ls/2-6,ls,ls);
 if(reveal>0){c.save();c.beginPath();c.rect(gx+144,0,wmW*eio(reveal)+4,H);c.clip();const g=c.createLinearGradient(gx+144,0,gx+144+wmW,0);const e=eio(reveal);
  g.addColorStop(0,INK);g.addColorStop(cl(e-.05),INK);g.addColorStop(cl(e),OR);g.addColorStop(1,OR);c.font=wmF;c.fillStyle=g;c.textBaseline='middle';c.textAlign='left';c.letterSpacing='-2px';c.fillText(wm,gx+144,CY);c.restore()}
 const sx=gx+144+wmW+40;if(t>11.95){const n=Math.floor(cl((t-12.15)/.05,0,subS.length));txt(subS.slice(0,n),sx,CY+6,subF,INK);
  const cw=tw(subS.slice(0,n),subF);if(Math.floor(t*2.4)%2||n<subS.length)c.fillStyle=OR,c.fillRect(sx+cw+6,CY-30,3,64)}
 c.restore()}
function brandWipe(t){if(t<10.95){s3(t)}else s4(t);const k=seg(t,10.35,11.15);if(k>0&&k<1)swoosh(k)}
// S5 toggle + cursor 13.5-16.3
function toggle(x,y,s,on,a=1){c.save();c.globalAlpha=a;c.translate(x,y);c.scale(s,s);const w=190,h=100;
 c.shadowColor='rgba(0,0,0,.12)';c.shadowBlur=30;c.shadowOffsetY=10;rr(-w/2,-h/2,w,h,50);c.fillStyle=mix('#e6e6e6',OR,cl(on));c.fill();c.shadowColor='transparent';
 c.strokeStyle='rgba(0,0,0,.06)';c.lineWidth=2;c.stroke();const kx=lerp(-w/2+50,w/2-50,on);c.shadowColor='rgba(0,0,0,.25)';c.shadowBlur=14;c.shadowOffsetY=4;
 c.beginPath();c.arc(kx,0,40,0,7);c.fillStyle='#fff';c.fill();c.restore()}
function s5(t){c.fillStyle='#fff';c.fillRect(0,0,W,H);const a=eo(seg(t,13.55,13.95));const on=sp(seg(t,15.15,15.6),10,7);const press=t>15.05&&t<15.25?.94:1;
 const zs=1+seg(t,13.6,16.2)*.25;toggle(CX,CY,a*zs*press,cl(on,0,1.08),a);
 if(on>0){c.save();c.globalAlpha=.25*(1-seg(t,15.2,15.9));c.beginPath();c.arc(CX+60*zs,CY,40*zs+seg(t,15.2,15.9)*120,0,7);c.strokeStyle=OR;c.lineWidth=3;c.stroke();c.restore()}
 // cursor path
 const P1=[-100,120, 700,40, 1500,180, 1260,330],P2=[1260,330, 1050,480, 1180,780, 1180,700],P3=[1180,700,1100,620,1000,560,CX-40,CY-10];
 let p,v=[0,0];const f=(P,a,b,e=eio)=>{const k1=e(seg(t,a,b)),k0=e(seg(t-1/30,a,b));const q=bez(P,k1),q0=bez(P,k0);return[q,[(q[0]-q0[0])*30,(q[1]-q0[1])*30]]};
 if(t<13.75)return;if(t<14.35)[p,v]=f(P1,13.75,14.35,x=>x);else if(t<14.7)[p,v]=f(P2,14.35,14.7,x=>x);else if(t<15.0)[p,v]=f(P3,14.7,15.0,eo);
 else if(t<15.6)p=[CX-40,CY-10];else[p,v]=f([CX-40,CY-10,CX+100,CY+60,CX+500,CY+200,2200,1300],15.6,16.1,ein);
 const cs=(t>15.05&&t<15.25?.85:1)*zs*.9;cursor(p[0]+60*zs*0,p[1],cs,1,v[0],v[1])}
// S6 menu table on marble, then "Go live" button
const MENU=[['Paneer Tikka Roll','Rolls','₹180','Live','#F6B26B'],['Veg Biryani','Rice','₹220','Live','#E8A33D'],['Butter Chicken','Mains','₹320','Live','#E0693A'],['Masala Dosa','South Indian','₹140','Live','#E9C46A'],
 ['Cold Coffee','Beverages','₹120','Live','#B08968'],['Chole Bhature','Mains','₹160','Sold out','#D98E3F'],['Gulab Jamun','Desserts','₹90','Live','#C0604A'],['Mango Lassi','Beverages','₹110','Live','#F4C542']];
function table(t,ox,oy,s,tint){const w=1000,h=640;c.save();c.translate(ox,oy);c.scale(s,s);
 c.shadowColor='rgba(0,0,0,.12)';c.shadowBlur=50;c.shadowOffsetY=24;rr(-w/2,-h/2,w,h,26);c.fillStyle='#fff';c.fill();c.shadowColor='transparent';
 const cols=[-w/2+48,-w/2+400,-w/2+640,-w/2+840];['Item','Category','Price','Status'].forEach((s,i)=>txt(s,cols[i],-h/2+44,F(500,19),'#838383'));
 c.fillStyle='#ededed';c.fillRect(-w/2+30,-h/2+72,w-60,2);
 const hl=seg(t,17.0,18.3);const hy=-h/2+120+Math.floor(hl*7.99)*68;if(hl>0&&hl<1){rr(-w/2+24,hy-30,w-48,60,10);c.fillStyle='rgba(255,68,1,.06)';c.fill();c.fillStyle=OR;c.fillRect(-w/2+24,hy-30,3,60)}
 MENU.forEach((m,i)=>{const y=-h/2+120+i*68;const k=eo(seg(t,16.55+i*.1,16.95+i*.1));if(k<=0)return;c.save();c.globalAlpha=k;c.translate(0,(1-k)*16);
  rr(cols[0],y-20,40,40,10);c.fillStyle=i%2?INK:OR;c.fill();c.beginPath();c.arc(cols[0]+20,y,8,0,7);c.fillStyle='#fff';c.fill();
  txt(m[0],cols[0]+58,y,F(500,22),'#1e1e1e');txt(m[1],cols[1],y,F(400,21),'#646464');txt(m[2],cols[2],y,F(600,22),'#1e1e1e');
  const live=m[3]==='Live';const cw=live?78:110;rr(cols[3],y-17,cw,34,17);c.fillStyle=live?'#FFF0E8':'#f0f0f0';c.fill();c.beginPath();c.arc(cols[3]+16,y,5,0,7);c.fillStyle=live?OR:'#9a9a9a';c.fill();
  txt(m[3],cols[3]+28,y+1,F(600,17),live?OR:'#8a8a8a');if(i<7){c.fillStyle='#f2f2f2';c.fillRect(-w/2+30,y+34,w-60,1.5)}c.restore()});
 if(tint>0){rr(-w/2,-h/2,w,h,26);c.fillStyle=`rgba(255,68,1,${tint})`;c.fill()}
 c.restore()}
function frames(s,a){for(let i=2;i>=1;i--){c.save();c.globalAlpha=a*(.42-.1*i);const w=(480+i*150)*s,h=(170+i*110)*s;c.shadowColor='rgba(0,0,0,.08)';c.shadowBlur=40;rr(CX-w/2,CY-h/2,w,h,28+i*10);c.fillStyle='#fff';c.fill();c.strokeStyle='rgba(0,0,0,.08)';c.lineWidth=2;c.stroke();c.restore()}}
function goBtn(t,s,a){c.save();c.globalAlpha=a;c.translate(CX,CY);c.scale(s,s);const w=420,h=116;c.shadowColor='rgba(255,68,1,.4)';c.shadowBlur=40;c.shadowOffsetY=14;rr(-w/2,-h/2,w,h,22);
 c.fillStyle=OR;c.fill();c.shadowColor='transparent';c.strokeStyle='rgba(255,255,255,.25)';c.lineWidth=2;c.stroke();
 // storefront icon
 c.save();c.translate(-118,0);c.strokeStyle='#fff';c.lineWidth=4;c.lineJoin='round';c.beginPath();c.moveTo(-20,-6);c.lineTo(-16,-20);c.lineTo(16,-20);c.lineTo(20,-6);c.closePath();c.stroke();c.beginPath();c.rect(-16,-6,32,24);c.stroke();c.fillStyle='#fff';c.fillRect(-5,4,10,14);c.restore();
 txt('Go live',22,2,F(600,42,1),'#fff','center');c.restore()}
function s6(t){marble(t);const fk=eo(seg(t,16.2,16.75));const sh=eio(seg(t,18.25,18.85));
 if(sh<1){c.save();const sx=lerp(1,.42,sh),sy=lerp(1,.18,sh);c.translate(CX,CY+(1-fk)*120);c.transform(1,0,(1-fk)*-.3,1,0,0);c.scale(sx,lerp(.35,1,fk)*sy/1);c.globalAlpha=fk;table(t,0,0,1,sh);c.restore()}
 const bk=seg(t,18.6,19.2);if(bk>0){const pr=t>19.25&&t<19.45?.93:1;frames(lerp(.8,1,sp(bk))*(t>19.3?1+seg(t,19.3,19.9)*.06:1),cl(bk*2));goBtn(t,lerp(.6,1,sp(bk))*pr,cl(bk*3));
  if(t>19.3){const r=seg(t,19.3,19.85);c.save();c.globalAlpha=(1-r)*.5;rr(CX-210-r*160,CY-58-r*80,420+r*320,116+r*160,22+r*30);c.strokeStyle='#fff';c.lineWidth=4;c.stroke();c.restore()}}
 // cursor tap
 if(t>18.7&&t<19.85){const k=eo(seg(t,18.7,19.2));cursor(lerp(1500,CX+90,k),lerp(900,CY+20,k),t>19.25&&t<19.45?.82:1)}
 const fl=seg(t,19.6,19.9);if(fl>0){c.fillStyle=`rgba(255,255,255,${eio(fl)})`;c.fillRect(0,0,W,H)}}
// S7 order cards column on white
const ORD=[['Rohan Mehta','RM','#5B8DEF','Delivery · Website','2× Veg Biryani, 1× Mango Lassi','₹550','Your website'],
 ['Priya Nair','PN','#E36AA6','Table 6 · Kiosk','1× Masala Dosa, 1× Cold Coffee','₹260','In-store kiosk'],
 ['Aditya Rao','AR','#2BB673','Pickup · App','3× Paneer Tikka Roll','₹540','Your app'],
 ['Sneha Kapoor','SK','#9B6AE3','Delivery · Website','1× Butter Chicken, 4× Naan','₹480','Your website'],
 ['Karan Malhotra','KM','#F2A33A','Table 2 · Kiosk','2× Chole Bhature','₹320','In-store kiosk'],
 ['Ishita Verma','IV','#3BB4C9','Pickup · App','1× Veg Biryani, 2× Gulab Jamun','₹400','Your app'],
 ['Aarav Sharma','AS','#FF6A2B','Delivery · Website','2× Paneer Tikka Roll, 1× Cold Coffee','₹480','Your website'],
 ['Meera Iyer','MI','#7A9E3B','Table 9 · Kiosk','1× Mango Lassi','₹110','In-store kiosk']];
const FINAL=6;
function icon(kind,x,y,col){c.save();c.translate(x,y);c.strokeStyle=col;c.fillStyle=col;c.lineWidth=2.2;c.lineCap='round';c.lineJoin='round';
 if(kind==='bag'){c.beginPath();c.rect(-8,-5,16,14);c.stroke();c.beginPath();c.arc(0,-5,5,Math.PI,0);c.stroke()}
 else if(kind==='rupee'){txt('₹',0,1,F(600,17),col,'center')}
 else if(kind==='src'){c.beginPath();c.arc(0,0,8,0,7);c.stroke();c.beginPath();c.moveTo(-8,0);c.lineTo(8,0);c.moveTo(0,-8);c.quadraticCurveTo(5,0,0,8);c.quadraticCurveTo(-5,0,0,-8);c.stroke()}
 c.restore()}
function orderCard(o,t,st){// st: 0 ringing, >0 accepted progress
 const w=620,h=330;c.shadowColor='rgba(40,20,10,.10)';c.shadowBlur=40;c.shadowOffsetY=16;rr(-w/2,-h/2,w,h,24);c.fillStyle='#fff';c.fill();c.shadowColor='transparent';
 c.lineWidth=st>0?3:1.5;c.strokeStyle=st>0?mix('#e8e8e8',OR,cl(st*2)):'#e8e8e8';c.stroke();
 
 // avatar
 c.beginPath();c.arc(-w/2+58,-h/2+58,30,0,7);c.fillStyle=o===ORD[FINAL]?OR:INK;c.fill();txt(o[1],-w/2+58,-h/2+59,F(600,20),'#fff','center');
 c.beginPath();c.arc(-w/2+80,-h/2+80,9,0,7);c.fillStyle='#fff';c.fill();c.beginPath();c.arc(-w/2+80,-h/2+80,6,0,7);c.fillStyle=OR;c.fill();
 txt(o[0],-w/2+106,-h/2+46,F(600,23),'#1a1a1a');txt(o[3],-w/2+106,-h/2+74,F(400,18),'#767676');
 const rows=[['bag','Items',o[4]],['rupee','Total',o[5]],['src','Source',o[6]]];
 rows.forEach((r,i)=>{const y=-h/2+132+i*44;icon(r[0],-w/2+42,y,'#868686');txt(r[1],-w/2+64,y,F(500,18),'#585858');
  if(i===1){txt(r[2],-w/2+220,y,F(600,19),'#1a1a1a');rr(-w/2+290,y-14,92,28,8);c.fillStyle='#f2f2f2';c.fill();txt('Paid · UPI',-w/2+336,y+1,F(500,14),'#646464','center');
   const zk=cl(st*1.5);if(zk>0){c.save();c.globalAlpha=zk;const pk=sp(zk);c.translate(-w/2+470,y);c.scale(pk,pk);rr(-82,-16,164,32,16);c.fillStyle='#FFF0E8';c.fill();c.strokeStyle='rgba(255,68,1,.35)';c.lineWidth=1.5;c.stroke();txt('₹0 commission',0,1,F(600,15),OR,'center');c.restore()}}
  else txt(r[2],-w/2+220,y,F(400,18),'#272727')});
 c.fillStyle='#efefef';c.fillRect(-w/2+24,h/2-58,w-48,1.5);
 // footer
 c.save();c.translate(-w/2+44,h/2-30);c.strokeStyle='#9e9e9e';c.lineWidth=2.4;c.beginPath();c.moveTo(-7,4);c.lineTo(0,-4);c.lineTo(7,4);c.stroke();c.restore();
 rr(-w/2+72,h/2-42,30,24,12);c.fillStyle=st>0?OR:INK;c.fill();
 if(st>0){c.save();c.translate(w/2-120,h/2-30);c.beginPath();c.arc(0,0,9,0,7);c.strokeStyle='#585858';c.lineWidth=2;c.stroke();c.beginPath();c.moveTo(0,0);c.lineTo(0,-5);c.moveTo(0,0);c.lineTo(4,2);c.stroke();
  txt('Accepted · 00:0'+(st>.55?1:0),18,1,F(500,17),'#272727');c.restore()}
 else{c.save();c.translate(w/2-140,h/2-30);c.rotate(t*7);c.beginPath();c.arc(0,0,8,0,4.6);c.strokeStyle='#9e9e9e';c.lineWidth=2.2;c.stroke();c.restore();txt('New order…',w/2-124,h/2-29,F(400,17),'#9e9e9e')}}
function s7(t){c.fillStyle='#fff';c.fillRect(0,0,W,H);
 const SP=380;const k=seg(t,19.85,23.2);const scroll=lerp(-SP*.6,FINAL*SP,1-Math.pow(1-k,2.6));const st=seg(t,23.25,24.2);
 const camX=Math.sin(t*1.1)*30*(1-k);const zoom=1+seg(t,23.2,24.6)*.12;
 c.save();c.translate(CX,CY);c.scale(zoom,zoom);c.translate(-CX,-CY);
 for(let i=ORD.length-1;i>=0;i--){const y=CY+i*SP-scroll;if(y<-300||y>H+300)continue;const d=(y-CY)/H;const off=(i%2?1:-1)*60*Math.min(1,Math.abs(d)*1.6);
  c.save();c.translate(CX+off+camX,y);const tilt=cl(d*1.6,-1,1);c.transform(1,tilt*.10,-tilt*.18,1,0,0);c.scale(1-Math.abs(tilt)*.08,1-Math.abs(tilt)*.14);c.rotate(tilt*-.05*(i%2?-1:1));
  c.globalAlpha=1-Math.max(0,Math.abs(d)-.6)*1.6;orderCard(ORD[i],t,i===FINAL?st:0);c.restore()}
 c.restore()}
// S8 console page + monitor
const PG=document.createElement('canvas');PG.width=1600;PG.height=1000;const pc=PG.getContext('2d');
function consolePage(t){ cSwap(pc,()=>{c.fillStyle='#fff';c.fillRect(0,0,1600,1000);c.fillStyle='#fff';c.fillRect(0,0,96,1000);c.fillStyle='#ececec';c.fillRect(96,0,1.5,1000);
  c.drawImage(LOGO,22,24,52,52);for(let i=0;i<6;i++){rr(30,130+i*72,36,36,10);c.fillStyle=i===1?OR:'#f2f2f2';c.fill()}
  txt('Orders',150,62,F(700,34,1),'#1a1a1a');rr(1300,38,250,48,24);c.fillStyle='#f1f1f1';c.fill();txt('Search customers',1330,62,F(400,18),'#939393');
  // customer header card
  rr(150,120,1400,200,22);c.fillStyle='#fff';c.fill();c.strokeStyle='#e8e8e8';c.lineWidth=2;c.stroke();
  c.beginPath();c.arc(230,200,44,0,7);c.fillStyle=OR;c.fill();txt('AS',230,201,F(600,28),'#fff','center');
  txt('Aarav Sharma',300,178,F(700,32,1),'#1a1a1a');txt('Customer since August · 6 orders · all direct',300,218,F(400,20),'#767676');
  [['Orders','6'],['Spent','₹2,840'],['Commission paid','₹0']].forEach((s,i)=>{const x=880+i*220;txt(s[0],x,170,F(500,17),'#868686');txt(s[1],x,206,F(700,30,1),i===2?OR:'#1a1a1a')});
  [['Favourite','Paneer Tikka Roll'],['Usually orders','Fridays, ~8 PM'],['Source','Your website']].forEach((r,i)=>{const y=290-0;});
  // order detail
  rr(150,350,860,600,22);c.fillStyle='#fff';c.fill();c.strokeStyle='#e8e8e8';c.stroke();txt('Order #4821',190,400,F(700,26,1),'#1a1a1a');
  rr(860,382,120,36,18);c.fillStyle='#FFF0E8';c.fill();txt('Accepted',920,401,F(600,16),OR,'center');
  [['2× Paneer Tikka Roll','₹360'],['1× Cold Coffee','₹120'],['Delivery','₹0'],['Commission','₹0']].forEach((r,i)=>{const y=470+i*64;txt(r[0],190,y,F(400,21),'#363636');txt(r[1],970,y,F(600,21),i===3?OR:'#1a1a1a','right');c.fillStyle='#f2f2f2';c.fillRect(190,y+30,780,1.5)});
  txt('Total',190,740,F(600,24),'#1a1a1a');txt('₹480',970,740,F(700,32,1),'#1a1a1a','right');
  rr(1040,350,510,600,22);c.fillStyle='#fff';c.fill();c.strokeStyle='#e8e8e8';c.stroke();txt('Activity',1080,400,F(700,24,1),'#1a1a1a');
  [['Order placed','8:14 PM'],['Accepted','8:14 PM'],['Out for delivery','8:31 PM'],['Delivered','8:42 PM']].forEach((r,i)=>{const y=470+i*80;c.beginPath();c.arc(1092,y,8,0,7);c.fillStyle=i<3?OR:'#d0d0d0';c.fill();if(i<3){c.fillStyle='#e6e6e6';c.fillRect(1091,y+10,2,60)}
   txt(r[0],1120,y,F(500,20),'#272727');txt(r[1],1510,y,F(400,18),'#868686','right')})})}
let cSwapStack=[];function cSwap(ctx,fn){const old=c;c=ctx;try{fn()}finally{c=old}}
function monitor(t,s,cx,cy,a){// draw studio + monitor with page; s = scale of screen width relative to 1600
 const sw=1600*s,sh=1000*s;const x=cx-sw/2,y=cy-sh/2;
 c.save();c.globalAlpha=a;
 // stand + cable
 c.fillStyle='#d7d7d7';c.beginPath();c.moveTo(cx-90*s,y+sh+10*s);c.lineTo(cx+90*s,y+sh+10*s);c.lineTo(cx+70*s,y+sh+330*s);c.lineTo(cx-70*s,y+sh+330*s);c.closePath();
 c.fillStyle='#1a1a1a';c.fill();
 c.beginPath();c.ellipse(cx,y+sh+340*s,330*s,28*s,0,0,7);c.fillStyle='#000';c.fill();
 c.strokeStyle=OR;c.lineWidth=14*s;c.lineCap='round';c.beginPath();c.moveTo(cx+40*s,y+sh+150*s);c.bezierCurveTo(cx+260*s,y+sh+150*s,cx+330*s,y+sh+260*s,cx+380*s,y+sh+360*s);c.stroke();
 // bezel
 c.shadowColor='rgba(0,0,0,.35)';c.shadowBlur=60*s;c.shadowOffsetY=30*s;rr(x-26*s,y-26*s,sw+52*s,sh+52*s,26*s);c.fillStyle='#0d0d0d';c.fill();c.shadowColor='transparent';
 c.drawImage(PG,x,y,sw,sh);c.restore()}
function studio(){c.fillStyle='#fff';c.fillRect(0,0,W,H);c.fillStyle='#f2f2f2';c.fillRect(0,H*.78,W,H*.22)}
function s8(t){consolePage(t);const k=seg(t,24.75,26.5);const s=lerp(1.32,.62,eio(k));const cy=lerp(CY+40,CY-120,eio(k));
 const push=seg(t,26.75,27.15);const s2=s*(1+ein(push)*2.4);
 studio();monitor(t,s2,CX,cy+push*120,1);
 // the final card blowing up into the page
 const ck=seg(t,24.55,24.8);if(ck<1){c.save();c.fillStyle=`rgba(255,255,255,${1-ck})`;c.fillRect(0,0,W,H);c.globalAlpha=1-eio(ck);c.filter=`blur(${ck*14}px)`;c.translate(CX,CY);const z=1.12*(1+ein(ck)*1.6);c.scale(z,z);orderCard(ORD[FINAL],t,1);c.restore()}
 const fl=seg(t,26.95,27.2);if(fl>0){c.fillStyle=`rgba(255,255,255,${eio(fl)})`;c.fillRect(0,0,W,H)}}
// S9 "when the order is Done" + pill + click
function s9(t){c.fillStyle='#fff';c.fillRect(0,0,W,H);const font=F(600,68,1);const ws=['when','the','order','is'];const L=wordsLayout0([...ws,'Done'],font);
 
 const out=seg(t,28.0,28.35);ws.forEach((w,i)=>{const k=eo(seg(t,27.2+i*.12,27.6+i*.12));word(w,L[i].x,CY,font,OR,k*(1-out),14,10)});
 const dk=eo(seg(t,27.65,28.05));const mv=eio(seg(t,28.05,28.55));const dW=tw('Done',font);const dx=lerp(L[4].x+dW/2,CX,mv);const sc=lerp(1,1.7,mv)*(t>28.9&&t<29.1?.94:1);
 const col=mix(OR,INK,eio(seg(t,27.9,28.4)));const shrink=seg(t,29.2,29.5);
 c.save();c.translate(dx,CY);c.scale(sc*(1-eio(shrink)),sc*(1-eio(shrink)));
 const pk=eo(seg(t,28.3,28.7));if(pk>0){c.save();c.globalAlpha=pk;rr(-dW/2-38,-58,dW+76,116,30);c.fillStyle='#fff';c.fill();c.lineWidth=7;c.strokeStyle=OR;c.setLineDash([(dW+76)*2.6*pk,9999]);c.stroke();c.restore()}
 word('Done',-dW/2,0,font,col,dk);c.restore();
 if(t>28.45&&t<29.4){const k=eo(seg(t,28.45,28.9));cursor(lerp(1700,CX+60,k),lerp(1000,CY+30,k),(t>28.9&&t<29.1?.84:1)*1.25,1-seg(t,29.2,29.4))}
 if(shrink>0){sparkles(CX,CY,lerp(10,90,eo(seg(t,29.3,29.75))),OR,t*2)}}
function wordsLayout0(ws,font){const sw=tw(' ',font);const wd=ws.map(w=>tw(w,font));const tot=wd.reduce((a,b)=>a+b,0)+sw*(ws.length-1);let x=CX-tot/2;return ws.map((w,i)=>{const r={w,x};x+=wd[i]+sw;return r})}
// S10 sparkle -> "Saving customer…" -> notes type in console panel
const NOTE='Aarav orders here most Fridays, around 8 PM. Favourite: Paneer Tikka Roll. 6th order this year, every one direct.';
function s10(t){c.fillStyle='#fff';c.fillRect(0,0,W,H);
 const pk=eo(seg(t,29.7,30.2)),mv=eio(seg(t,30.65,31.2));const z=lerp(1.35,1,mv);const oy=lerp(0,170,mv);
 c.save();c.translate(CX,CY);c.scale(z,z);c.translate(-CX,-CY+oy*0);
 // context rows above (activity) slide in during mv
 if(mv>0){c.save();c.globalAlpha=mv;const ry=CY-150;txt('Activity',420,ry,F(600,26),'#1a1a1a');icon('bag',650,ry,'#868686');txt('Order delivered',672,ry,F(500,24),'#272727');txt('Today, 8:42 PM',880,ry,F(400,20),'#939393');
  txt('₹',1100,ry+1,F(600,20),'#868686','center');txt('Paid ₹480 · UPI',1120,ry,F(500,24),'#272727');
  [['Favourite','Paneer Tikka Roll'],['Orders','6 · all direct']].forEach((r,i)=>{const y=ry-120+i*48;c.beginPath();c.arc(430,y,6,0,7);c.fillStyle='#cacaca';c.fill();txt(r[0],450,y,F(600,22),'#363636');rr(640,y-16,i?150:200,32,10);c.fillStyle='#f2f2f2';c.fill();txt(r[1],654,y+1,F(500,17),'#585858')});
  c.fillStyle='#ededed';c.fillRect(400,ry+46,1120,2);c.restore()}
 // pill -> panel
 const bw=lerp(620,1120,mv),bh=lerp(110,230,mv);const bx=lerp(CX-310,400,mv),by=lerp(CY-55,CY-20,mv);
 c.save();c.globalAlpha=pk;rr(bx,by,bw,bh,lerp(55,24,mv));c.fillStyle='#fff';c.fill();c.lineWidth=2.5;c.strokeStyle='rgba(255,68,1,.55)';c.stroke();c.restore();
 sparkles(bx+lerp(70,44,mv),by+lerp(55,40,mv),lerp(56,34,mv),OR,Math.sin(t*3)*.2);
 if(mv<1){c.save();c.globalAlpha=pk*(1-mv*2);const dots='.'.repeat(1+Math.floor(t*4)%3);const gx=bx+130;c.font=F(600,40,1);c.fillStyle=OR;c.textBaseline='middle';c.textAlign='left';c.fillText('Saving customer'+dots,gx,by+56);c.restore()}
 else{const n=Math.floor(cl((t-31.2)/.013,0,NOTE.length));const s=NOTE.slice(0,n);const NF=F(400,28);const words=s.split(' ');let line='',y=by+46,x0=bx+90;
  for(const w of words){if(tw(line+w+' ',NF)>bw-140){txt(line,x0,y,NF,INK);line='';y+=42}line+=w+' '}txt(line,x0,y,NF,INK);
  const nk=seg(t,32.75,33.0);if(nk>0){c.save();c.globalAlpha=nk;txt('Saved to your customers.',x0,by+bh-34,F(700,26),OR);c.restore()}}
 c.restore();const fo=seg(t,33.0,33.35);if(fo>0){c.save();c.globalAlpha=eio(fo);marble(t);c.restore()}}
// S11 closing lines on marble
function s11(t){marble(t);const font=F(600,76,1);
 const A=['Stop','paying','for','your','own','customers.'],B=['Start','owning','them.'];const LA=wordsLayout0(A,font),LB=wordsLayout0(B,font);
 const oa=seg(t,34.85,35.2);A.forEach((w,i)=>{const k=eo(seg(t,33.3+i*.09,33.75+i*.09));const st=seg(t,33.9+i*.09,34.5+i*.09);word(w,LA[i].x,CY,font,mix(OR,INK,eio(st)),k*(1-eo(seg(t,34.85+i*.04,35.2+i*.04))),16,oa>0?-12:14)});
 const eb=seg(t,36.15,36.45);B.forEach((w,i)=>{const k=eo(seg(t,35.2+i*.12,35.65+i*.12));const st=seg(t,35.8+i*.1,36.3);word(w,LB[i].x,CY,font,mix(OR,INK,eio(st)),k*(1-eb))})}
// S12 end card
function s12(t){c.fillStyle='#fff';c.fillRect(0,0,W,H);
 const lk=seg(t,36.45,37.0);const ls=lerp(150,118,sp(seg(t,36.6,37.3),7,5));const reveal=seg(t,37.2,37.8);
 const wmF=F(700,86,1),wm='GoOrderly';const wmW=tw(wm,wmF);const gw=ls+24+wmW*eio(reveal);const gx=CX-gw/2;
 c.save();c.globalAlpha=eo(lk);if(lk<1)c.filter=`blur(${(1-lk)*18}px)`;c.drawImage(LOGO,gx,CY-ls/2-30+(1-eo(lk))*40,ls,ls);c.restore();
 if(reveal>0){c.save();c.beginPath();c.rect(gx+ls+24,0,wmW*eio(reveal)+4,H);c.clip();c.font=wmF;c.letterSpacing='-2px';const gg=c.createLinearGradient(gx+ls,0,gx+ls+wmW,0);const e=eio(reveal);gg.addColorStop(0,INK);gg.addColorStop(cl(e-.05),INK);gg.addColorStop(cl(e),OR);gg.addColorStop(1,OR);
  c.fillStyle=gg;c.textBaseline='middle';c.textAlign='left';c.fillText(wm,gx+ls+24,CY-30);c.restore()}
 const dk=seg(t,37.8,38.3);if(dk>0){word('goorderly.in',CX-tw('goorderly.in',F(500,34))/2,CY+80,F(500,34),OR,eo(dk),10,10)}
 const fo=seg(t,38.75,39.0);if(fo>0){c.fillStyle=`rgba(0,0,0,${fo})`;c.fillRect(0,0,W,H)}}
// ---------- timeline ----------
const SC=[[0,3.25,s1],[3.25,5.75,s2],[5.75,6.5,t=>iris(t,5.75,6.5,s2,s3)],[6.5,10.35,s3],[10.35,13.55,brandWipe],[13.55,16.25,s5],[16.25,19.9,s6],[19.9,24.55,s7],[24.55,27.2,s8],[27.2,29.7,s9],[29.7,33.3,s10],[33.3,36.3,s11],[36.3,39.01,s12]];
// cross-blend between some boundaries
window.DUR=39.0;
window.renderAt=function(t){reset();for(const [a,b,f] of SC){if(t>=a&&t<b){f(t);break}}
 // s1->s2 overlap: card emerges while text pill sits
 
 // s12 fade-in from marble
 if(t>=36.3&&t<36.6){c.save();c.globalAlpha=1-seg(t,36.3,36.6);marble(t);c.restore()}
 reset()};
