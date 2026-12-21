// MotionWithScale intro — every frame is a pure function of t. 1920x1080.
const cv=document.getElementById('cv'),ctx=cv.getContext('2d');
const W=1920,H=1080;
const B=window.BRAND,NAVY=B.colors.dark,LIGHT=B.colors.light,INK=B.colors.ink,OR=B.colors.accent,GREY=B.colors.grey;
const mixc=(h,t,f)=>{const p=x=>[1,3,5].map(i=>parseInt(x.slice(i,i+2),16)),a=p(h),b=p(t);return '#'+a.map((v,i)=>Math.round(v+(b[i]-v)*f).toString(16).padStart(2,'0')).join('')};
const IR={rim:mixc(OR,'#000000',.28),dk:mixc(OR,'#000000',.55),mid:mixc(OR,'#000000',.35),a:mixc(OR,'#a0a0a0',.4),b:mixc(OR,'#9a9a9a',.3),c:mixc(OR,'#b0b0b0',.4)};
const WM1=B.wordmark[0],WM2=B.wordmark[1],WMFULL=WM1+WM2;
const LOGOIMG=B.logo&&B.logo.type==='image'?(()=>{const i=new Image();i.src=B.logo.image;return i})():null;
const c01=x=>Math.min(1,Math.max(0,x)),lerp=(a,b,k)=>a+(b-a)*k;
const eIO=x=>{x=c01(x);return x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2};
const eO=x=>1-Math.pow(1-c01(x),3), eO5=x=>1-Math.pow(1-c01(x),5), eI=x=>{x=c01(x);return x*x*x};
const bk=(x,s=1.5)=>{x=c01(x);const c=s+1;return 1+c*Math.pow(x-1,3)+s*Math.pow(x-1,2)};
const sg=(t,a,b,e=x=>x)=>e(c01((t-a)/(b-a)));
const kf=(t,k,e=eIO)=>{if(t<=k[0][0])return k[0][1];if(t>=k[k.length-1][0])return k[k.length-1][1];for(let i=0;i<k.length-1;i++)if(t<=k[i+1][0])return lerp(k[i][1],k[i+1][1],e((t-k[i][0])/(k[i+1][0]-k[i][0])))};

