# Original soundtrack for the flagship reel: 126 bpm, 40 beats = 19.05 s. All synthesised here (no samples, no third-party audio).
import numpy as np, wave
from scipy.signal import lfilter, butter, sosfilt, fftconvolve
sr=44100; B=60/126; DUR=40*B; N=int(DUR*sr)+sr//2
bt=lambda n:n*B
rng=np.random.default_rng(11)
L=np.zeros(N); R=np.zeros(N)           # dry bus
RL=np.zeros(N); RR=np.zeros(N)         # reverb send
def place(sig,t,g=1.0,pan=0.0,send=0.0,bus=(0,)):
    i=int(t*sr); 
    if i>=N: return
    n=min(len(sig),N-i); s=sig[:n]*g
    L[i:i+n]+=s*(1-max(0,pan)); R[i:i+n]+=s*(1+min(0,pan))
    if send: RL[i:i+n]+=s*send; RR[i:i+n]+=s*send
def tt(d): return np.arange(int(d*sr))/sr
def env(n,a,d): x=np.arange(n)/sr; return np.minimum(1,x/max(a,1e-4))*np.exp(-x/d)
def lp(x,fc,o=2): sos=butter(o,fc,'low',fs=sr,output='sos'); return sosfilt(sos,x)
def hp(x,fc,o=2): sos=butter(o,fc,'high',fs=sr,output='sos'); return sosfilt(sos,x)
def bp(x,lo,hi,o=2): sos=butter(o,[lo,hi],'band',fs=sr,output='sos'); return sosfilt(sos,x)
def noise(n): return rng.standard_normal(n)
# ---------- instruments ----------
def kick(g=1):
    n=int(.5*sr); x=np.arange(n)/sr; f=45+110*np.exp(-x/.035); ph=2*np.pi*np.cumsum(f)/sr
    body=np.sin(ph)*np.exp(-x/.17); click=hp(noise(n),2500)*np.exp(-x/.004)*.35
    return np.tanh((body*1.4+click))*g
def hat(open_=False,g=1):
    d=.22 if open_ else .05; n=int(d*sr); s=hp(noise(n),7000,3)*env(n,.0005,d/4); return s*g
def clap(g=1):
    n=int(.28*sr); s=np.zeros(n)
    for o in (0,.011,.022): i=int(o*sr); m=n-i; s[i:]+=bp(noise(m),900,3200)*env(m,.001,.012)
    s+=bp(noise(n),900,3000)*env(n,.002,.09)*.8
    return s*g*1.4
def bass(f,d,g=1):
    n=int(d*sr); x=np.arange(n)/sr; s=np.sin(2*np.pi*f*x)+.35*np.sin(4*np.pi*f*x)+.12*np.sin(6*np.pi*f*x)
    return lp(s,500)*env(n,.005,d*.5)*np.minimum(1,(d-x)/.04)*g
def saw(f,n,det=0):
    x=np.arange(n)/sr; ph=(f*(1+det/1200)*x)%1; return 2*ph-1
def padchord(freqs,d,g=1):
    n=int(d*sr); s=np.zeros(n)
    for f in freqs:
        for det in (-7,0,7): s+=saw(f,n,det)
    s=lp(s,1100,2)*.08
    x=np.arange(n)/sr; e=np.minimum(1,x/.5)*np.minimum(1,(d-x)/.6); return s*e*g
def pluck(f,d=1.0,g=1):
    n=int(d*sr); x=np.arange(n)/sr
    s=np.sin(2*np.pi*f*x)*np.exp(-x/.35)+.4*np.sin(4*np.pi*f*x)*np.exp(-x/.18)+.15*np.sin(6*np.pi*f*x)*np.exp(-x/.1)
    return s*np.minimum(1,x/.002)*g*.5
def tick(f=2400,g=1):
    n=int(.05*sr); x=np.arange(n)/sr; return (np.sin(2*np.pi*f*x)*env(n,.0003,.008)*.6+hp(noise(n),3000)*env(n,.0002,.006)*.5)*g
def whoosh(d,f0,f1,g=1,rev=False):
    n=int(d*sr); x=np.linspace(0,1,n); nz=noise(n)
    lo=lp(nz,f0); hi=lp(nz,f1); m=x**1.4; s=hp(lo*(1-m)+hi*m,150)
    e=np.sin(np.pi*np.clip(x,0,1))**1.5 if not rev else (x**2.2)
    return s*e*g*2.2
