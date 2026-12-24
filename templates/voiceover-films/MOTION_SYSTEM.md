# GoOrderly · New Year 2027 campaign · motion system

One system for all 10 reels, so they read as one campaign. Code lives in `lib/`. Each reel folder (`reel01/`, `reel02/`, …) loads it.

## Canvas & safe zones (Instagram Reels, 1080×1920)
- Words and UI stay inside **x 84–996, y 220–1480**. Instagram's caption, username and buttons cover the bottom ~440 px and the right edge.
- Chrome (on every reel): "GoOrderly" top-left, "0N / 10" top-right, at y 236. Ink on white, white on black.

## Palette
- White `#FFFFFF`, ink `#0B0B0B`, orange `#FF4401`. Greys are tints of ink only (`#8C8C8C` labels, `#EBEBEB` hairlines).
- No gradients on backgrounds. Orange marks **one** idea per frame: a word, a digit, a live state.

## Type
- **Geist** (Vercel, SIL OFL) for everything. Display: 600 weight, tracking −3.5%. Labels: 500, +1.5 px.
- Headlines reveal word-by-word through a mask: rise + 6 px blur, `eox` easing, 0.09–0.14 s stagger.

## Easing & timing
- `eox` (expo-out) for every arrival. `eio` (cubic in-out) for camera moves and wipes. `sp` (spring, f 8, d 6.5) for UI pops: pills, badges.
- Arrival 0.6–0.8 s. Exit 0.25–0.35 s (blur up and out). Camera push 2–4% across a scene, never static.
- Every visual beat lands on a **WhisperX word timestamp** (`lib/wordsync.py` → `vo/words.json`), not on a guess.

## Signature moves
1. Black panel rises with rounding corners (scene cut, light → dark).
2. White circle opens (dark → light, "new chapter").
3. Digit roll with vertical motion blur (numbers, years, prices).
4. Real 3D device (`lib/device3d.js`: WebGL tablet/phone, studio-lit metal frame, glass reflections, floor shadow) carrying real product UI.
5. End card: logo spring, wordmark wipe, "The Restaurant, Rebuilt.", "1 · 1 · 2027" in orange.

## Render quality
- **True motion blur**: 8 sub-frames per frame, 180° shutter (`installMotionBlur(8)`).
- x264 CRF 15, slow, light film grain, bt709. Share copies at 2.6 Mbps.

## Sound
- `lib/sfx.py`: layered stereo SFX. `whoosh2` (swept band + resonant air + low body, moving L→R), `swish`, `click2` (transient + body + glass), `pop` (mallet notification), `impact2` (sub drop + crack + bloom), `riser2`, `tick2`, plus `room_ir` reverb.
- `smp()` loads real library sounds (Sonniss GDC 2026, royalty-free) once they're downloaded into `vendor/sonniss/`.
- Music bed: original synth score (audio.py) + an optional licensed music track ~12 dB under (MUSIC=... in tools/mix.py). Everything ducks 8.5 dB under the voiceover. Target −14 to −13 LUFS.

## Still to come
- Real product screen recordings and real restaurant footage (user supplying).
- three.js scenes, if its install gets allowed. The in-house WebGL device covers tablets and phones meanwhile.