// ---------- text helper ----------
let GA=1;
function font(w,s){return `${w} ${s}px Inter`}
function mw(str,w,s,ls=0){ctx.font=font(w,s);ctx.letterSpacing=ls+'px';const m=ctx.measureText(str).width;ctx.letterSpacing='0px';return m}
// draws text; align 'l' | 'c' | 'r'; returns width
function T(str,x,y,o={}){
  const {s=100,w=400,col=INK,a=1,blur=0,ls=0,al='l',rot=0,sc=1,ox=0,oy=0}=o;
  ctx.save();ctx.font=font(w,s);ctx.letterSpacing=ls+'px';ctx.textBaseline='alphabetic';
  const wd=ctx.measureText(str).width;
  let px=al==='l'?x:al==='c'?x-wd/2:x-wd;
  ctx.globalAlpha=a*GA;ctx.fillStyle=col;if(blur>0.2)ctx.filter=`blur(${blur}px)`;
  ctx.translate(x+ox,y+oy);ctx.rotate(rot);ctx.scale(sc,sc);ctx.translate(-x,-y);
  ctx.fillText(str,px,y);ctx.restore();return wd;
}
// ---------- logo (user's .M mark) ----------
// polygon in the logo's native 2000px-space (x 499..1698, y 281..1650); dot square 233..433 x 1450..1650
const MPOLY=[[499,585],[827,502],[1093,1082],[1105,1079],[1372,363],[1698,281],[1698,1346],[1440,1411],[1440,765],[1432,767],[1180,1470],[1016,1511],[766,934],[757,936],[757,1585],[499,1650]].map(p=>[p[0]*1.04,p[1]*1.04]);
const LX0=233*1.04,LX1=1698*1.04,LY0=281*1.04,LY1=1650*1.04, LW=LX1-LX0, LH=LY1-LY0;
// draws logo with its centre at (cx,cy), height h
function logo(cx,cy,h,o={}){
  const {col=INK,dot=OR,a=1,rot=0,blur=0,showDot=true,diff=false}=o;const k=h/LH;
  if(LOGOIMG){ctx.save();ctx.globalAlpha=a*GA;if(blur>.2)ctx.filter=`blur(${blur}px)`;ctx.translate(cx,cy);ctx.rotate(rot);const r=LOGOIMG.naturalWidth/LOGOIMG.naturalHeight,w=h*r;ctx.drawImage(LOGOIMG,-w/2,-h/2,w,h);ctx.restore();return}
  ctx.save();ctx.globalAlpha=a;if(blur>.2)ctx.filter=`blur(${blur}px)`;
  ctx.translate(cx,cy);ctx.rotate(rot);ctx.scale(k,k);ctx.translate(-(LX0+LX1)/2,-(LY0+LY1)/2);
  ctx.fillStyle=col;ctx.beginPath();MPOLY.forEach((p,i)=>i?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]));ctx.closePath();ctx.fill();
  if(showDot){ctx.fillStyle=dot;ctx.fillRect(233*1.04,1450*1.04,200*1.04,200*1.04);}
  ctx.restore();
}
// ---------- dot-matrix hand ----------
let HAND=null;
function initHand(){
  const c=document.createElement('canvas');c.width=c.height=140;const x=c.getContext('2d');
  x.font='120px "Apple Color Emoji"';x.textBaseline='middle';x.textAlign='center';x.fillText('\u270B',70,76);
  const d=x.getImageData(0,0,140,140).data;HAND=[];const g=4;
  for(let j=0;j<140;j+=g)for(let i=0;i<140;i+=g){let s=0,n=0;for(let b=0;b<g;b++)for(let a=0;a<g;a++){s+=d[((j+b)*140+i+a)*4+3];n++}if(s/n>120)HAND.push([i,j,s/n/255]);}
}
function hand(cx,cy,sz,t0,t){
  if(!HAND)initHand();const k=sg(t,t0,t0+.25,eO);if(k<=0)return;
  const wob=Math.sin((t-t0)*16)*.22*Math.exp(-(t-t0)*1.2);
  ctx.save();ctx.translate(cx,cy);ctx.rotate(wob);const sc=sz/140;ctx.scale(sc,sc);ctx.translate(-70,-90);
  ctx.fillStyle='#6b6b6b';
  HAND.forEach(([i,j,al],n)=>{const r=(n*37%100)/100;if(r>k*1.1)return;ctx.beginPath();ctx.arc(i+2,j+2,1.55,0,7);ctx.fill()});
  ctx.restore();
}
// ---------- guides (design-tool look) ----------
function dashLine(x0,y0,x1,y1,col,a){ctx.save();ctx.strokeStyle=col;ctx.globalAlpha=a;ctx.lineWidth=1.5;ctx.setLineDash([7,6]);ctx.beginPath();ctx.moveTo(x0,y0);ctx.lineTo(x1,y1);ctx.stroke();ctx.restore()}
function guides(l,r,top,bot,col,a,labW,labH,lc){
  dashLine(l,0,l,H,col,a);dashLine(r,0,r,H,col,a);dashLine(0,top,W,top,col,a);dashLine(0,bot,W,bot,col,a);
  T(labW,(l+r)/2,top-22,{s:14,w:500,col:lc,al:'c',a});T(labH,l-26,(top+bot)/2+5,{s:14,w:500,col:lc,al:'r',a});
}
// ---------- cat eye ----------
function eyePath(cx,cy,hw,up,dn){ctx.beginPath();ctx.moveTo(cx-hw,cy);ctx.bezierCurveTo(cx-hw*.55,cy-up*1.33,cx+hw*.55,cy-up*1.33,cx+hw,cy);ctx.bezierCurveTo(cx+hw*.55,cy+dn*1.33,cx-hw*.55,cy+dn*1.33,cx-hw,cy);ctx.closePath()}
function iris(x,y,R,m,o={}){ // m: 0 round black pupil, 1 slit cat eye
  const {a=1,blur=0,ringOnly=false}=o;ctx.save();ctx.globalAlpha=a;if(blur>.2)ctx.filter=`blur(${blur}px)`;
  // outer disc
  ctx.fillStyle=m<.5?IR.a:IR.b;ctx.beginPath();ctx.arc(x,y,R,0,7);ctx.fill();
  // rim
  ctx.lineWidth=Math.max(2,R*.03);ctx.strokeStyle=`rgba(120,50,15,${.2+.8*m})`;ctx.stroke();
  if(m>0){ // texture
    ctx.save();ctx.globalAlpha=a*m;const g=ctx.createRadialGradient(x,y,R*.2,x,y,R);g.addColorStop(0,IR.dk);g.addColorStop(.55,IR.mid);g.addColorStop(.62,IR.a);g.addColorStop(1,IR.c);
    ctx.fillStyle=g;ctx.beginPath();ctx.arc(x,y,R*.97,0,7);ctx.fill();
    ctx.fillStyle='rgba(95,52,32,.55)';ctx.beginPath();ctx.arc(x,y,R*.62,0,7);ctx.fill();
    ctx.strokeStyle='rgba(110,55,25,.45)';ctx.lineWidth=Math.max(1,R*.008);
    for(let i=0;i<72;i++){const an=i/72*6.2832;ctx.beginPath();ctx.moveTo(x+Math.cos(an)*R*.64,y+Math.sin(an)*R*.64);ctx.lineTo(x+Math.cos(an)*R*.96,y+Math.sin(an)*R*.96);ctx.stroke()}
    ctx.restore();
  }
  // pupil
  const prx=lerp(R*.74,R*.17,eIO(m)),pry=lerp(R*.74,R*.78,eIO(m));
  ctx.fillStyle=NAVY;ctx.beginPath();
  if(m<.6){ctx.ellipse(x,y+R*.04*(1-m),prx,pry,0,0,7)}
  else{ctx.moveTo(x,y-pry);ctx.bezierCurveTo(x+prx*1.7,y-pry*.45,x+prx*1.7,y+pry*.45,x,y+pry);ctx.bezierCurveTo(x-prx*1.7,y+pry*.45,x-prx*1.7,y-pry*.45,x,y-pry)}
  ctx.fill();
  // highlight
  const hx=lerp(.14,.54,m),hy=lerp(-.6,-.36,m),hr=lerp(.27,.23,m);
  ctx.fillStyle='#fff';ctx.beginPath();ctx.ellipse(x+hx*R,y+hy*R,hr*R*1.1,hr*R*.82,0,0,7);ctx.fill();
  ctx.restore();
}