def riser(d,g=1):
    n=int(d*sr); x=np.linspace(0,1,n); nz=noise(n)
    out=np.zeros(n); k=24; 
    for i in range(k):  # stepwise rising band-pass
        a=int(i*n/k); b=int((i+1)*n/k); fc=300*(30**((i+.5)/k)); 
        seg=bp(nz[a:b+int(.02*sr)] if b+int(.02*sr)<=n else nz[a:b],fc*.7,min(fc*1.4,20000),2); m=min(len(seg),b-a); out[a:a+m]+=seg[:m]
    tone=np.sin(2*np.pi*np.cumsum(200+1800*x**2)/sr)*.12
    return (out*2.0+tone)*(x**1.7)*g
def boom(g=1):
    n=int(2.2*sr); x=np.arange(n)/sr; f=38+60*np.exp(-x/.08); s=np.sin(2*np.pi*np.cumsum(f)/sr)*np.exp(-x/.7)
    t=lp(noise(n),1800)*np.exp(-x/.5)*.5; return np.tanh(s*1.6+t)*g
def crash(g=1):
    n=int(2.0*sr); x=np.arange(n)/sr; return hp(noise(n),4500,2)*np.exp(-x/.7)*g*.55
def shimmer(freqs,d=3.0,g=1):
    n=int(d*sr); x=np.arange(n)/sr; s=np.zeros(n)
    for f in freqs: s+=np.sin(2*np.pi*f*x)*np.exp(-x/1.1)*(1+.3*np.sin(2*np.pi*5*x))
    return s*np.minimum(1,x/.01)*g*.15
# ---------- score ----------
HZ=lambda m:440*2**((m-69)/12)
chords={'Am':[57,60,64,69],'F':[53,57,60,65],'C':[48,52,55,60],'G':[55,59,62,67],'Cm7':[48,52,55,59]}
roots={'Am':HZ(33),'F':HZ(29),'C':HZ(36),'G':HZ(31)}
prog=['Am','F','C','G','Am','F','C','G','C','C']
kicks=[]   # for sidechain
for bar,ch in enumerate(prog):
    t=bt(bar*4); notes=chords[ch] if bar<8 else [48,52,55,59,62]
    place(padchord([HZ(m) for m in notes],4*B+.5),t,1.0,0,send=.35)
# bass (from beat 8 until phone scene; softer in D, none in E)
for bar in range(2,8):
    ch=prog[bar]; r=roots[ch]
    for st,d in ((0,1.4),(1.5,.45),(2,1.4),(3.5,.45)):
        t=bt(bar*4+st)
        if bt(14.1)<=t<bt(16): continue
        place(bass(r,d*B),t,.55 if bar>=6 else .8)
# drums
def K(t,g=1): place(kick(g),t,.95*g); kicks.append(t)
for n in np.arange(8,14.1,1): K(bt(n),.9)            # B: four on the floor
for n in np.arange(16,24,1): K(bt(n))                  # C: drop
for n in (24,26,28): K(bt(n),.8)                       # D: half-time
K(bt(30),.8)
for n in np.arange(4,8,.5): place(hat(g=.35),bt(n),.5,.1)           # A hats build
for n in np.arange(8,14.1,.5):
    place(hat(g=.5),bt(n),.55,-.15)
    place(hat(n%1==.5,g=.7),bt(n+.25),.5,.15)
for n in np.arange(16,24,.5): place(hat(g=.6),bt(n),.5,.1); place(hat(n%1==.5,g=.8),bt(n+.25),.5,-.1)
for n in np.arange(17,24,2): place(clap(),bt(n),.7,0,send=.25)
# build + drop-out + drop
place(riser(bt(14.1)-bt(11)),bt(11),.5)
place(boom(),bt(14.6),.65)                                  # hero card lands in the silence
place(pluck(HZ(81),1.2),bt(14.6),.5,send=.5); place(pluck(HZ(76),1.2),bt(14.6)+.04,.35,send=.5)
place(whoosh(bt(16)-bt(15.35),500,7000),bt(15.35),.55)
place(boom(),bt(16),.95); place(crash(),bt(16),.8,send=.15); K(bt(16),1.1)
place(boom(),bt(8),.8); place(crash(),bt(8),.6,send=.15)    # cut to the feed
place(whoosh(.4,600,6000),bt(7.7),.45)
# beat-1 'swipe' stabs
for n in (9,10,11,12,13):
    place(tick(1800+60*n,.9),bt(n),.6); place(pluck(HZ(57+(n-9)*2),.4),bt(n),.25,send=.3)
