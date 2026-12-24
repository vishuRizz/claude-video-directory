# GoOrderly NY Reel 3 soundtrack: synth score + premium SFX kit. Times = film.js.
import numpy as np, wave
from scipy.signal import butter, sosfilt, fftconvolve
sr=44100; DUR=27.6; N=int(DUR*sr)+sr
rng=np.random.default_rng(33)
L=np.zeros(N); R=np.zeros(N); RL=np.zeros(N); RR=np.zeros(N)
src=open('../lib/score_flagship.py').read()
exec(src[src.index('def place'):src.index('# ---------- score')])
exec(open('../lib/sfx.py').read())
KO=[0,3.7,6.45,6.9,8.05,9.1,9.2,10.5,11.0,11.45,12.75,12.8,13.75,14.75,15.35,15.95,17.05,17.75,18.3,18.55,19.0,19.25,20.55,20.6,22.4,23.5]
KN=[0,3.95,6.9,7.5,9.45,10.35,10.45,11.6,12.0,12.4,14.1,14.15,15.1,16.0,16.6,17.45,19.1,19.9,21.2,21.4,22.3,22.55,23.15,23.2,26.3,27.6]
M=lambda t: float(np.interp(t,KO,KN))
_p=place; _p2=place2
def place(s,t,*a,**k): return _p(s,M(t),*a,**k)
def place2(s,t,*a,**k): return _p2(s,M(t),*a,**k)
HZ=lambda m:440*2**((m-69)/12); B=0.6
CH={'C':[48,55,60,64],'Am':[45,52,57,60],'F':[41,48,53,57],'G':[43,50,55,59],'Dm':[50,53,57,62]}
def drone(t0,d,m1,m2,g):
    n=int(d*sr); x=np.arange(n)/sr; s=(np.sin(2*np.pi*HZ(m1)*x)+.4*np.sin(2*np.pi*HZ(m2)*x*1.003))*np.minimum(1,x/.5)*np.minimum(1,(d-x)/.1); place(lp(s,320)*g,t0,1)
# ---- S1-S3: warm minor, slow ----
for i,(t,ch) in enumerate([(0,'Am'),(2.4,'F'),(4.8,'C'),(7.2,'G'),(9.6,'Am'),(12.0,'F')]):
    if t<12.75: place(padchord([HZ(m) for m in CH[ch]],min(2.6,12.75-t)),t,.42,send=.4)
for i,(t,m) in enumerate([(.3,69),(1.5,72),(2.7,76),(4.0,74),(5.2,72),(6.4,71),(7.6,69),(8.8,67),(10.0,69),(11.2,72)]): place2(pop(HZ(m),pan=(-.2 if i%2 else .2)),t,.10,send=.5)
drone(6.4,6.35,33,40,.22)
place2(whoosh2(.5,300,4000,.6,-.3,.3,body=False),.1,.18)
MSG='Same as last Friday, please.'
for i,ch_ in enumerate(MSG):
    if ch_!=' ': place2(tick2(1,3300+rng.integers(-500,500)),.75+i*.055,.10)
