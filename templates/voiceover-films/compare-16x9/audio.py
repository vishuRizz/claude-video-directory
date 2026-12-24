# GoOrderly vs uEngage website film: score + SFX, timed to the VO (film.js times).
import numpy as np, wave
from scipy.signal import fftconvolve
sr=44100; DUR=32.5; N=int(DUR*sr)+sr
rng=np.random.default_rng(41)
L=np.zeros(N); R=np.zeros(N); RL=np.zeros(N); RR=np.zeros(N)
src=open('../lib/score_flagship.py').read()
exec(src[src.index('def place'):src.index('# ---------- score')])
exec(open('../lib/sfx.py').read())
HZ=lambda m:440*2**((m-69)/12); B=0.6
CH={'C':[48,55,60,64],'Am':[45,52,57,60],'F':[41,48,53,57],'G':[43,50,55,59],'Em':[40,47,52,55]}
def drone(t0,d,m1,m2,g):
    n=int(d*sr); x=np.arange(n)/sr; s=(np.sin(2*np.pi*HZ(m1)*x)+.4*np.sin(2*np.pi*HZ(m2)*x*1.003))*np.minimum(1,x/.5)*np.minimum(1,(d-x)/.15); place(lp(s,320)*g,t0,1)
# ---- Act 1 (0-14.3): minor, tension builds ----
for t,ch in [(0,'Am'),(2.5,'F'),(5.0,'Am'),(7.5,'Em'),(10.0,'F'),(12.2,'Em')]:
    place(padchord([HZ(m) for m in CH[ch]],min(2.7,14.3-t)),t,.4,send=.4)
for i in range(5): place2(whoosh2(.7,300,3000,.6,-.4+.2*i,.4-.2*i,body=False),.02+i*.12,.06)
place2(swish(.3),2.6,.1)
drone(3.7,10.6,33,40,.2)
place2(whoosh2(.5,500,6000,.6,-.3,.3,body=False),4.7,.24)
place2(click2(1500),5.3,.16,send=.2)
for k in range(12): place2(tick2(1,2400+k*80),5.5+k*.16,.05)
for T0,T1 in ((8.55,9.35),(10.45,11.05),(12.5,13.15)):
    for k in range(int((T1-T0)/.07)): place2(tick2(1,3000+k*40),T0+k*.07,.04)
place2(swish(.26,hi=False),6.95,.1)
place2(whoosh2(.4,600,5000,.6,0,0,body=False),7.95,.16)
for T in (8.3,10.22,12.28):
    place2(impact2(.45,1.0),T,.3,send=.3); place2(pop(HZ(52)),T+.01,.14,send=.3); place2(whoosh2(.35,4000,300,.5,0,0,body=False),T-.18,.12)
place2(riser2(1.4),12.8,.35,send=.2)
# ---- hard cut ----
place2(impact2(1.1,2.8),14.3,.66,send=.45)
place2(whoosh2(.7,300,8000,.6,-.5,.5,body=False),14.7,.26,send=.3)
place(shimmer([HZ(72),HZ(76),HZ(79),HZ(84)],1.6),14.85,.3,send=.55); place2(pop(HZ(79)),15.3,.12,send=.5)
# ---- Act 2 (16.3-28.5): major groove ----
g0=16.3
for b in range(int((28.5-g0)/B)):
    t=g0+b*B; ch=['C','G','Am','F'][(b//2)%4]
    if b%2==0: place(padchord([HZ(m) for m in CH[ch]],2*B+.3),t,.42,send=.35)
    place(kick(.8),t,.3); place(hat(False),t+B/2,.09,pan=.2)
    if b%2==1: place(clap(.5),t,.12,send=.2)
    place(bass(HZ(CH[ch][0]),B*.9),t,.28)
    for k in range(2): place(pluck(HZ(CH[ch][(b*2+k)%4]+24),.35),t+k*B/2,.07,pan=(.25 if k else -.25),send=.3)
place2(whoosh2(.9,200,6000,.55,-.5,.5),16.15,.3,send=.25)
place2(swish(.5,pan0=-.5,pan1=.5),16.35,.12)            # fee line flips flat
place2(impact2(.4,1.2),16.4,.22,send=.35); place2(pop(HZ(84)),16.88,.14,send=.4); place2(pop(HZ(88)),17.7,.16,send=.45); place(shimmer([HZ(84),HZ(88),HZ(91)],1.4),17.72,.22,send=.55)
place2(whoosh2(.6,300,7000,.6,-.4,.4),19.35,.28,send=.25)
for T,pn in [(19.75,0),(20.42,-.4),(20.98,.4)]: place2(whoosh2(.5,250,4000,.5,pn,pn),T,.18); place2(click2(1800,glass=True),T+.55,.16,send=.2)
place(shimmer([HZ(84),HZ(88),HZ(91),HZ(96)],1.5),21.95,.24,send=.6)
place2(whoosh2(.7,400,6000,.6,.5,-.5,body=False),22.35,.26,send=.25)
place2(pop(HZ(91)),23.45,.18,send=.5); place2(click2(2200,glass=True),23.42,.2)
place2(whoosh2(.5,600,8000,.5,-.4,.4,body=False),24.2,.22)
for i,T in enumerate((24.75,25.05)): place2(swish(.4,hi=False),T+.1,.1)
for k in range(14): place2(tick2(1,2600+k*60),25.85+k*.1,.06)
place2(impact2(.6,1.8),27.3,.32,send=.4); place2(pop(HZ(84)),27.32,.16,send=.5); place(shimmer([HZ(84),HZ(88),HZ(91),HZ(96)],1.6),27.35,.26,send=.6)
# ---- end ----
place2(whoosh2(.5,500,7000,.5,-.4,.4,body=False),28.4,.2)
place(padchord([HZ(m) for m in (48,55,60,64,67,72)],4.0),28.5,.6,send=.45)
place(shimmer([HZ(84),HZ(88),HZ(91),HZ(96)],2.4),29.25,.26,send=.6); place2(impact2(.6,2.6),29.9,.34,send=.4); place(shimmer([HZ(84),HZ(88),HZ(91),HZ(96)],2.2),29.95,.3,send=.6)
place2(pop(HZ(84)),30.9,.12,send=.55)
# ---------- master ----------
irl,irr=room_ir(2.2,.014,.6)
L+=fftconvolve(RL,irl)[:N]*.11; R+=fftconvolve(RR,irr)[:N]*.11
st=np.stack([L,R],1)[:int(DUR*sr)]; st=np.stack([hp(st[:,0],28),hp(st[:,1],28)],1)
fade=int(1.2*sr); st[-fade:]*=np.linspace(1,0,fade)[:,None]**1.5
st*=0.13/np.sqrt((st**2).mean()); st=np.tanh(st); pk=np.abs(st).max(); st*=min(1,.95/pk)
print('peak',round(float(pk),3))
w=wave.open('soundtrack.wav','wb');w.setnchannels(2);w.setsampwidth(2);w.setframerate(sr);w.writeframes((np.clip(st,-1,1)*32767).astype('<i2').tobytes());w.close()
