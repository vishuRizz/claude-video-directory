# GoOrderly NY Reel 2 soundtrack: synth score + premium layered SFX (lib/sfx.py). Times = film.js.
import numpy as np, wave
from scipy.signal import butter, sosfilt, fftconvolve
sr=44100; DUR=24.6; N=int(DUR*sr)+sr
rng=np.random.default_rng(22)
L=np.zeros(N); R=np.zeros(N); RL=np.zeros(N); RR=np.zeros(N)
src=open('../lib/score_flagship.py').read()
exec(src[src.index('def place'):src.index('# ---------- score')])
exec(open('../lib/sfx.py').read())
KO=[0,0.45,2.95,3.25,4.35,5.05,5.9,6.45,6.85,6.95,8.15,8.75,9.25,9.7,10.45,11.6,12.45,13.05,14.35,14.55,15.0,15.25,15.45,16.0,16.55,16.85,16.95,17.75,18.15,18.45,19.75,21.0];KN=[0,1.25,3.35,3.55,4.6,6.0,6.75,7.0,7.25,7.3,8.7,9.55,10.6,11.5,12.75,13.95,14.3,16.1,17.25,17.8,18.35,18.6,18.75,19.95,20.45,20.85,20.95,21.75,21.95,22.0,23.1,24.6]
M=lambda t:float(np.interp(t,KO,KN))
_p=place;_p2=place2
def place(s,t,*a,**k): _p(s,M(t),*a,**k)
def place2(s,t,*a,**k): _p2(s,M(t),*a,**k)
HZ=lambda m:440*2**((m-69)/12); B=0.6
CH={'C':[48,55,60,64],'Am':[45,52,57,60],'F':[41,48,53,57],'G':[43,50,55,59],'Fm':[41,48,53,56],'Db':[49,56,61,65]}
def drone(t0,d,m1,m2,g):
    n=int(d*sr); x=np.arange(n)/sr; s=(np.sin(2*np.pi*HZ(m1)*x)+.4*np.sin(2*np.pi*HZ(m2)*x*1.003))*np.minimum(1,x/.5)*np.minimum(1,(d-x)/.1); place(lp(s,320)*g,t0,1)
# ---- S1 black: ₹1,000 ----
drone(0,7.3,36,43,.26); place(padchord([HZ(m) for m in CH['Fm']],7.2),0.1,.32,send=.3)
for i in range(6): place2(click2(1300+i*120,glass=i==5),.45+i*.075+.12,.16+.02*i,send=.15)
place2(swish(.32,pan0=-.5,pan1=.5),1.5,.16); place2(pop(HZ(84)),1.6,.10,send=.4)
place2(riser2(.9),2.15,.22); place2(whoosh2(.6,300,9000,.6,0,0),2.8,.5,send=.2)        # push through
# ---- S2 phone ----
place2(whoosh2(1.0,180,3500,.55,.6,-.2),3.15,.42,send=.2)
for i,tt_ in enumerate([3.6,4.42,5.12]): _p2(tick2(1,3200),tt_,.16); _p2(swish(.2,pan0=.3,pan1=-.3),tt_-.05,.07)
place2(pop(HZ(79)),4.05,.12,send=.3)
place2(click2(1700),5.05,.42,send=.15); place2(pop(HZ(76)),5.08,.14,send=.3)       # place order
place2(swish(.3,hi=False,pan0=0,pan1=0),5.3,.14)
place2(pop(HZ(84)),5.6,.18,send=.45); place2(pop(HZ(91)),5.82,.16,send=.5)          # check
place(shimmer([HZ(84),HZ(88),HZ(91)],1.4),5.85,.3,send=.5)
place2(whoosh2(.55,400,7000,.55,-.3,.3,body=False),6.35,.35,send=.2)              # phone flies up
place2(impact2(.9),6.82,.5,send=.35)
# ---- S3 breakdown: clock pulse ----
drone(6.85,6.7,41,48,.18); place(padchord([HZ(m) for m in CH['Db']],6.6),6.9,.26,send=.35)
for b in range(30):
    t=7.3+b*B/2
    if t>13.8: break
    _p2(tick2(1,3600 if b%2 else 2500),t,.06+.04*(b>4))
