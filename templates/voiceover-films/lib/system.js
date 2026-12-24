// GoOrderly · New Year 2027 campaign · shared motion system (see MOTION_SYSTEM.md).
// Loaded before each reel's film.js. Provides canvas, palette, easing, type, chrome, safe zones, motion blur.
// Instagram Reels safe area for 1080x1920: keep words/UI inside x 80..990, y 220..1480 (caption + buttons cover the rest).
const SAFE={l:84,r:996,top:220,bottom:1480,chromeY:236};
const cv=document.getElementById('cv');let c=cv.getContext('2d');const W=window.FW||1080,H=window.FH||1920,CX=W/2,CY=H/2;
const OR='#FF4401',INK='#0b0b0b',GR='#8c8c8c',HAIR='#ebebeb';
// ---------- helpers ----------
const cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),lerp=(a,b,k)=>a+(b-a)*k,seg=(t,a,b)=>cl((t-a)/(b-a));
const eo=k=>1-Math.pow(1-k,3),eio=k=>k<.5?4*k*k*k:1-Math.pow(-2*k+2,3)/2,ein=k=>k*k*k,eox=k=>k>=1?1:1-Math.pow(2,-10*k);
const sp=(k,f=9,d=6)=>k<=0?0:1-Math.exp(-d*k)*Math.cos(f*k);
function rr(x,y,w,h,r){r=Math.min(r,w/2,h/2);c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath()}
const F=(w,s,d)=>`${w} ${s}px Geist,Inter,sans-serif`;
function txt(s,x,y,font,col,al='left',bl='middle',ls=0){c.font=font;c.letterSpacing=ls+'px';c.fillStyle=col;c.textAlign=al;c.textBaseline=bl;c.fillText(s,x,y);c.letterSpacing='0px'}
function tw(s,font,ls=0){c.font=font;c.letterSpacing=ls+'px';const w=c.measureText(s).width;c.letterSpacing='0px';return w}
function reset(){c.setTransform(1,0,0,1,0,0);c.globalAlpha=1;c.filter='none';c.globalCompositeOperation='source-over';c.shadowColor='transparent';c.shadowBlur=0;c.letterSpacing='0px'}
function rnd(i){const x=Math.sin(i*127.1+311.7)*43758.5453;return x-Math.floor(x)}
function cSwap(ctx,fn){const old=c;c=ctx;try{fn()}finally{c=old}}
function bg(col){c.fillStyle=col;c.fillRect(0,0,W,H)}
// masked word-by-word rise. parts=[[word,col],...] centred on CX
function rise(parts,y,size,t,t0,st=.09,dur=.75,w=600,ls=-0.035){const font=F(w,size,1),L=size*ls,sp_=tw(' ',font,L);
 const ws=parts.map(p=>tw(p[0],font,L));const tot=ws.reduce((a,b)=>a+b,0)+sp_*(parts.length-1);let x=CX-tot/2;
 parts.forEach((p,i)=>{const k=seg(t,t0+i*st,t0+i*st+dur);if(k>0){const e=eox(k);c.save();c.beginPath();c.rect(x-size*.1,y-size*.78,ws[i]+size*.25,size*1.5);c.clip();
  c.globalAlpha*=cl(k*2.2);if(k<.6)c.filter=`blur(${((1-k/.6)*6).toFixed(1)}px)`;txt(p[0],x,y+(1-e)*size*1.05,font,p[1],'left','middle',L);c.restore()}x+=ws[i]+sp_})}
function blurOut(k,fn,dy=-60){if(k>=1)return;c.save();c.globalAlpha*=1-eo(k);if(k>0)c.filter=`blur(${(eo(k)*14).toFixed(1)}px)`;c.translate(0,eo(k)*dy);fn();c.restore()}
// pseudo-3D card (rotateY) via vertical strips
const PJ=document.createElement('canvas');PJ.width=W;PJ.height=H;const pj=PJ.getContext('2d');
function persp(img,cx,cy,sc,ry,rx,alpha=1){const w=img.width,h=img.height;
 if(Math.abs(ry)<.003&&Math.abs(rx)<.003){c.save();c.globalAlpha=alpha;c.drawImage(img,cx-w*sc/2,cy-h*sc/2,w*sc,h*sc);c.restore();return}
 pj.setTransform(1,0,0,1,0,0);pj.clearRect(0,0,W,H);pj.imageSmoothingQuality='high';const N=160,f=1700;
 for(let i=0;i<N;i++){const u0=i/N,u1=(i+1)/N;const x0=(u0-.5)*w*sc,x1=(u1-.5)*w*sc;const z0=x0*Math.sin(ry),z1=x1*Math.sin(ry);
  const s0=f/(f+z0),s1=f/(f+z1);const X0=Math.round(cx+x0*Math.cos(ry)*s0),X1=Math.round(cx+x1*Math.cos(ry)*s1);if(X1<=X0)continue;
  const hh=h*sc*(s0+s1)/2*Math.cos(rx);const sh=(u0-.5)*Math.sin(rx)*h*sc*.12;pj.drawImage(img,u0*w,0,(u1-u0)*w,h,X0,cy-hh/2+sh,X1-X0,hh)}
 c.save();c.globalAlpha=alpha;c.drawImage(PJ,0,0);c.restore()}
// campaign chrome: small wordmark + series counter
function chrome(col,a=1){if(a<=0)return;c.save();c.globalAlpha=a;txt('GoOrderly',SAFE.l,SAFE.chromeY,F(600,30,1),col,'left','middle',-.9);
 txt(String(window.EP||1).padStart(2,'0')+' / 10',SAFE.r,SAFE.chromeY,F(500,26),col==INK?GR:'rgba(255,255,255,.55)','right','middle',1.5);c.restore()}

// ---------- motion blur: true temporal supersampling (180° shutter) ----------
function installMotionBlur(n=8,shutter=.5,fps=30){const base=window.renderAt;const N=W*H*4;const acc=new Float32Array(N);
 window.renderAt=function(t){const m=window.MB??n;if(m<=1){base(t);return}acc.fill(0);const span=shutter/fps;
  for(let i=0;i<m;i++){base(t-span/2+span*(i+.5)/m);c.setTransform(1,0,0,1,0,0);const d=c.getImageData(0,0,W,H).data;for(let k=0;k<N;k++)acc[k]+=d[k]}
  const out=c.createImageData(W,H),o=out.data,inv=1/m;for(let k=0;k<N;k++)o[k]=acc[k]*inv+.5;c.putImageData(out,0,0)}}
const fq=t=>Math.round(t*30)/30; // snap to frame: counters must not motion-blur
