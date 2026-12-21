// Easing + helpers. Every frame is a pure function of t.
const clamp01 = x => Math.min(1, Math.max(0, x));
const lerp = (a, b, k) => a + (b - a) * k;
const easeOutCubic = x => 1 - Math.pow(1 - clamp01(x), 3);
const easeInOutCubic = x => { x = clamp01(x); return x < .5 ? 4*x*x*x : 1 - Math.pow(-2*x + 2, 3) / 2; };
const easeOutBack = (x, s = 1.06) => { x = clamp01(x); const c3 = s + 1; return 1 + c3*Math.pow(x-1,3) + s*Math.pow(x-1,2); };
// damped spring 0->1 (damping ratio 0.55, 11 rad/s), x in seconds
const spring = (x, k = 1) => {
  if (x <= 0) return 0; const z = 0.55, w = 11 * k, wd = w * Math.sqrt(1 - z*z), a = z * w;
  return 1 - Math.exp(-a*x) * (Math.cos(wd*x) + (a/wd) * Math.sin(wd*x));
};
// progress of segment [a,b] at time t, optionally eased
const seg = (t, a, b, ease = x => x) => ease(clamp01((t - a) / (b - a)));
// letter reveal: number of chars shown at t for text starting t0 at cps chars/sec
const revealChars = (text, t, t0, cps) => Math.max(0, Math.min(text.length, Math.floor((t - t0) * cps) + (t >= t0 ? 1 : 0)));
// piecewise keyframes with easeInOut: kf(t, [[t0,v0],[t1,v1],...])
const kf = (t, k, ease = easeInOutCubic) => {
  if (t <= k[0][0]) return k[0][1]; if (t >= k[k.length-1][0]) return k[k.length-1][1];
  for (let i = 0; i < k.length - 1; i++) if (t <= k[i+1][0]) return lerp(k[i][1], k[i+1][1], ease((t - k[i][0]) / (k[i+1][0] - k[i][0])));
};
