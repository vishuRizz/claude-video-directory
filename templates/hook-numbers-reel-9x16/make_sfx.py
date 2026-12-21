import numpy as np, soundfile as sf
from scipy.signal import butter, sosfilt
SR, DUR = 48000, 20.0; out = np.zeros(int(DUR*SR)); rng = np.random.default_rng(5)
D = 5.0; B = lambda k: D + 0.5525*k
def kit(n): x,_ = sf.read(f'sfx/{n}.wav'); return x if x.ndim == 1 else x[:,0]
def place(x, t, db=0):
    i = int(t*SR); x = x*10**(db/20); n = min(len(x), len(out)-i)
    if n > 0: out[i:i+n] += x[:n]
def whoosh(d, up=True):
    n = int(d*SR); x = rng.standard_normal(n); k = np.linspace(0,1,n); a = (k**2 if up else (1-k)**2)
    return sosfilt(butter(2,[700,7000],'bp',fs=SR,output='sos'), x)*a*.5
def boom():
    n = int(1.1*SR); t = np.arange(n)/SR; f = 40+70*np.exp(-t*8)
    return np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-t/.45)*np.minimum(t/.003,1)
# 1. the question
place(kit('pop'), .45, -10); place(kit('pop'), .85, -10); place(kit('pop'), 2.55, -10); place(kit('snap'), 3.05, -9)
place(whoosh(1.1), 3.3, -14); place(kit('fill'), 3.85, -15)
# 2. drop + stack
place(boom(), D, -3); place(kit('snap'), D, -6); place(kit('star'), D+.03, -12); place(whoosh(.4), D+.05, -15)
place(whoosh(.35, False), B(3)-.25, -14)
place(kit('snap'), B(3), -9); place(kit('pop'), B(4), -9); place(kit('pop'), B(5), -9); place(kit('snap'), B(6), -8); place(kit('tick'), B(6)+.06, -11)
place(whoosh(.4, False), 9.1, -14)
# 3. grid doubles
for i,k in enumerate(range(8,13)): place(kit('tick'), B(k), -11+i); place(kit('pop'), B(k)+.02, -12)
place(kit('success'), B(12)+.1, -14)
place(whoosh(.5), B(13)-.4, -14); place(boom(), B(13), -8); place(kit('snap'), B(13), -8)
place(kit('pop'), B(14)+.15, -10); place(kit('pop'), B(15), -10)
# 4. 22%
place(whoosh(.45), B(16)-.35, -13); place(boom(), B(16), -5); place(kit('snap'), B(16), -7)
for v in range(1,23): place(kit('tick'), B(16)+.15+ (1-(1-v/22)**(1/3))*.8, -14+6*v/22)
place(kit('pop'), B(17), -10); place(kit('pop'), B(18), -10); place(kit('snap'), B(19), -8); place(kit('chime'), B(19)+.05, -13)
# 5. wordmark + CTA + wave
place(kit('snap'), B(20), -7); place(boom(), B(20), -10)
for i in range(9): place(kit('tick'), B(20)+.1+i*.08, -13)
place(kit('pop'), B(21), -10); place(kit('pop'), B(22), -9); place(kit('success'), B(22)+.05, -13)
place(whoosh(.7), 18.45, -12); place(boom(), 19.25, -8); place(kit('chime'), 19.1, -12); place(kit('success'), 19.2, -13)
sf.write('sfx/sfx_stem.wav', out, SR)
