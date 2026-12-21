# Synthesised sound effects (generated here, so no third-party licence). Fixed seed.
import numpy as np, soundfile as sf
from scipy.signal import butter, sosfilt
SR, DUR = 48000, 33.733
rng = np.random.default_rng(7)
def hp(x, f): return sosfilt(butter(2, f, 'hp', fs=SR, output='sos'), x)
def env(n, a, d): t = np.arange(n) / SR; return np.minimum(t / a, 1) * np.exp(-t / d)
def click(var):
    n = int(0.05 * SR); x = rng.standard_normal(n) * env(n, 0.0004, 0.006)
    t = np.arange(n) / SR; x += 0.6 * np.sin(2*np.pi*(1800 + 600*var)*t) * env(n, 0.0003, 0.004)
    return hp(x, 800) * 0.8
def send():
    n = int(0.5 * SR); t = np.arange(n) / SR; x = click(0)[:int(.05*SR)]; x = np.pad(x, (0, n - len(x)))
    for i, f in enumerate([1568, 2093, 2637]): x += 0.18 * np.sin(2*np.pi*f*t) * env(n, 0.004, 0.12) * (t > 0.02 * (i+1))
    return x
def ding():
    n = int(1.2 * SR); t = np.arange(n) / SR
    return sum(a * np.sin(2*np.pi*f*t) * env(n, 0.002, d) for a, f, d in [(.5, 1318, .35), (.25, 2637, .18), (.12, 3951, .1)])
def pop():
    n = int(0.12 * SR); t = np.arange(n) / SR; f = 700 - 4000 * t
    return 0.5 * np.sin(2*np.pi*np.cumsum(f)/SR) * env(n, 0.001, 0.03)
out = np.zeros(int(DUR * SR))
def place(x, t, db=0):
    i = int(t * SR); x = x * 10 ** (db / 20); out[i:i+len(x)] += x[:len(out)-i]
def letters(n, t0, T): return [t0 + i * T / n for i in range(n)]
typing = letters(11, 8.0, .47) + letters(13, 9.10, .37) + letters(10, 20.12, .44) + letters(13, 30.6, .4)
msg = "Let\u2019s go! Book a call"; typing += [5.05 + i * (5.78 - 5.05) / len(msg) for i in range(len(msg))]
for t in typing: place(click(rng.uniform(-1, 1)) * (1 + 0.03 * rng.uniform(-1, 1)), t, rng.uniform(-2, 2) - 8)
for t in (5.85, 16.633): place(send(), t, -5)
place(ding(), 14.235, -6)
for t in (0.12, 0.97, 1.87, 2.72, 3.58, 4.88, 6.95, 15.367, 22.233): place(pop(), t, -10)
out = out / max(1, np.abs(out).max()) * 0.9
sf.write('sfx/sfx_stem.wav', np.stack([out, out], 1), SR)
print('typing clicks', len(typing), 'saved sfx/sfx_stem.wav')
