import numpy as np, soundfile as sf
from scipy.signal import butter, sosfilt
SR, DUR = 48000, 16.6
rng = np.random.default_rng(11); out = np.zeros(int(DUR * SR))
BEAT, B0 = 0.5525, 8.06; bt = lambda k: B0 + BEAT * k
def env(n, a, d): t = np.arange(n) / SR; return np.minimum(t / a, 1) * np.exp(-t / d)
def bp(x, lo, hi): return sosfilt(butter(2, [lo, hi], 'bp', fs=SR, output='sos'), x)
def place(x, t, db=0):
    i = int(t * SR); x = x * 10 ** (db / 20); n = min(len(x), len(out) - i)
    if n > 0: out[i:i+n] += x[:n]
def thud():
    n = int(.4 * SR); t = np.arange(n) / SR; f = 45 + 90 * np.exp(-t * 18)
    x = np.sin(2*np.pi*np.cumsum(f)/SR) * env(n, .002, .11) + 0.5 * rng.standard_normal(n) * env(n, .0005, .012)
    return sosfilt(butter(2, 3500, 'lp', fs=SR, output='sos'), x)
def whoosh(d, up=True):
    n = int(d * SR); x = rng.standard_normal(n); t = np.linspace(0, 1, n); a = np.sin(np.pi * t) ** 2
    out_ = np.zeros(n); seg_ = n // 6
    for k in range(6):
        c = 500 * (1 + k * 1.2) if up else 500 * (1 + (5 - k) * 1.2); out_[k*seg_:(k+1)*seg_] = bp(x[k*seg_:(k+1)*seg_] if False else x, c, c * 1.8)[k*seg_:(k+1)*seg_]
    return out_ * a * 0.6
def tick(p=1.0):
    n = int(.03 * SR); t = np.arange(n) / SR
    return 0.55 * np.sin(2*np.pi*1500*p*t) * env(n, .0005, .006) + 0.1 * rng.standard_normal(n) * env(n, .0003, .004)
def click():
    n = int(.04 * SR); t = np.arange(n) / SR; x = rng.standard_normal(n) * env(n, .0004, .006) + .5*np.sin(2*np.pi*(1800+rng.uniform(-300,300))*t)*env(n,.0003,.004)
    return sosfilt(butter(2, 800, 'hp', fs=SR, output='sos'), x) * .8
def pop():
    n = int(.12 * SR); t = np.arange(n) / SR; return .5*np.sin(2*np.pi*np.cumsum(700-4000*t)/SR)*env(n,.001,.03)
def letters(n, t0, T): return [t0 + i * T / n for i in range(n)]
# slams
for t, amp, col, a in [(1.98,14,1,1),(3.09,16,1,1),(6.40,10,1,1),(8.06,26,1,1),(8.61,26,1,1),(9.17,26,1,1),(9.72,26,1,1),(10.28,22,1,1),(10.83,22,1,1),(11.37,20,1,1),(11.65,14,1,1),(11.93,18,1,1),(13.03,24,1,1),(13.59,14,1,1),(14.14,10,1,1)]:
    place(thud(), t, -3 if t < 8 else -9 if amp >= 20 else -11)
place(whoosh(.38, True), 3.09 - .02, -14); place(whoosh(.38, True), 4.74 - .02, -14)
for a, b, step, up in [(0.33, 1.5, .04, True), (1.98, 2.62, .05, False), (12.48, 13.0, .04, False)]:
    ts = np.arange(a, b, step)
    for k, t in enumerate(ts): place(tick(0.8 + 0.7 * (k / len(ts) if up else 1 - k / len(ts))), t, -12)
for n, t0, T in [(22, .15, .7), (11, 3.64, .35), (12, 4.18, .4), (7, 4.74, .3), (12, 5.29, .3), (9, 5.84, .3), (9, bt(10) + .2, .4), (12, bt(12), .4)]:
    for t in letters(n, t0, T): place(click(), t, -14)
place(pop(), bt(10), -9); place(pop(), bt(11), -9)
out = out / max(1, np.abs(out).max()) * 0.9
sf.write('sfx/sfx_stem.wav', np.stack([out, out], 1), SR); print('ok')