// ---------- scene pieces ----------
const WORDS=[[B.words[0],5.62,6.04,'dot'],[B.words[1],6.04,6.56,'clap'],[B.words[2],6.56,6.86,'clap'],[B.words[3],6.86,7.28,'clapo'],[B.words[4],7.28,9,'clap']];
function clap(x,y,s,col,fill,a=1){ // little clapperboard icon, top-left at (x,y)
  ctx.save();ctx.globalAlpha=a*GA;ctx.translate(x,y);ctx.scale(s/40,s/40);ctx.lineWidth=3.2;ctx.strokeStyle=col;ctx.lineJoin='round';
  ctx.fillStyle=fill;ctx.beginPath();ctx.moveTo(2,12);ctx.lineTo(36,5);ctx.lineTo(38,14);ctx.lineTo(4,21);ctx.closePath();ctx.fill();ctx.stroke();
  ctx.fillStyle=LIGHT;ctx.beginPath();ctx.rect(4,21,32,16);ctx.fill();ctx.stroke();
  ctx.beginPath();ctx.moveTo(11,9.5);ctx.lineTo(15,19);ctx.moveTo(21,7.5);ctx.lineTo(25,17);ctx.stroke();ctx.restore();
}
function squiggle(x,y,w,amp,k,col){ctx.save();ctx.strokeStyle=col;ctx.lineWidth=3;ctx.lineJoin='round';ctx.beginPath();const n=Math.floor(w*k);for(let i=0;i<=n;i++){const px=x+i*(w*k/n)*(1/k);const py=y+Math.sin(px*.55)*amp;i?ctx.lineTo(px,py):ctx.moveTo(px,py)}ctx.stroke();ctx.restore()}