place2(whoosh2(.6,500,5000,.6,0,0,body=False),3.6,.18)
for i in range(10): place2(pop(HZ(84+[0,3,5,7,10,12,7,5,3,0][i]),pan=float(rng.uniform(-.6,.6))),3.75+i*.09+.05,.07,send=.3)
place2(whoosh2(.9,6000,300,.4,.3,-.3,body=False),6.4,.3,send=.3)     # focus pull
place2(pop(HZ(64)),6.62,.14,send=.4); place2(click2(1600),7.0,.25,send=.2)
place2(swish(.28),6.88,.1)
for k in range(10): place2(tick2(1,2200),6.95+k*.11,.035)             # spinner
place2(impact2(.5,1.4),8.04,.28,send=.35); place2(pop(HZ(60)),8.06,.16,send=.4)   # "Not yours."
place2(whoosh2(.45,600,5000,.6,-.3,.3,body=False),8.75,.2)
place2(swish(.3),9.18,.12)
for i in range(7): place2(tick2(1,3000),9.6+i*.08+.1,.09)
place2(click2(1500),10.5,.3,send=.2); place2(pop(HZ(62)),10.52,.14,send=.4)
place2(swish(.26,hi=False),10.98,.1); place2(swish(.26,hi=False),11.43,.1)
place2(riser2(1.1),11.65,.32,send=.2)
# ---- S4 hard cut to black ----
place2(impact2(1.0,2.6),12.75,.62,send=.45)
place2(whoosh2(.7,300,8000,.6,-.5,.5,body=False),13.05,.28,send=.3)
place(shimmer([HZ(72),HZ(76),HZ(79),HZ(84)],1.6),13.2,.3,send=.55); place2(pop(HZ(79)),13.76,.12,send=.5)
# ---- S5-S6 major groove ----
g0=16.0
for b in range(int((23.15-g0)/B)):
    t=g0+b*B; ch=['C','G','Am','F'][(b//2)%4]
    if b%2==0: _p(padchord([HZ(m) for m in CH[ch]],2*B+.3),t,.45,send=.35)
    _p(kick(.8),t,.3); _p(hat(False),t+B/2,.1,pan=.2)
    if b%2==1: _p(clap(.5),t,.13,send=.2)
    _p(bass(HZ(CH[ch][0]),B*.9),t,.3)
    for k in range(2): _p(pluck(HZ(CH[ch][(b*2+k)%4]+24),.35),t+k*B/2,.08,pan=(.25 if k else -.25),send=.3)
place2(whoosh2(1.0,200,6000,.55,-.5,.5),14.6,.36,send=.25); place(shimmer([HZ(84),HZ(88),HZ(91)],2.0),14.8,.25,send=.6)
place2(pop(HZ(91)),15.36,.12,send=.4)
for t,hi in [(15.35,0),(15.95,1),(17.05,0),(17.75,0)]:
    place2(click2(2200 if hi else 1800,glass=bool(hi)),t,.22 if hi else .16,send=.15)
    if hi: place2(pop(HZ(88)),t+.01,.18,send=.5); place(shimmer([HZ(84),HZ(88),HZ(91),HZ(96)],1.4),t+.02,.22,send=.55)
for t in (15.9,17.0,18.3,19.25): place2(swish(.22,pan0=.2,pan1=-.2),t-.04,.07)
place2(swish(.3),18.55,.12)
place2(click2(1700),19.0,.4,send=.2); place2(pop(HZ(84)),19.02,.18,send=.5); place2(pop(HZ(91)),19.2,.15,send=.55)
place(shimmer([HZ(84),HZ(88),HZ(91),HZ(96)],1.8),19.05,.3,send=.6)
place2(whoosh2(.5,600,8000,.5,-.4,.4,body=False),20.1,.25)
place2(impact2(.7,2.6),20.55,.38,send=.4); place(padchord([HZ(m) for m in (48,55,60,64,67,72)],4.3),20.55,.62,send=.45)
place2(whoosh2(.6,400,7000,.6,-.4,.4,body=False),20.85,.2)
for tt in (24.25,24.45,25.35,25.7): _p2(tick2(1,2800),tt,.07)
_p2(pop(HZ(84)),25.75,.14,send=.55); place2(pop(HZ(84)),22.42,.14,send=.55); place(shimmer([HZ(84),HZ(88),HZ(91),HZ(96)],1.8),22.45,.3,send=.6)
# ---------- mix ----------
irl,irr=room_ir(2.2,.014,.6)
L+=fftconvolve(RL,irl)[:N]*.11; R+=fftconvolve(RR,irr)[:N]*.11
st=np.stack([L,R],1)[:int(DUR*sr)]; st=np.stack([hp(st[:,0],28),hp(st[:,1],28)],1)
fade=int(.6*sr); st[-fade:]*=np.linspace(1,0,fade)[:,None]**1.5
st*=0.13/np.sqrt((st**2).mean()); st=np.tanh(st); pk=np.abs(st).max(); st*=min(1,.95/pk)
print('peak',round(float(pk),3),'rms dB',round(20*np.log10(np.sqrt((st**2).mean())),1))
w=wave.open('soundtrack.wav','wb');w.setnchannels(2);w.setsampwidth(2);w.setframerate(sr);w.writeframes((np.clip(st,-1,1)*32767).astype('<i2').tobytes());w.close()
