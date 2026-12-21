import numpy as np, soundfile as sf
from scipy.signal import butter, sosfilt
SR, DUR = 48000, 30.0; out = np.zeros(int(DUR*SR)); rng = np.random.default_rng(11)
B = lambda k: 8.05 + 0.5525*k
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
# build
place(kit('pop'), .38, -10); place(kit('pop'), 1.28, -9); place(kit('snap'), 2.5, -10)
place(whoosh(4.4), 2.9, -14)
# rank counter ticks (same curve as film.js)
rank = lambda t: max(3, round(np.exp(np.log(50000)+(np.log(3)-np.log(50000))*(1-(1-min(1,max(0,(t-2.9)/4.4)))**2.2))))
last, lt = None, -1
for t in np.arange(2.9, 7.3, 1/240):
    v = rank(t)
    if v != last and t-lt >= .045: place(kit('tick'), t, -13 + 4*(t-2.9)/4.4); lt = t
    last = v
# drop
place(boom(), 8.05, -3); place(kit('snap'), 8.05, -6); place(kit('star'), 8.08, -12)
place(whoosh(.4), 8.6, -14); place(kit('pop'), B(1), -9); place(kit('pop'), B(2), -9); place(kit('tick'), B(3), -9); place(kit('snap'), B(3)+.05, -12)
place(whoosh(.5, False), 10.5, -14); place(kit('snap'), B(5), -8); place(kit('pop'), B(6), -9); place(kit('success'), B(7), -10)
place(whoosh(.35), B(11)-.05, -13); place(kit('snap'), B(11), -9); place(kit('pop'), B(12), -10); place(kit('fill'), B(12)+.1, -16)
place(kit('tick'), B(15), -11); place(kit('pop'), B(16), -9); place(kit('chime'), B(17), -12)
place(kit('snap'), B(20), -7); place(kit('snap'), B(22), -7); place(kit('snap'), B(24), -9)
for i in range(3): place(kit('tick'), B(24)+.35+i*.18, -12)
place(whoosh(.5), B(26)-.4, -15); place(boom(), B(26), -8); place(kit('snap'), B(26), -6)
place(kit('pop'), B(27), -9); place(kit('snap'), B(29), -7)
for i in range(8): place(kit('tick'), B(29)+i*.045, -14)
place(boom(), B(31), -4); place(whoosh(.3), B(31)-.05, -13); place(kit('success'), B(31)+.05, -12)
# quiet
place(kit('chime'), 25.95, -12); place(kit('tick'), 26.4, -16)
# return
place(kit('snap'), 27.29, -7); place(boom(), 27.29, -9); place(kit('pop'), 27.4, -11); place(kit('success'), 27.95, -11)
out = out/max(1, np.abs(out).max())*.9
sf.write('sfx/sfx_stem.wav', np.stack([out,out],1), SR); print('sfx ok')
