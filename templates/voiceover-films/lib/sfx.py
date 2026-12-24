# GoOrderly campaign · premium SFX kit v2 (stereo, layered). exec() after flagship instruments (needs sr,N,L,R,RL,RR,lp,hp,bp,noise,rng).
# Every sound = transient + body + air layers, stereo-decorrelated, movement in the stereo field.
import numpy as np, subprocess, os
from scipy.signal import butter, sosfilt
def _env(n,a,d,shape=1.0):
    x=np.arange(n)/sr; return np.minimum(1,(x/max(a,1e-4)))**shape*np.exp(-np.maximum(0,x-a)/d)
def place2(st,t,g=1.0,send=0.0):
    i=int(t*sr)
    if i>=N or i+len(st)<0: return
    if i<0: st=st[-i:]; i=0
    n=min(len(st),N-i); s=st[:n]*g
    L[i:i+n]+=s[:,0]; R[i:i+n]+=s[:,1]
    if send: RL[i:i+n]+=s[:,0]*send; RR[i:i+n]+=s[:,1]*send
def _sweep_bp(x,f0,f1,q=1.6,blocks=64):
    # time-varying band-pass via overlapped block filtering
    n=len(x); out=np.zeros(n); B=max(256,n//blocks); win=np.hanning(2*B)
    for k,s0 in enumerate(range(-B,n,B)):
        a=max(0,s0); b=min(n,s0+2*B)
        if b<=a: continue
        fr=cl01((s0+B)/max(1,n)); fc=f0*(f1/f0)**fr; bw=fc/q
        lo=max(30,fc-bw/2); hi=min(sr/2-100,fc+bw/2)
        sos=butter(2,[lo,hi],'band',fs=sr,output='sos'); y=sosfilt(sos,x[max(0,a-512):b])[-(b-a):]
        out[a:b]+=y*win[(a-s0):(b-s0)]
    return out
cl01=lambda v:max(0.0,min(1.0,v))
def whoosh2(d=.55,f0=300,f1=6000,peak=.62,pan0=-.6,pan1=.6,body=True,g=1.0):
    """air-pass whoosh: swept band noise + resonant tone + low body at the pass, moving L->R"""
    n=int(d*sr); x=np.arange(n)/sr; p=peak*d
    env=np.where(x<p,(x/p)**2.2,np.exp(-(x-p)/(d*.16)))
    nl=_sweep_bp(noise(n),f0,f1,1.4); nr=_sweep_bp(noise(n),f0*1.03,f1*.97,1.4)
    air=hp(noise(n),5000)*env**1.5*.25
    ton=_sweep_bp(noise(n),f0*1.4,f1*.8,9.0)*.9          # resonant "whistle" layer, subtle
    sig_l=(nl+ton*.5)*env+air; sig_r=(nr+ton*.5)*env+np.roll(air,37)
    if body:
        bx=np.arange(n)/sr; th=np.clip(bx-p+.03,0,None); b=np.sin(2*np.pi*(70*th-18*th*th))*np.exp(-th/.09)*(bx>p-.03)
        sig_l+=b*.55; sig_r+=b*.55
    pan=np.linspace(pan0,pan1,n); gl=np.sqrt((1-pan)/2); gr=np.sqrt((1+pan)/2)
    st=np.stack([sig_l*gl,sig_r*gr],1); st/=np.abs(st).max()+1e-9; return st*g
def swish(d=.28,hi=True,g=1.0,pan0=.4,pan1=-.4):
    """short fast UI swish for words / cards"""
    return whoosh2(d,1200 if hi else 600,9000 if hi else 5000,.55,pan0,pan1,body=False,g=g)
def click2(f=1800,g=1.0,glass=True):
    """premium UI tap: 2ms transient + damped body + glass partials"""
    n=int(.18*sr); x=np.arange(n)/sr
    tr=hp(noise(n),3000)*np.exp(-x/.0018)*.9
    bd=np.sin(2*np.pi*f*x)*np.exp(-x/.018)*.55+np.sin(2*np.pi*f*.5*x)*np.exp(-x/.03)*.35
    gl=(np.sin(2*np.pi*f*2.76*x)*.18+np.sin(2*np.pi*f*5.4*x)*.08)*np.exp(-x/.05) if glass else 0
    m=tr+bd+gl; st=np.stack([m,np.roll(m,9)],1); return st/np.abs(st).max()*g
def pop(f=880,g=1.0,pan=0.0):
    """notification: soft mallet with pitch settle + air"""
    n=int(.55*sr); x=np.arange(n)/sr; fr=f*(1+.06*np.exp(-x/.012)); ph=2*np.pi*np.cumsum(fr)/sr
    m=np.sin(ph)*np.exp(-x/.16)+.35*np.sin(2*ph*1.002)*np.exp(-x/.07)+.12*np.sin(3.98*ph)*np.exp(-x/.03)
    m+=hp(noise(n),6000)*np.exp(-x/.004)*.25; m*=np.minimum(1,x/.002)
    gl=np.sqrt((1-pan)/2); gr=np.sqrt((1+pan)/2); st=np.stack([m*gl,np.roll(m,13)*gr],1); return st/np.abs(st).max()*g
def impact2(g=1.0,tail=2.2):
    """cinematic hit: sub drop + transient crack + filtered noise bloom, wide"""
    n=int(tail*sr); x=np.arange(n)/sr
    f=38+70*np.exp(-x/.09); sub=np.sin(2*np.pi*np.cumsum(f)/sr)*np.exp(-x/.55)
    crack=bp(noise(n),900,7000)*np.exp(-x/.012)*.7
    bloom_l=lp(noise(n),1800)*np.exp(-x/.45)*(1-np.exp(-x/.02))*.45; bloom_r=lp(noise(n),1800)*np.exp(-x/.45)*(1-np.exp(-x/.02))*.45
    l=np.tanh((sub*1.2+crack+bloom_l)*1.4); r=np.tanh((sub*1.2+np.roll(crack,7)+bloom_r)*1.4)
    st=np.stack([l,r],1); return st/np.abs(st).max()*g
def riser2(d=1.6,g=1.0):
    """tension riser: rising filtered noise + shepard-ish tone stack, ends on a breath (no hard stop)"""
    n=int(d*sr); x=np.arange(n)/sr; k=x/d
    nz=_sweep_bp(noise(n),400,9000,1.2)*k**2.2
    tone=sum(np.sin(2*np.pi*np.cumsum(220*2**(o+k*1.0))/sr)*np.exp(-((o+k)-1.5)**2) for o in range(3))*k**1.5*.25
    m=nz+tone; m*=np.minimum(1,(d-x)/.04); st=np.stack([m,np.roll(m,23)],1); return st/np.abs(st).max()*g
def tick2(g=1.0,f=4200):
    """typing / counter tick: tiny, crisp, no pitch"""
    n=int(.04*sr); x=np.arange(n)/sr; m=bp(noise(n),f*.7,f*1.6)*np.exp(-x/.0025)+np.sin(2*np.pi*f*.5*x)*np.exp(-x/.004)*.3
    st=np.stack([m,np.roll(m,5)],1); return st/np.abs(st).max()*g
def smp(path,start=0.0,dur=None,g=1.0,fade=.01):
    """load a real SFX file (e.g. Sonniss) as stereo float"""
    a=['ffmpeg','-v','error','-ss',str(start)]+(['-t',str(dur)] if dur else [])+['-i',path,'-ac','2','-ar',str(sr),'-f','s16le','-']
    x=np.frombuffer(subprocess.run(a,capture_output=True).stdout,'<i2').reshape(-1,2)/32768.
    f=int(fade*sr); x=x.copy(); x[:f]*=np.linspace(0,1,f)[:,None]; x[-f:]*=np.linspace(1,0,f)[:,None]
    return x/(np.abs(x).max()+1e-9)*g
def room_ir(sec=2.0,pre=.012,decay=.55):
    """stereo decorrelated plate-ish IR with early reflections"""
    n=int(sec*sr); x=np.arange(n)/sr; ir=[]
    for ch in range(2):
        t=lp(noise(n),7000)*np.exp(-x/decay)*(1-np.exp(-x/.015)); t[:int(pre*sr)]=0
        for k,(dt,a) in enumerate([(.011,.5),(.017,.35),(.023,.3),(.031,.22),(.043,.16)]):
            j=int((dt+.002*ch*k)*sr); t[j]+=a
        ir.append(t/np.abs(t).max())
    return ir
