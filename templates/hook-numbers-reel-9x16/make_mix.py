import numpy as np, soundfile as sf, pyloudnorm as pn
SR, DUR, OFF = 48000, 20.0, 3.05          # drop sits at 8.05 s in the cut -> 5.0 s here
m,_ = sf.read('audio/music_cut.wav'); a0 = int(OFF*SR); m = m[a0:a0+int(DUR*SR)]; n = int(DUR*SR); m = np.pad(m,((0,max(0,n-len(m))),(0,0)))
r = int(.3*SR); m[:r] *= np.linspace(0,1,r)[:,None]
a = int(18.9*SR); m[a:] *= np.linspace(1,0,n-a)[:,None]
s,_ = sf.read('sfx/sfx_stem.wav')
if s.ndim == 1: s = np.stack([s,s],1)
s = np.pad(s,((0,max(0,n-len(s))),(0,0)))[:n]
g = np.ones(n); i0, i1 = int((7.467-OFF)*SR), int((8.027-OFF)*SR); rr = int(.008*SR)
g[i0:i1] = 0; g[i0-rr:i0] = np.linspace(1,0,rr); g[i1:i1+rr] = np.linspace(0,1,rr)
m *= g[:,None]; s *= g[:,None]
m *= 10**((-14-pn.Meter(SR).integrated_loudness(m))/20)
mix = m + s*10**(-8/20); mix *= 10**((-14-pn.Meter(SR).integrated_loudness(mix))/20)
pk = np.abs(mix).max(); lim = 10**(-1.5/20)
if pk > lim: mix *= lim/pk
print('LUFS', round(pn.Meter(SR).integrated_loudness(mix),2), 'peak', round(20*np.log10(np.abs(mix).max()),2)); sf.write('audio/final.wav', mix, SR)
