# claude-video-directory

A library of motion-graphics video templates that Claude can turn into a branded video for any company.
Install it as a Claude plugin/skill, say "make a launch video for my company", pick a template, answer a few questions, get an MP4.

## Layout
```
.claude-plugin/plugin.json      plugin manifest
skills/make-brand-video/        the skill Claude follows (SKILL.md)
templates/<id>[/<brand>]/       one runnable project per template + template.json
scripts/make-video.sh           render any template (4 parallel workers -> ffmpeg -> mp4)
scripts/render.mjs              frame renderer (puppeteer-core + Chrome)
scripts/release.sh              builds dist/ = the sellable bundle (see below)
CLAUDE.md                       the playbook Claude follows (workflow, style rules, engine)
SETUP.md                        one-time machine setup
templates/voiceover-films/      the current house style: shared engine (lib/, tools/) + 5 voiceover films
internal/                       OWNER ONLY: reference videos, demo renders with licensed music. Never shipped.
```

## Templates
| id | Format | Length | Brand input | Status |
|---|---|---|---|---|
| personal-intro-silhouette-16x9 | 16:9 | 11 s | `brand.json` | review: replace silhouette in `assets/guy` |
| launch-reel-9x16 | 9:16 | 16.6 s | `brand.json` | sellable |
| hook-numbers-reel-9x16 | 9:16 | 31 s | `brand.json` | sellable (food art is MIT, keep its LICENSE) |
| phone-chat-launch-16x9 (4 example brands) | 16:9 | 33.7 s | script (chat.js, shots.js) | sellable |
| story-reels-9x16 (3 variants) | 9:16 | 16-18 s | script | review: check `assets/` |
| one-take-square-1x1 | 1:1, 60 fps | 30 s | script | review |
| result-reel-9x16 | 9:16 | 30 s | script | NOT sellable: real student's photos |
| voiceover-films (5 films) | 16:9 and 9:16 | 20-39 s | script + voiceover | NOT sellable as-is: GoOrderly examples, Unsplash photos, names a competitor. The method to learn from. |

`brand.json` templates: edit one file, nothing else. Each `brand.json` was checked by re-rendering the original brand and comparing it to the original video (differences were video-compression noise only), and by rendering a different brand.
`script` templates: Claude copies the closest example brand and rewrites its story.

`template.json → sellable` is `true`, `"review"` or `false`. `scripts/release.sh` ships only `true` (add `INCLUDE_REVIEW=1` once the notes are resolved).

## Use
Needs Node 18+, Chrome, ffmpeg. `npm i`, then `scripts/make-video.sh templates/<id> out.mp4 [music.mp3]`. Normally Claude does this via the skill.

## HyperFrames compatibility
Each template's `renderAt(t)` page can be wrapped as a [HyperFrames](https://github.com/heygen-com/hyperframes) composition with `node scripts/make-hf.mjs templates/<id>`, then rendered with `npx hyperframes render`.

Verified (hyperframes 0.10.59, Node 24, GSAP 3.14.2 from jsdelivr): `hyperframes lint` reports 0 errors and 0 warnings, and `hyperframes render` produces the expected size, fps and duration for the personal intro, the launch reel, the hook reel and the MotionWithScale phone-chat launch film. Rendered frames match our own renderer to within video-compression noise (mean difference about 1-3 out of 255).

Notes:
- `hyperframes check` flags `content_overlap` / `text_occluded` on the kinetic-type scenes (letters slide under masks by design). These are false positives for our templates; `lint` and `render` are the checks that matter.
- Renders need network for GSAP (CDN) unless you vendor it, Node 22.19+, ffmpeg, and at least 1 GB of free disk (HyperFrames refuses to render below that).
- Audio is not part of the composition unless you pass `--audio file.wav` to `make-hf.mjs`.
- Not tested: the entropia reels, one-take and CLAT templates (same adapter, but not rendered yet).

## Before selling
1. Never sell this repo directly. Run `scripts/release.sh` and publish `dist/` (it excludes `internal/`, all mp4/audio).
2. Resolve each "review" note, replace the result-reel photos, and replace `LICENSE-PRODUCT.md` with real terms.
3. The git history of this repo still contains third-party videos and audio. Publish `dist/` as a fresh repo or archive, never this history.
4. Make new demo videos with royalty-free music for the sales page. The ones in `internal/demos` use commercial tracks.
5. Bundled: Inter font (SIL OFL), Fluent 3D emoji avatars (MIT, Microsoft; add their notice to the product).
6. Still to convert to `brand.json`: phone-chat (4 bespoke stories), story reels, one-take, result reel.
