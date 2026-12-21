import numpy as np, soundfile as sf
from scipy.signal import butter, sosfilt
SR,DUR=48000,18.0; out=np.zeros(int(DUR*SR)); rng=np.random.default_rng(3)
def kit(n): x,_=sf.read(f'sfx/{n}.wav'); return x if x.ndim==1 else x[:,0]
def place(x,t,db=0):
    i=int(t*SR); x=x*10**(db/20); n=min(len(x),len(out)-i)
    if n>0: out[i:i+n]+=x[:n]
def boom():
    n=int(1.2*SR); t=np.arange(n)/SR; f=38+60*np.exp(-t*7)
    return np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-t/.5)*np.minimum(t/.003,1)
def air(d):
    n=int(d*SR); x=rng.standard_normal(n); a=np.linspace(0,1,n)**2
    return sosfilt(butter(2,[1500,9000],'bp',fs=SR,output='sos'),x)*a*.5
FL=[.29,.89,1.45,1.83,2.59,3.15,3.91]
for t in [9.85,10.35]: place(kit('pop'),t,-8)
for i,t in enumerate([11.55,11.7,11.85,12.0]): place(kit('tick'),t,-9)
place(kit('fill'),13.09,-14); place(kit('snap'),13.73,-8); place(kit('success'),14.11,-12)
for t in [15.42,15.52,15.62]: place(kit('tick'),t,-8)

for t in FL: place(kit('tick'),t,-9)
for t in [5.07,5.63,6.21,6.79]: place(kit('snap'),t,-11)
place(air(.75),7.3,-18); place(boom(),8.06,-3); place(kit('pop'),9.25,-9)
place(kit('snap'),11.17,-10)
place(kit('snap'),12.51,-9)
place(kit('chime'),16.3,-8); place(kit('pop'),16.75,-10)
out=out/max(1,np.abs(out).max())*.9
sf.write('sfx/sfx_stem.wav',np.stack([out,out],1),SR); print('ok')