function titleStage(t){ // 5.55 .. 7.75 : Creative <Word>
  const fs=100, cx0=636, base=590;
  const k=sg(t,5.5,5.72,eO5);                    // big -> small
  const wC=mw(B.leadWord,400,fs,-2);
  // big Creative (centre) shrinking to left-aligned
  const sc=lerp(1.68,1,k);
  const cxC=lerp(960-0,cx0+wC/2,k);
  const exit=sg(t,7.55,7.82,eI);                 // whole title shrinks away to the name
  ctx.save();
  if(exit>0){ctx.translate(960,540);ctx.scale(lerp(1,.62,eO(exit)),lerp(1,.62,eO(exit)));ctx.translate(-960,-540)}
  GA=1-sg(t,7.66,7.84);
  T(B.leadWord,cxC,base+ (1-k)*(0),{s:fs,w:400,ls:-2,al:'c',sc,col:INK,blur:(1-k)>.02&&k>0?(1-k)*3:0});
  // words
  const gap=46;
  WORDS.forEach(([wd,a,b,ic],i)=>{
    const inn=sg(t,a,a+.16,eO5), out=i<WORDS.length-1?sg(t,b-.02,b+.1,eI):0;
    if(t<a||inn<=0||out>=1)return;
    const ww=mw(wd,700,fs,-2),x=cx0+wC+gap;
    const al=inn*(1-out), by=base+lerp(34,0,inn)-out*30, bl=(1-inn)*10+out*8;
    T(wd,x,by,{s:fs,w:700,ls:-2,al:'l',a:al,blur:bl});
    // icon at top-right of the word
    const ix=x+ww-12, iy=base-fs*.74-34;
    const ia=al*sg(t,a+.12,a+.3);
    if(ic==='dot'){const r=lerp(6,21,eO(sg(t,a+.1,a+.3)));ctx.save();ctx.globalAlpha=al*GA;ctx.fillStyle=OR;ctx.beginPath();ctx.arc(ix+14,iy+34+(1-sg(t,a+.1,a+.4,bk))*-40,r,0,7);ctx.fill();ctx.restore()}
    else{const pop=bk(sg(t,a+.1,a+.35),2.2);if(ia>0)clap(ix-10,iy-6-(1-pop)*22,76*pop,INK,ic==='clapo'?OR:INK,ia)}
  });
  // squiggle under Creative
  const sw=sg(t,5.66,5.98,eO);if(sw>0){const wave=sg(t,5.8,6.1,eO);ctx.save();ctx.globalAlpha=GA;ctx.strokeStyle=INK;ctx.lineWidth=3;ctx.lineCap='round';ctx.beginPath();const L=wC*sw,n=Math.max(2,Math.floor(L/3));for(let i=0;i<=n;i++){const px=cx0+i*L/n;const py=base+22+Math.sin(px*.36-t*14)*6.4*wave;i?ctx.lineTo(px,py):ctx.moveTo(px,py)}ctx.stroke();ctx.restore()}
  ctx.restore();GA=1;
}

// ============ main ============
function renderAt(t){
  ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,W,H);ctx.letterSpacing='0px';ctx.filter='none';ctx.globalAlpha=1;
  const fadeOut=sg(t,10.82,11.0);
  if(t<3.99){light(t);}
  if(t>=3.8&&t<5.56)darkEye(t);
  if(t>=5.5&&t<9.6)lightText(t);
  if(t>=9.6)endCard(t);
  if(t<.5)intro(t);
  if(fadeOut>0){ctx.fillStyle='#000';ctx.globalAlpha=fadeOut;ctx.fillRect(0,0,W,H);ctx.globalAlpha=1}
}

