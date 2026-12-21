import numpy as np, soundfile as sf
from scipy.signal import butter, sosfilt
SR, DUR = 48000, 30.0; out = np.zeros(int(DUR*SR)); rng = np.random.default_rng(7)
B = lambda k: 8.05 + 0.5525*k
def kit(n): x,_ = sf.read(f'sfx/{n}.wav'); return x if x.ndim == 1 else x[:,0]
def place(x, t, db=0):
    i = int(t*SR); x = x*10**(db/20); n = min(len(x), len(out)-i)
    if n > 0: out[i:i+n] += x[:n]
def whoosh(d, up=True):
    n = int(d*SR); x = rng.standard_normal(n); k = np.linspace(0,1,n); a = (k**2 if up else (1-k)**2)
    return sosfilt(butter(2,[700,7000],'bp',fs=SR,output='sos'), x)*a*.5
def boom():
    n = int(1.0*SR); t = np.arange(n)/SR; f = 40+70*np.exp(-t*8)
    return np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-t/.4)*np.minimum(t/.003,1)
click = lambda: kit('switch')
# open
place(kit('snap'), B(-13), -10); place(kit('pop'), B(-12), -8); place(kit('tick'), B(-11), -10)
place(click(), 3.08, -6); place(kit('snap'), 3.2, -9); place(kit('star'), B(-8), -8)
place(kit('pop'), B(-7), -10)
for i in range(4): place(kit('tick'), B(-6)+i*.02, -12)
for i in range(4): place(kit('tick'), B(-5)+i*.02, -12)
place(kit('fill'), B(-4), -16)
place(click(), 7.5, -6); place(whoosh(.55), 7.5, -12); place(boom(), B(0), -6)
# glass
for i in range(5): place(kit('pop'), B(1)+i*.06, -13)
place(kit('snap'), B(2), -10); place(kit('pop'), B(3), -9)
place(click(), 10.26, -6); place(kit('counter')[:int(.25*SR)], 10.3, -14)
place(click(), 10.81, -6); place(kit('switch'), 11.0, -12)
for k in range(9): place(kit('tick'), 11.45+k*.11, -14)
place(kit('pop'), B(8), -9); place(kit('star'), B(9), -10)
place(click(), 13.58, -6); place(whoosh(.35), 13.45, -14); place(kit('chime'), B(11), -12)
# stage
place(whoosh(.3, False), B(12), -16); place(kit('snap'), B(13), -11); place(kit('pop'), B(14), -10); place(kit('pop'), B(15), -9)
place(kit('success'), B(16), -12); place(kit('tick'), 17.44, -12); place(kit('tick'), 17.84, -10); place(kit('snap'), 18.5, -9)
place(kit('success'), B(19), -12); place(kit('tick'), B(20), -12); place(click(), 19.65, -6)
# order pill
place(kit('pop'), 19.85, -9); place(kit('tick'), 20.25, -8)
place(kit('fill'), B(23)+.15, -13); place(kit('counter'), B(24), -16); place(kit('chime'), B(25)+.05, -14)
place(kit('switch'), B(26), -10); place(whoosh(1.2), B(26)+.3, -17)
place(kit('success'), B(29)+.2, -9); place(boom(), B(31), -9); place(whoosh(.3), B(31)-.05, -14)
# silent break: only the receipt clicks, quiet
for t in [26.1, 26.22, 26.4]: place(kit('tick'), t, -14)
place(kit('snap'), 26.88, -12)
# return
place(kit('pop'), 27.1, -11); place(kit('snap'), 27.29, -8); place(kit('chime'), 27.95, -10)
out = out/max(1, np.abs(out).max())*.9
sf.write('sfx/sfx_stem.wav', np.stack([out,out],1), SR); print('sfx ok')
