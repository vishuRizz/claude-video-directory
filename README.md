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
internal/                       OWNER ONLY: reference videos, demo renders with licensed music. Never shipped.
```

## Templates
| id | Format | Length | Status |
|---|---|---|---|
| phone-chat-launch-16x9 (4 example brands) | 16:9 | 33.7 s | sellable |
| launch-reel-9x16 | 9:16 | 16.6 s | sellable |
| story-reels-9x16 (3 variants) | 9:16 | 16-18 s | review: check `assets/` |
| one-take-square-1x1 | 1:1, 60 fps | 30 s | review: food imagery licence |
| hook-numbers-reel-9x16 | 9:16 | 31 s | review: food imagery licence |
| personal-intro-silhouette-16x9 | 16:9 | 11 s | review: replace silhouette in `assets/guy` |
| result-reel-9x16 | 9:16 | 30 s | NOT sellable: contains a real student's photos; needs placeholder art |

`template.json → sellable` is `true`, `"review"` or `false`. `scripts/release.sh` ships only `true` (add `INCLUDE_REVIEW=1` once the notes are resolved).

## Use
Needs Node 18+, Chrome, ffmpeg. `npm i`, then `scripts/make-video.sh templates/<id> out.mp4 [music.mp3]`. Normally Claude does this via the skill.

## Before selling
1. Never sell this repo directly. Run `scripts/release.sh` and publish `dist/` (it excludes `internal/`, all mp4/audio).
2. Resolve each "review" note, replace the result-reel photos, and replace `LICENSE-PRODUCT.md` with real terms.
3. The git history of this repo still contains third-party videos and audio. Publish `dist/` as a fresh repo or archive, never this history.
4. Make new demo videos with royalty-free music for the sales page. The ones in `internal/demos` use commercial tracks.
5. Bundled: Inter font (SIL OFL), Fluent 3D emoji avatars (MIT, Microsoft; add their notice to the product).
6. Brand copy is still edited in each template's JS by Claude (guided by `swap` in template.json), not yet a `brand.json`.