# text ticks / pops in A
for t0,f in ((bt(.3),2200),(bt(1.1),2500),(bt(5.1),2200),(bt(5.9),2600)): place(tick(f),t0,.5)
for t0,m in ((bt(2.2),81),(bt(6.4),84)): place(pluck(HZ(m),1.0),t0,.45,send=.5); place(whoosh(.35,900,4000),t0-.05,.25)
place(whoosh(.5,500,3500),bt(4.4),.3)
# C: stabs on the service words
stab={bt(16.7):69,bt(18.1):72,bt(19.5):76,bt(20.9):79}
for t0,m in stab.items():
    place(pluck(HZ(m),1.1),t0,.7,send=.45); place(pluck(HZ(m-12),1.1),t0,.4,send=.3); place(whoosh(.4,800,5000),t0-.08,.35)
place(shimmer([HZ(81),HZ(88),HZ(93)],2.5),bt(21.6),.6)
place(whoosh(bt(24.2)-bt(23.4),400,7000),bt(23.4),.6)
# D: phone, chips, zoom
place(whoosh(.9,300,3000),bt(24.15),.55); place(boom(),bt(24.15)+.35,.4)
for t0,m in ((bt(25.2),81),(bt(26.2),84),(bt(27.2),88),(bt(28.2),84),(bt(29),91)):
    place(pluck(HZ(m),1.2),t0,.8,send=.55); place(tick(3000,.7),t0,.5)
for k,n in enumerate(np.arange(24.5,29.8,.5)):  # soft arp under the chips
    ch=chords[prog[min(9,int(n//4)+0)]] if False else [57,64,69,72][k%4]
    place(pluck(HZ(ch+12),.5),bt(n),.14,0.2*(1 if k%2 else -1),send=.4)
place(riser(bt(31.4)-bt(29.8)),bt(29.8),.55)
place(whoosh(bt(32.4)-bt(31.4),300,9000,rev=True),bt(31.4),.6)
# E: the hit, chord bloom, logo settles
place(boom(),bt(32.4),1.0); place(crash(),bt(32.4),.55,send=.3)
place(shimmer([HZ(84),HZ(88),HZ(91),HZ(95)],3.2),bt(32.4),.9)
place(padchord([HZ(m) for m in (48,55,59,64,67)],4.6),bt(32.4),1.3,send=.4)
place(whoosh(.45,500,5000),bt(33.05),.4); place(pluck(HZ(72),.8),bt(33.4),.5,send=.5)       # M docks, pill grows
for i in range(4): place(tick(2300+150*i),bt(33.2+i*.22),.55)                                 # 'made to move by'
place(pluck(HZ(84),1.4),bt(33.55),.65,send=.6)                                                 # wordmark
place(tick(2800,.8),bt(34.3),.5); place(pluck(HZ(88),1.2),bt(34.3),.4,send=.5)                 # tagline
place(pluck(HZ(91),1.6),bt(35.05),.7,send=.7); place(tick(3300),bt(35.0),.6)                   # url pill
# ---------- sidechain, reverb, master ----------
sc=np.ones(N)
for t in kicks:
    i=int(t*sr); n=int(.3*sr); 
    if i+n<N: sc[i:i+n]=np.minimum(sc[i:i+n],1-.55*np.exp(-np.arange(n)/sr/.09))
# apply sidechain only to the sustained layers (pad/bass are in the dry bus mixed with drums; do a gentle global duck instead)
duck=1-(1-sc)*.45
L*=duck; R*=duck
ir_n=int(1.8*sr); x=np.arange(ir_n)/sr
irL=lp(noise(ir_n),6000)*np.exp(-x/.45)*(1-np.exp(-x/.02)); irR=lp(noise(ir_n),6000)*np.exp(-x/.45)*(1-np.exp(-x/.02))
wetL=fftconvolve(RL,irL)[:N]*.07; wetR=fftconvolve(RR,irR)[:N]*.07
L+=wetL; R+=wetR
tg=np.arange(N)/sr
dip=1-.88*np.clip((tg-bt(14.1))/.08,0,1)*(1-np.clip((tg-bt(14.55))/.05,0,1))   # the 'time stops' drop-out
L*=dip; R*=dip
st=np.stack([L,R],1)[:int(DUR*sr)]
fade=int(1.1*sr); st[-fade:]*=np.linspace(1,0,fade)[:,None]**1.5
body=st[int(bt(8)*sr):int(bt(32)*sr)]; st*=0.17/np.sqrt((body**2).mean())   # ~ -15.5 dBFS rms in the body
st=np.tanh(st*1.0)                                                      # soft limiter
pk=np.abs(st).max()
if pk>.95: st*=.95/pk
print('peak',pk,'rms',float(np.sqrt((st**2).mean())))
w=wave.open('soundtrack.wav','wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(sr); w.writeframes((np.clip(st,-1,1)*32767).astype('<i2').tobytes()); w.close()
print('wrote soundtrack.wav',round(DUR,2),'s')
