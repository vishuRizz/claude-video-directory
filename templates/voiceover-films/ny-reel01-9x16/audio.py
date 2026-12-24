# GoOrderly NY Reel 1 soundtrack v3: original synth score + premium layered SFX (lib/sfx.py), all times = real video time.
import numpy as np, wave
from scipy.signal import butter, sosfilt, fftconvolve
sr=44100; DUR=20.4; N=int(DUR*sr)+sr
rng=np.random.default_rng(11)
L=np.zeros(N); R=np.zeros(N); RL=np.zeros(N); RR=np.zeros(N)
src=open('../lib/score_flagship.py').read()
exec(src[src.index('def place'):src.index('# ---------- score')])
exec(open('../lib/sfx.py').read())
KO=[0,5.6,5.7,6.7,7.5,8.3,8.85,9.25,10.0,10.95,11.42,11.95,13.5,14.72,15.0,15.65,16.1,16.45,17.5];KNW=[0,5.6,5.95,6.9,7.75,8.95,9.45,9.9,10.55,11.3,11.87,12.85,13.82,17.3,17.45,17.75,18.2,18.75,20.4]
M=lambda t:float(np.interp(t,KO,KNW))
HZ=lambda m:440*2**((m-69)/12)
B=0.6
CH={'C':[48,55,60,64],'Am':[45,52,57,60],'F':[41,48,53,57],'G':[43,50,55,59]}
# ---- S1 (0-3.05) white: warm pad, a mallet note on each word ----
place(padchord([HZ(m) for m in (48,55,60,64,67)],3.4),0.0,.55,send=.4)
for i,(t,m) in enumerate([(0.55,72),(1.13,76),(1.77,79),(2.33,84)]): place2(pop(HZ(m),pan=(-.25 if i%2 else .25)),t-.01,.17,send=.35)
place2(whoosh2(.62,250,5500,.72,-.7,.7),2.55,.42,send=.15)          # black panel rises
# ---- S2 (3.05-9.45) black: tension ----
n=int(6.4*sr); x=np.arange(n)/sr
dr=(np.sin(2*np.pi*HZ(36)*x)+.4*np.sin(2*np.pi*HZ(43)*x*1.003))*np.minimum(1,x/.6)*np.minimum(1,(6.4-x)/.08)
place(lp(dr,320)*.28,3.05,1)
place(padchord([HZ(m) for m in (41,48,53,56)],6.3),3.1,.32,send=.3)
for b in range(40):
    t=3.1+b*B/2
    if t>8.95: break
    place2(tick2(1,3600 if b%2 else 2600),t,.07+.10*max(0,(t-5.9)/3.0))
    if t>5.9 and b%2==0: place(kick(.6),t,.2+.14*(t-5.9)/3.0)
NT=[5.65,5.95,6.25,6.72,6.97,7.2,7.48,7.66,7.82,7.96,8.08]
for i,t in enumerate(NT):
    tm=M(t); place2(pop(HZ([88,91,86,89,88,93,84,91,86,93,89][i]),pan=float(rng.uniform(-.5,.5))),tm,.20,send=.2)
    place2(click2(2200,glass=False),tm+.005,.12)
place2(riser2(1.6),7.35,.30,send=.2)
place2(whoosh2(.5,7000,300,.35,.5,-.5,body=False),8.9,.32,send=.2)  # stack collapses
place2(impact2(.9),9.42,.55,send=.35)                               # white opens
# ---- S3 (9.45-11.3) 2026 -> 2027 ----
place2(swish(.3),9.92,.22)                                           # digit roll
place2(click2(1500),10.3,.32,send=.2); place(shimmer([HZ(76),HZ(79),HZ(84),HZ(88)],2.2),10.32,.45,send=.5)
place(padchord([HZ(m) for m in CH['C']+[67]],2.0),9.5,.5,send=.4)
place2(swish(.26,hi=False,pan0=-.3,pan1=.3),10.6,.12)                # "changes that."
# ---- S4 (11.3-17.3) tablet: light groove ----
g0=11.3
for b in range(int((17.3-g0)/B)):
    t=g0+b*B; ch=['C','Am','F','G'][(b//2)%4]
    if b%2==0: place(padchord([HZ(m) for m in CH[ch]],2*B+.3),t,.45,send=.35)
    place(kick(.8),t,.36); place(hat(False),t+B/2,.12,pan=.2)
    if b%2==1: place(clap(.5),t,.15,send=.2)
    place(bass(HZ(CH[ch][0]),B*.9),t,.32)
    for k in range(2): place(pluck(HZ(CH[ch][(b*2+k)%4]+24),.35),t+k*B/2,.09,pan=(.25 if k else -.25),send=.3)
place2(whoosh2(.9,200,4000,.62,.6,-.2),11.05,.45,send=.2)          # tablet glides in
place2(click2(2600),M(12.35),.30,send=.15); place2(pop(HZ(91)),M(12.36),.12,send=.4)   # Live
for i in range(3): place2(tick2(1,3000),M(12.45+i*.14),.14)                             # rows
for i,pt in enumerate([14.0,14.8,15.3,16.0]): place2(click2(1900+i*180),pt,.28,send=.15); place2(pop(HZ([79,83,86,91][i]),pan=-.3+.2*i),pt+.005,.14,send=.35)
place2(click2(1500),16.9,.34,send=.2); place2(pop(HZ(96)),16.91,.16,send=.45)         # one system
place2(whoosh2(.5,600,8000,.5,-.4,.4,body=False),17.12,.3,send=.15)
# ---- S5 (17.45-20.4) end card ----
place2(impact2(.8,2.6),17.43,.42,send=.4); place(padchord([HZ(m) for m in (48,55,60,64,67,72)],2.9),17.45,.65,send=.45)
place(shimmer([HZ(84),HZ(88),HZ(91),HZ(96)],2.4),17.5,.4,send=.6)
place2(pop(HZ(84)),17.76,.16,send=.55); place2(pop(HZ(91)),18.76,.13,send=.55)
# ---------- mix ----------
irl,irr=room_ir(2.2,.014,.6)
L+=fftconvolve(RL,irl)[:N]*.11; R+=fftconvolve(RR,irr)[:N]*.11
st=np.stack([L,R],1)[:int(DUR*sr)]
st=np.stack([hp(st[:,0],28),hp(st[:,1],28)],1)
fade=int(.6*sr); st[-fade:]*=np.linspace(1,0,fade)[:,None]**1.5
st*=0.13/np.sqrt((st**2).mean()); st=np.tanh(st); pk=np.abs(st).max(); st*=min(1,.95/pk)
print('peak',round(float(pk),3),'rms dB',round(20*np.log10(np.sqrt((st**2).mean())),1))
w=wave.open('soundtrack.wav','wb');w.setnchannels(2);w.setsampwidth(2);w.setframerate(sr);w.writeframes((np.clip(st,-1,1)*32767).astype('<i2').tobytes());w.close()
