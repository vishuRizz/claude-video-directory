# GoOrderly "Direct" soundtrack: original synth score + UI sound design, synced to film.js. No samples.
import numpy as np, wave, re
from scipy.signal import butter, sosfilt, fftconvolve
sr=44100; DUR=39.0; N=int(DUR*sr)+sr
rng=np.random.default_rng(7)
L=np.zeros(N); R=np.zeros(N); RL=np.zeros(N); RR=np.zeros(N)
src=open('../lib/score_flagship.py').read()
src=src[src.index('def place'):src.index('# ---------- score')]
exec(src)
HZ=lambda m:440*2**((m-69)/12)
B=0.6
# ---------- music ----------
CH={'Am':[57,60,64,67],'F':[53,57,60,64],'C':[48,55,60,64],'G':[55,59,62,67]}
ROOT={'Am':45,'F':41,'C':48,'G':43}
PROG=['Am','F','C','G']
# dark intro drone 0-6.4
n=int(6.6*sr); x=np.arange(n)/sr
dr=(np.sin(2*np.pi*HZ(33)*x)+.5*np.sin(2*np.pi*HZ(40)*x)+.25*np.sin(2*np.pi*HZ(45)*x*1.002))*np.minimum(1,x/1.2)*np.minimum(1,(6.6-x)/.25)
place(lp(dr,400)*.22,0,1)
place(padchord([HZ(m) for m in (45,52,57,60)],6.4),0.2,.55,send=.3)
place(riser(2.0),3.75,.35)                                  # into the iris
place(whoosh(.7,400,6000),5.7,.5)
# light section 6.5-13.6: pads + plucked arp, no drums
t0=6.5
for i in range(12):
    ch=PROG[(i//2)%4]; tb=t0+i*2*B*2
for bar in range(6):
    ch=PROG[bar%4]; t=t0+bar*4*B
    place(padchord([HZ(m) for m in CH[ch]],4*B+.4),t,.8,send=.35)
    if t<10.3 or t>11.3:
        for k in range(8):
            if t+k*B/2>13.55: break
            nt=CH[ch][[0,2,1,3,2,1,3,2][k]]+12
            place(pluck(HZ(nt),.5),t+k*B/2,.28,pan=(-.3 if k%2 else .3),send=.3)
# groove 13.6-36.3
g0=13.6; nb=int((36.3-g0)/B)
for b in range(nb):
    t=g0+b*B; bar=b//4; ch=PROG[bar%4]
    if b%4==0: place(padchord([HZ(m) for m in CH[ch]],4*B+.4),t,.7,send=.35)
    quiet = 26.9<t<29.4                                         # "when the order is Done" breath
    if not quiet:
        place(kick(.8),t,.55); place(hat(False),t+B/2,.22,pan=.2)
        if b%4 in (1,3): place(clap(.5),t,.25,send=.2)
    place(bass(HZ(ROOT[ch]-12+12),B*.9),t,.45 if not quiet else .2)
    for k in range(2):
        nt=CH[ch][(b*2+k)%4]+12
        place(pluck(HZ(nt),.4),t+k*B/2,.18,pan=(.25 if k else -.25),send=.3)
# ---------- sound design (times = film.js) ----------
LINE='Paying 25% on every single order'
for i,ch in enumerate(LINE):
    if ch!=' ': place(tick(2600+rng.integers(-300,300),.8),1.0+i*.058,.35,pan=rng.uniform(-.2,.2))
place(whoosh(.35,600,5000),3.0,.35)                          # scramble
place(whoosh(.5,300,3000),3.3,.4)                            # card in
for k in range(1,7):
    place(whoosh(.22,700,6000),3.25+k*.38-.05,.22,pan=(.25 if k%2 else -.25)); place(tick(1500,1),3.25+k*.38+.17,.4)   # receipt deals
place(boom(.5),6.45,.35)
for t in (6.65,8.05,9.4): place(whoosh(.3,800,6000),t-.05,.18)  # word swaps
place(whoosh(.9,300,8000),10.3,.7); place(boom(.8),10.95,.6); place(shimmer([HZ(76),HZ(79),HZ(84),HZ(88)],2.4),11.0,.6,send=.5)
place(pluck(HZ(76),1.0),11.45,.4,send=.4)
for i in range(15): place(tick(3000,.7),12.15+i*.05,.25)      # "Direct Ordering"
place(whoosh(.35,500,6000),13.25,.35)
place(whoosh(.6,500,7000),13.75,.25); place(whoosh(.35,800,7000),14.35,.2)   # cursor fly
place(tick(3200,1.2),15.1,.8); place(tick(1500,1),15.12,.6); place(pluck(HZ(84),.7),15.18,.45,send=.4)   # toggle
place(whoosh(.5,400,5000),16.2,.4)                           # table flips in
for i in range(8): place(tick(2200+i*90,.6),16.6+i*.1,.25)
place(whoosh(.45,4000,300),18.25,.35)                        # shrink to button
place(tick(2800,1.2),19.27,.8); place(tick(1200,1),19.29,.6); place(pluck(HZ(72),.6),19.3,.4,send=.4)   # go live
place(whoosh(.8,300,9000),19.55,.55)
for i in range(7): place(whoosh(.25,1000,6000),19.95+i*.42*(1+i*.12),.12,pan=(.3 if i%2 else -.3))
place(pluck(HZ(79),.9),23.25,.5,send=.5); place(pluck(HZ(84),1.2),23.4,.5,send=.6)   # accepted
place(tick(3400,.9),23.6,.4)                                 # ₹0 chip
place(whoosh(.5,6000,400),24.55,.45); place(whoosh(1.4,4000,300,rev=False),24.8,.3)   # card to console, pull out
place(riser(.5),26.7,.4); place(whoosh(.3,600,9000),26.95,.5)
for i in range(4): place(whoosh(.25,900,6000),27.15+i*.12,.1)
place(tick(3000,1.2),28.9,.85); place(tick(1300,1),28.92,.6)   # Done click
place(whoosh(.3,5000,600),29.2,.3); place(shimmer([HZ(88),HZ(91),HZ(96)],2.0),29.3,.7,send=.6)
place(whoosh(.5,500,5000),30.65,.25)
for i in range(0,113,3): place(tick(2900+rng.integers(-250,250),.6),31.2+i*.013,.18)
place(pluck(HZ(84),1.0),32.75,.45,send=.5)
place(whoosh(.4,600,6000),33.0,.25)
place(whoosh(.35,6000,600),34.85,.2)
place(riser(1.0),35.3,.3)
place(boom(.9),36.4,.7); place(crash(.6),36.4,.25,send=.3); place(shimmer([HZ(72),HZ(76),HZ(79),HZ(84)],3.0),36.45,.7,send=.5)
place(padchord([HZ(m) for m in (48,55,60,64,67)],2.6),36.4,1.0,send=.4)
place(pluck(HZ(84),1.4),37.2,.5,send=.6); place(pluck(HZ(91),1.4),37.8,.35,send=.6)
# ---------- mix ----------
ir_n=int(1.8*sr); x=np.arange(ir_n)/sr
ir=lambda:lp(noise(ir_n),6000)*np.exp(-x/.5)*(1-np.exp(-x/.02))
L+=fftconvolve(RL,ir())[:N]*.07; R+=fftconvolve(RR,ir())[:N]*.07
st=np.stack([L,R],1)[:int(DUR*sr)]
fade=int(.5*sr); st[-fade:]*=np.linspace(1,0,fade)[:,None]**1.5
st*=0.13/np.sqrt((st**2).mean()); st=np.tanh(st); pk=np.abs(st).max(); st*=min(1,.95/pk)
print('peak',round(float(pk),3),'rms dB',round(20*np.log10(np.sqrt((st**2).mean())),1))
w=wave.open('soundtrack.wav','wb');w.setnchannels(2);w.setsampwidth(2);w.setframerate(sr);w.writeframes((np.clip(st,-1,1)*32767).astype('<i2').tobytes());w.close()