// ---------- 0..0.5 dark open ----------
function intro(t){
  ctx.fillStyle=NAVY;ctx.fillRect(0,0,W,H);
  const g=sg(t,0,.22,eO);
  // faint grid lines sliding in
  dashLine(lerp(1200,840,g),0,lerp(1200,840,g),H,'#fff',.22*g);dashLine(lerp(600,960,g),0,lerp(600,960,g),H,'#fff',.22*g);
  dashLine(0,lerp(300,501,g),W,lerp(300,501,g),'#fff',.22*g);dashLine(0,lerp(800,651,g),W,lerp(800,651,g),'#fff',.22*g);
  T('Title',780,lerp(430,490,g),{s:12,w:500,col:'#fff',a:.35*g});T('114px',900,470,{s:14,w:500,col:'#fff',al:'c',a:.6*sg(t,.2,.3)});T('153px',818,583,{s:14,w:500,col:'#fff',al:'r',a:.6*sg(t,.2,.3)});
  const a=sg(t,.17,.3,eO);
  if(a>0){const s=lerp(150,210,eO(sg(t,.17,.5)));
    T(B.greeting[0],902-2,651-4,{s:s*1.0,w:700,col:OR,a:a*.9,al:'c',ls:-4});
    T('H',902+3,651-4,{s:s,w:700,col:'#fff',a,al:'c',ls:-4});}
}
// ---------- light scene 0.5..3.86 ----------
function light(t){
  let sy=0;const pu=sg(t,3.8,3.97,eIO);sy=-H*pu;
  ctx.save();ctx.translate(0,sy);
  ctx.fillStyle=LIGHT;ctx.fillRect(0,-10,W,H+20);
  if(t>=.5&&t<1.12)hello(t);
  if(t>=1.1&&t<1.7)imBig(t);
  if(t>=1.6&&t<4)nameAndYour(t);
  ctx.restore();
}
function hello(t){
  const fs=285,ls=-14,base=645,str=B.greeting;
  const n=t<.6?1:t<.7?2:t<.8?3:t<1?4:5;const part=str.slice(0,n);
  const full=mw(str,700,fs,ls),cx=956;
  const wd=mw(part,700,fs,ls),left=cx-full/2;
  const flash=sg(t,.5,.55);
  // box guides follow text
  const l=left-6,r=left+wd+6;
  guides(l,r,base-222,base+6,'#777',.55*flash,Math.round(wd*.998)+'px','223px','#777');
  // letters with orange ghost
  const lets=str.split('');let x=left;
  lets.forEach((c,i)=>{const adv=mw(c,700,fs,ls);if(i<n){const born=[.5,.6,.7,.8,1.0][i];const gk=1-sg(t,born,born+.22,eO);
      if(gk>.02)T(c,x-7*gk-2,base,{s:fs,w:700,ls,col:OR,a:.9*gk});
      T(c,x,base,{s:fs,w:700,ls,col:INK});}
    x+=mw(str.slice(0,i+1),700,fs,ls)-mw(str.slice(0,i),700,fs,ls)});
  hand(left+full+70,base-250,170,.6,t);
}
function withLogoClip(cx,cy,h,rot,fn){const k=h/LH;ctx.save();ctx.translate(cx,cy);ctx.rotate(rot);ctx.scale(k,k);ctx.translate(-(LX0+LX1)/2,-(LY0+LY1)/2);
  ctx.beginPath();MPOLY.forEach((p,i)=>i?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]));ctx.closePath();
  ctx.setTransform(1,0,0,1,0,0);ctx.restore();}
const GI={up:[555,178,694,902],bow:[733,587,596,493]};
function guyDraw(which,al,blur,sc,rot,ax,piv){const im=document.getElementById(which==='up'?'gUp':'gBow'),[x,y,w,h]=GI[which];
  ctx.save();ctx.globalAlpha=al*GA;if(blur>.2)ctx.filter=`blur(${blur}px)`;
  const bx=x+w/2,by=1080;ctx.translate(ax,by);ctx.scale(sc,sc);ctx.translate(-bx,-by);
  if(piv){ctx.translate(piv[0],piv[1]);ctx.rotate(rot);ctx.translate(-piv[0],-piv[1])}
  ctx.drawImage(im,x,y,w,h);ctx.restore()}
