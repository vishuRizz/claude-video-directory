# music bed = soundtrack.wav + optional licensed music track under it; optional VO with ducking.
# cd <film folder>; MUSIC=/path/track.mp3 python3 ../tools/mix.py [vo/vo_proc.wav]   -> mix.wav
# MUSIC is optional. Use only music you own or have licensed. MUSIC_GAIN (default 0.24) sets its level.
import numpy as np, wave, subprocess, sys, os
sr=44100
def rd(p):
    w=wave.open(p);x=np.frombuffer(w.readframes(w.getnframes()),'<i2').astype(float)/32768;return x.reshape(-1,w.getnchannels())
m=rd('soundtrack.wav').copy(); DUR=len(m)/sr
MUSIC=os.environ.get('MUSIC')
if MUSIC:
    op=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',MUSIC,'-af','lowpass=f=9000','-ac','2','-ar','44100','-f','s16le','-'],capture_output=True,check=True).stdout,'<i2').reshape(-1,2)/32768
    n=min(len(m),len(op));env=np.ones(n);fi=int(.8*sr);env[:fi]=np.linspace(0,1,fi);fo=int(1.2*sr);env[-fo:]=np.linspace(1,0,fo)
    m[:n]+=op[:n]*env[:,None]*float(os.environ.get('MUSIC_GAIN','0.24'))
V=np.zeros(len(m))
if len(sys.argv)>1:
    v=rd(sys.argv[1])[:,0][:len(m)]; V[:len(v)]=v
    hop=441;r=np.sqrt(np.convolve(V**2,np.ones(hop)/hop,'same'));act=(20*np.log10(r+1e-9)>-40).astype(float)
    idx=np.arange(0,len(V),hop);e=0;es=[]
    for i in idx:
        tg=act[i];cc=np.exp(-hop/(.04*sr)) if tg>e else np.exp(-hop/(.4*sr));e=tg+(e-tg)*cc;es.append(e)
    m*=10**(-8.5*np.interp(np.arange(len(V)),idx,es)/20)[:,None]
out=np.tanh((m+V[:,None])*1.05);out*=min(1,.95/np.abs(out).max())
w=wave.open('mix.wav','wb');w.setnchannels(2);w.setsampwidth(2);w.setframerate(sr);w.writeframes((out*32767).astype('<i2').tobytes());w.close();print('mixed',round(DUR,2))