place2(swish(.3,pan0=-.3,pan1=.3),6.9,.12); place2(swish(.32,hi=False),7.4,.14)
for j,t in enumerate([8.15,8.75,9.25,9.7]):
    place2(click2(1400-j*80),t-.05,.30,send=.15)
    place2(whoosh2(.42,4000,500,.3,.2,-.4,body=False),t+.18,.22,send=.15)
    place2(pop(HZ([64,62,60,59][j])),t+.5,.15,send=.3)
    for q in range(6): place2(tick2(1,4200),t+.2+q*.07,.07)
place2(pop(HZ(72)),10.47,.16,send=.45); place(shimmer([HZ(72),HZ(76),HZ(79)],1.2),10.5,.2,send=.5)
place2(whoosh2(.5,300,5000,.6,.3,-.3),11.15,.32,send=.15)
# ---- S4 multiply ----
drone(11.6,4.65,34,41,.28)
place2(whoosh2(1.2,6000,200,.25,0,0),11.55,.3,send=.25)                            # pull back
for i in range(30): place2(tick2(1,3000+rng.integers(-500,500)),11.78+i*.035+rng.uniform(0,.03),.07)
place2(swish(.3),12.45,.14)
place2(riser2(1.5),13.0,.34,send=.25)
t=13.05;d=.03
while t<14.35: place2(tick2(1,3800),t,.09); t+=d; d*=1.045
place2(impact2(.9,2.4),14.55,.55,send=.4); place2(swish(.25,pan0=-.6,pan1=.6),14.6,.2)
place2(whoosh2(.5,300,6000,.6,-.3,.3),14.85,.32)
# ---- S5 tablet: relief, major ----
g0=18.6; place=_p
for b in range(int((22.0-g0)/B)):
    t=g0+b*B; ch=['C','Am','F','G'][(b//2)%4]
    if b%2==0: place(padchord([HZ(m) for m in CH[ch]],2*B+.3),t,.45,send=.35)
    place(kick(.8),t,.3); place(hat(False),t+B/2,.1,pan=.2)
    if b%2==1: place(clap(.5),t,.13,send=.2)
    place(bass(HZ(CH[ch][0]),B*.9),t,.3)
    for k in range(2): place(pluck(HZ(CH[ch][(b*2+k)%4]+24),.35),t+k*B/2,.08,pan=(.25 if k else -.25),send=.3)
def place(s,t,*a,**k): _p(s,M(t),*a,**k)
place2(impact2(.6,1.8),15.25,.3,send=.3)
place2(whoosh2(.95,200,4000,.6,-.6,.2),15.1,.4,send=.2)
for i in range(3): place2(tick2(1,3000),15.7+i*.1,.13)
place2(click2(2600),16.55,.4,send=.15); place2(pop(HZ(91)),16.56,.2,send=.45)         # ₹0
t=16.95
while t<17.75: place2(tick2(1,4400),t,.07); t+=.04
place2(pop(HZ(84)),17.75,.18,send=.5); place(shimmer([HZ(84),HZ(88),HZ(91),HZ(96)],1.5),17.76,.3,send=.55)
place2(whoosh2(.5,600,8000,.5,-.4,.4,body=False),18.05,.3,send=.15)
# ---- S6 end ----
place2(impact2(.8,2.6),18.43,.42,send=.4); place(padchord([HZ(m) for m in (48,55,60,64,67,72)],2.6),18.45,.65,send=.45)
place(shimmer([HZ(84),HZ(88),HZ(91),HZ(96)],2.4),18.5,.4,send=.6)
place2(pop(HZ(84)),18.96,.16,send=.55); place2(pop(HZ(91)),19.76,.13,send=.55)
# ---------- mix ----------
irl,irr=room_ir(2.2,.014,.6)
L+=fftconvolve(RL,irl)[:N]*.11; R+=fftconvolve(RR,irr)[:N]*.11
st=np.stack([L,R],1)[:int(DUR*sr)]; st=np.stack([hp(st[:,0],28),hp(st[:,1],28)],1)
fade=int(.6*sr); st[-fade:]*=np.linspace(1,0,fade)[:,None]**1.5
st*=0.13/np.sqrt((st**2).mean()); st=np.tanh(st); pk=np.abs(st).max(); st*=min(1,.95/pk)
print('peak',round(float(pk),3),'rms dB',round(20*np.log10(np.sqrt((st**2).mean())),1))
w=wave.open('soundtrack.wav','wb');w.setnchannels(2);w.setsampwidth(2);w.setframerate(sr);w.writeframes((np.clip(st,-1,1)*32767).astype('<i2').tobytes());w.close()