function imBig(t){
  const k=sg(t,1.1,1.3,eO5),rise=lerp(70,0,k);
  const p=sg(t,1.56,1.8,eIO);
  if(p<1){
    const pk=Math.sin(Math.PI*Math.min(1,p*1.05));
    ctx.save();ctx.translate(0,rise);
    guyDraw('up',k*(1-sg(p,.5,.7)),pk*20,lerp(1,.6,p),lerp(0,.7,p),lerp(924,1010,p),[820,930]);
    ctx.restore();
  }
  // text: We're -> We -> bar only
  const bx=770,by=615;
  const fa=k*(1-sg(t,1.58,1.66)), tail=k*(1-sg(t,1.5,1.55));
  if(fa>0.01){
    const wWe=mw(B.lead[0],700,150,-5);
    T(B.lead[0],bx,by+rise,{s:150,w:700,ls:-5,col:'#fff',a:fa*(t<1.56?1:1-sg(t,1.56,1.62))});
    if(tail>.01)T(B.lead[1],bx+wWe-4,by+rise,{s:150,w:700,ls:-5,col:'#fff',a:tail});
  }
  const bar=sg(t,1.3,1.4)*(1-sg(t,1.62,1.7));
  if(bar>0.01){const bw=lerp(14,6,sg(t,1.4,1.56));ctx.fillStyle=OR;ctx.globalAlpha=bar;ctx.fillRect(bx-bw-8,by+rise-118,bw,138);ctx.globalAlpha=1}
}
function nameAndYour(t){
  const pn=sg(t,1.56,1.8,eIO);
  if(pn>.3){const al=sg(pn,.3,.62);guyDraw('bow',al,(1-pn)*16,lerp(1.25,1,pn),lerp(-.25,0,pn),lerp(960,1031,pn),null)}
  // name typing
  const name1=WM1,name2=WM2;const full=name1+name2;
  const fs=64;
  const n=Math.min(full.length,Math.max(0,Math.floor((t-1.76)/.034)+1));
  const w1=mw(name1,400,fs,-1),w2=mw(name2,700,fs,-1),tot=w1+w2,l=960-tot/2;
  const kill=sg(t,2.42,2.62,eI);
  if(t>=1.76&&kill<1){
    const part1=name1.slice(0,Math.min(n,name1.length)),part2=n>name1.length?name2.slice(0,n-name1.length):'';
    const lift=sg(t,2.3,2.42,eO);
    T(part1,l,545,{s:fs,w:400,ls:-1,a:1-kill,blur:kill*8});
    if(part2)T(part2,l+w1,545-lift*30,{s:fs,w:700,ls:-1,a:1-kill,blur:kill*8});
    // caret
    const caret=(n<full.length||t<2.3);if(caret&&kill<1){const cw=n<=name1.length?mw(part1,400,fs,-1):w1+mw(part2,700,fs,-1);ctx.fillStyle=OR;ctx.fillRect(l+cw+4,500,5,58)}
  }
  // "Your"
  yourWord(t);
}
function yourWord(t){
  if(t<2.55)return;
  const fs=104,base=585;
  const wY=mw('Y',400,fs,-2),wo=mw('o',400,fs,-2),wu=mw('ur',400,fs,-2);
  const spread=kf(t,[[2.62,260],[2.85,260],[3.0,0]],eO);
  const raise=kf(t,[[2.62,0],[2.8,38],[3.15,38],[3.24,0]],eIO);
  const total=wY+wo+wu,l=960-total/2+0;
  const oPop=bk(sg(t,2.55,2.72),2.4),yA=sg(t,2.78,2.9),uA=sg(t,2.82,2.94);
  // pupil morph (3.3-3.8)
  const irisK=sg(t,3.05,3.3,eO), pup=sg(t,3.25,3.42,eO), lift=sg(t,3.55,3.84,eIO), fadeLet=sg(t,3.5,3.66);
  const ox=l+wY+wo/2, oy=base-37-raise;
  if(lift<1){
    T('Y',l-spread*.9,base,{s:fs,w:400,ls:-2,a:yA*(1-fadeLet),blur:fadeLet*6,ox:-fadeLet*40});
    T('ur',l+wY+wo+spread,base,{s:fs,w:400,ls:-2,a:uA*(1-fadeLet),blur:fadeLet*6,ox:fadeLet*40});
  }
  const growK=lift;
  const cx=ox,cy=lerp(oy,330,eO(lift)),R=lerp(37,200,eO(lift));
  if(oPop>0&&t<3.99){
    const gl=sg(t,3.5,3.66);// glyph o fades into ring
    ctx.save();
    if(irisK<=0||growK<1){
      // black ring glyph (o) until iris takes over
      ctx.globalAlpha=(1-irisK*.0)*(oPop>1?1:oPop);
      T('o',cx,cy+R*1.18,{s:fs*1.12*Math.min(1,oPop)*(1-irisK*.0),w:500,ls:-2,al:'c',a:1-irisK});
    }
    ctx.restore();
    if(irisK>0){
      ctx.save();ctx.globalAlpha=irisK;ctx.fillStyle=OR;ctx.beginPath();ctx.ellipse(cx,cy+R*.12*(1-lift),R*.9,R*.95*(1+lift*.3),0,0,7);ctx.fill();ctx.restore();
      ctx.save();ctx.globalAlpha=pup;ctx.fillStyle=NAVY;ctx.beginPath();ctx.ellipse(cx,cy-R*.08*(1-lift)-lift*R*.1,R*.6,R*.7*(1+lift*.4),0,0,7);ctx.fill();ctx.restore();
    }
  }
}
// ---------- dark eye scene ----------
function darkEye(t){
  const pu=sg(t,3.8,3.97,eIO);
  ctx.save();ctx.translate(0,H*(1-pu));
  ctx.fillStyle=NAVY;ctx.fillRect(0,-10,W,H+20);
  const cy=486,hw=728;
  const burst=sg(t,5.42,5.56,eI);
  const open=sg(t,4.1,4.5,eIO);
  const dn=lerp(8,465,open),up=lerp(430,465,sg(t,3.9,4.5,eIO));
  const sc=lerp(1,1.55,burst);
  ctx.save();ctx.translate(960,cy);ctx.scale(sc,sc*lerp(1,1.2,burst));ctx.translate(-960,-cy);
  eyePath(960,cy,hw,up,dn);ctx.fillStyle=LIGHT;ctx.fill();
  ctx.save();eyePath(960,cy,hw,up,dn);ctx.clip();
  // iris
  const m=sg(t,4.2,4.55,eIO);
  const R=lerp(200,292,sg(t,4.1,4.5,eIO));
  const ix=kf(t,[[3.9,960],[4.45,960],[4.8,1210],[5.0,1190]],eIO);
  const iy=kf(t,[[3.88,237],[4.15,262],[4.5,486]],eIO);
  const lag=kf(t-.07,[[3.9,960],[4.45,960],[4.8,1210],[5.0,1190]],eIO);
  const trail=sg(t,4.4,4.62)*(1-sg(t,4.62,4.9));
  if(trail>.01)iris(lag-30*trail,iy-18*trail,R*1.0,m,{a:.55*trail,blur:14});
  iris(ix,iy,R,m,{a:1-burst});
  // white "Creative" appears over iris
  ctx.restore();
  ctx.restore();
  ctx.restore();
  // text (white) above everything but clipped to iris-ish: visible on orange only because white on white
  ctx.save();ctx.translate(0,H*(1-pu));
  const ta=sg(t,4.62,4.72)*(t<5.5?1:0);
  if(ta>0){ctx.save();ctx.translate(960,cy);ctx.scale(sc,sc);ctx.translate(-960,-cy);
    const slide=lerp(80,0,eO5(sg(t,4.62,5.05)));
    T(B.leadWord,960-slide,590,{s:168,w:400,ls:-3.4,al:'c',col:burst>.5?INK:'#fff',a:ta});ctx.restore()}
  ctx.restore();
}
// ---------- Creative <Word> (light) + name card ----------
function lightText(t){
  ctx.fillStyle=LIGHT;
  const k=sg(t,5.5,5.53);
  ctx.save();
  if(t>=5.5){ctx.fillStyle=LIGHT;ctx.globalAlpha=k;ctx.fillRect(0,0,W,H);ctx.globalAlpha=1}
  ctx.restore();
  titleStage(t);
  // name card
  const a=sg(t,7.72,7.9,eO);
  if(a>0){
    const fs=60,w1=mw(WM1,400,fs,-1),w2=mw(WM2,700,fs,-1),l=960-(w1+w2)/2,sc=lerp(1.25,1,eO(sg(t,7.72,8.0)));
    ctx.save();ctx.translate(960,540);ctx.scale(sc,sc);ctx.translate(-960,-540);
    T(WM1,l,552,{s:fs,w:400,ls:-1,a,blur:(1-a)*8});T(WM2,l+w1,552,{s:fs,w:700,ls:-1,a,blur:(1-a)*8});
    const b=sg(t,8.5,8.8,eO);if(b>0)T(B.credit,960,622,{s:30,w:500,ls:.4,al:'c',col:GREY,a:b,oy:(1-b)*12});
    ctx.restore();
  }
}
// ---------- end card (echoes the opening: navy, guides, typed wordmark) ----------
function endCard(t){
  ctx.fillStyle=NAVY;ctx.fillRect(0,0,W,H);
  const mh=150,mwid=mh*LW/LH,fs=78,gap=40;
  const full=WMFULL,w1=mw(WM1,400,fs,-1.5),w2=mw(WM2,700,fs,-1.5),tw=w1+w2,tot=mwid+gap+tw;
  const L=960-tot/2,cy=500,top=cy-mh/2,bot=cy+mh/2;
  const g=sg(t,9.6,9.9,eO);
  // guides draw in
  const gl=L-30,gr=L+tot+30;
  dashLine(lerp(gl-300,gl,g),0,lerp(gl-300,gl,g),H,'#fff',.2*g);dashLine(lerp(gr+300,gr,g),0,lerp(gr+300,gr,g),H,'#fff',.2*g);
  dashLine(0,lerp(top-160,top-26,g),W,lerp(top-160,top-26,g),'#fff',.2*g);dashLine(0,lerp(bot+160,bot+26,g),W,lerp(bot+160,bot+26,g),'#fff',.2*g);
  T(Math.round(tot)+'px',960,top-48,{s:14,w:500,col:'#fff',al:'c',a:.55*g});T(Math.round(mh+52)+'px',gl-22,cy+5,{s:14,w:500,col:'#fff',al:'r',a:.55*g});
  // mark pops
  const k=bk(sg(t,9.66,9.98),1.4);
  logo(L+mwid/2,cy,mh*Math.max(.01,k),{col:'#fff',dot:OR,a:sg(t,9.66,9.8)});
  // wordmark types with orange ghost
  const n=Math.max(0,Math.min(full.length,Math.floor((t-9.95)/.04)+1));
  const x0=L+mwid+gap,base=cy+fs*.36;
  if(t>=9.95){
    const p1=full.slice(0,Math.min(n,12)),p2=n>12?full.slice(12,n):'';
    const lastBorn=9.95+(n-1)*.04,gk=1-sg(t,lastBorn,lastBorn+.14,eO);
    T(p1,x0,base,{s:fs,w:400,col:'#fff',ls:-1.5});if(p2)T(p2,x0+w1,base,{s:fs,w:700,col:'#fff',ls:-1.5});
    if(n<full.length||t<10.7){const cw=n<=WM1.length?mw(p1,400,fs,-1.5):w1+mw(p2,700,fs,-1.5);if(((t*5)|0)%2===0||n<full.length){ctx.fillStyle=OR;ctx.fillRect(x0+cw+5,base-fs*.74,6,fs*.9)}}
  }
  const c=sg(t,10.3,10.6,eO);
  if(c>0){T(B.tagline,960,cy+mh/2+120,{s:34,w:500,ls:.2,al:'c',col:'#d0d0d0',a:c,oy:(1-c)*12,blur:(1-c)*6});
    T(B.creditLine,960,cy+mh/2+176,{s:24,w:500,ls:.8,al:'c',col:'#7a7a7a',a:c*sg(t,10.4,10.65),oy:(1-c)*10});}
}
