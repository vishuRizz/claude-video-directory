import numpy as np, soundfile as sf, pyloudnorm as pn, subprocess, sys
SR, DUR, START = 48000, 30.0, 0.0          # drop lands at 8.05, the song's own silent break at 25.72-27.28
subprocess.run(['ffmpeg','-y','-loglevel','error','-ss',str(START),'-t',str(DUR),'-i',sys.argv[1],'-ar',str(SR),'-ac','2','audio/music_cut.wav'],check=True)
m,_ = sf.read('audio/music_cut.wav'); n = int(DUR*SR); m = np.pad(m,((0,max(0,n-len(m))),(0,0)))[:n]
r = int(.02*SR); m[:r] *= np.linspace(0,1,r)[:,None]
a = int(29.0*SR); m[a:] *= np.linspace(1,0,n-a)[:,None]
m *= 10**((-14-pn.Meter(SR).integrated_loudness(m))/20)
s,_ = sf.read('sfx/sfx_stem.wav'); s = np.pad(s,((0,max(0,n-len(s))),(0,0)))[:n]*10**(-8/20)
mix = m+s; mix *= 10**((-14-pn.Meter(SR).integrated_loudness(mix))/20)
pk = np.abs(mix).max(); lim = 10**(-1.5/20)
if pk > lim: mix *= lim/pk
print('LUFS', round(pn.Meter(SR).integrated_loudness(mix),2), 'peak', round(20*np.log10(np.abs(mix).max()),2)); sf.write('audio/final.wav', mix, SR)
