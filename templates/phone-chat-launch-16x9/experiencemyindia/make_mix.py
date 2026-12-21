import numpy as np, soundfile as sf, pyloudnorm as pn, subprocess, sys
SR, DUR, START = 48000, 33.733, 124.273     # song offset ~2:04 -> film t=0; the drop's first kick (2:12.30 in the song) lands on film 8.027 s
src = sys.argv[1] if len(sys.argv) > 1 else None
if src: subprocess.run(['ffmpeg','-y','-loglevel','error','-ss',str(START),'-t',str(DUR),'-i',src,'-ar',str(SR),'-ac','2','audio/music_cut.wav'],check=True)
m, _ = sf.read('audio/music_cut.wav'); n = int(DUR * SR); m = np.pad(m, ((0, max(0, n - len(m))), (0, 0)))[:n]
def fade(a, b, kind):                          # in/out ramps in seconds
    i, j = int(a * SR), int(b * SR); r = np.linspace(0, 1, j - i)[:, None]; m[i:j] *= (r if kind == 'in' else 1 - r)
m[:int(.006*SR)] *= np.linspace(0, 1, int(.006*SR))[:, None]
fade(7.447, 7.467, 'out'); m[int(7.467*SR):int(8.007*SR)] = 0; fade(8.007, 8.027, 'in')   # spec: silence 7.467-8.027
fade(32.9, 33.733, 'out')
m *= 10 ** ((-14 - pn.Meter(SR).integrated_loudness(m)) / 20)
s, _ = sf.read('sfx/sfx_stem.wav'); s = np.pad(s, ((0, max(0, n - len(s))), (0, 0)))[:n] * 10 ** (-9 / 20) * 0.9
mix = m + s
mix *= 10 ** ((-14 - pn.Meter(SR).integrated_loudness(mix)) / 20)
peak = np.abs(mix).max(); lim = 10 ** (-1.5 / 20)
if peak > lim: mix *= lim / peak
print('LUFS', round(pn.Meter(SR).integrated_loudness(mix), 2), 'peak dBFS', round(20*np.log10(np.abs(mix).max()), 2))
sf.write('audio/final.wav', mix, SR)
