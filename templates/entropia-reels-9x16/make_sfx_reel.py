import numpy as np, soundfile as sf
from scipy.signal import butter, sosfilt
SR, DUR = 48000, 16.6
rng = np.random.default_rng(5); out = np.zeros(int(DUR*SR))
BEAT, B0 = 0.5525, 8.06; bt = lambda k: B0 + BEAT*k
def env(n,a,d): t=np.arange(n)/SR; return np.minimum(t/a,1)*np.exp(-t/d)
def place(x,t,db=0):
    i=int(t*SR); x=x*10**(db/20); n=min(len(x),len(out)-i)
    if n>0: out[i:i+n]+=x[:n]
def kit(name): x,_=sf.read(f'sfx/{name}.wav'); return x if x.ndim==1 else x[:,0]
def thud():
    n=int(.4*SR); t=np.arange(n)/SR; f=45+90*np.exp(-t*18)
    x=np.sin(2*np.pi*np.cumsum(f)/SR)*env(n,.002,.11)+.5*rng.standard_normal(n)*env(n,.0005,.012)
    return sosfilt(butter(2,3500,'lp',fs=SR,output='sos'),x)
def whoosh(d):
    n=int(d*SR); x=rng.standard_normal(n); a=np.sin(np.pi*np.linspace(0,1,n))**2
    return sosfilt(butter(2,[600,5000],'bp',fs=SR,output='sos'),x)*a*.6
def click():
    n=int(.04*SR); t=np.arange(n)/SR; x=rng.standard_normal(n)*env(n,.0004,.006)+.5*np.sin(2*np.pi*(1800+rng.uniform(-300,300))*t)*env(n,.0003,.004)
    return sosfilt(butter(2,800,'hp',fs=SR,output='sos'),x)*.8
def letters(n,t0,T): return [t0+i*T/n for i in range(n)]
hits=[(4.74,-5),(5.3,-8),(5.85,-8),(6.4,-7),(8.06,-2),(bt(4),-5),(bt(6),-4),(bt(7),-7),(bt(8),-8),(bt(9),-9),(bt(10),-8)]
for t,db in hits: place(thud(),t,db)
place(whoosh(.5),bt(8)-.1,-14); place(whoosh(.4),bt(10)-.12,-15)
# kit sounds
for k in range(11): place(kit('tick'),2.3+k*.2,-6)           # login counter
for i in range(10): place(kit('pop'),2.3+i*.2+.02,-12)       # each tool appears
for i in range(10): place(kit('snap'),8.06+i*.028,-12)       # words snap into the grid
for i in range(10): place(kit('tick'),8.6+i*.1+.04,-5)       # checklist ticks
place(kit('counter'),11.0-.3,-12) if False else None
place(kit('success'),bt(9)+.02,-10)                          # the price chip
place(kit('chime'),bt(10)+.75,-8)                            # end-card CTA
for t in letters(17,.45,1.1)+letters(8,bt(4)+.62,.35)+letters(11,bt(7)+.02,.5)+letters(7,bt(8)+.28,.35)+letters(9,bt(8)+.5,.4)+letters(8,bt(10)+.2,.4): place(click(),t,-16)
out=out/max(1,np.abs(out).max())*.9
sf.write('sfx/sfx_stem.wav',np.stack([out,out],1),SR); print('ok')
