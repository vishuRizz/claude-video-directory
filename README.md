# claude-video-directory

Code-built motion-graphics videos (HTML canvas, rendered frame-by-frame with puppeteer-core + Chrome, encoded with ffmpeg).
Each template is a working project. To make a video for a new company: copy the closest template, swap the brand content, render.

| Template (`templates/`) | Format | Made for | Finished video (`videos/`) |
|---|---|---|---|
| `phone-chat-launch-16x9/<brand>` | 16:9, ~34 s | Goorderly, ScaleWithTech, Entropia City, Experience My India | yes |
| `launch-reel-9x16-goorderly` | 9:16 reel | Goorderly | yes |
| `entropia-reels-9x16` | 9:16, 3 variants (plain, premium, story) | Entropia City | yes |
| `one-take-square-1x1` | 1:1 one-take | Goorderly | yes |
| `result-reel-9x16-clat` | 9:16, 30 s result/achievement reel (v1, v2) | Achintya Gupta, AIR 2 CLAT 2027 | yes |
| `hook-numbers-reel-9x16` | 9:16, 20 s and 31 s, drops-fill-the-zero hook + numbers | Goorderly | yes |
| `personal-intro-silhouette-16x9` | 16:9, 11 s intro (silhouette, eye, word cycle) | MotionWithScale | yes |

`references/` holds the reference videos and spec pages the templates were modelled on.

## Render
```
npm i puppeteer-core            # in the template folder (node_modules is not committed)
node render.mjs film.html frames 0 <lastFrame> 30     # args differ slightly per template, see its render/still scripts
node still.mjs film.html 1.5 3.0                      # preview single frames
ffmpeg -framerate 30 -i frames/f%04d.jpg -i <audio> -c:v libx264 -crf 16 -pix_fmt yuv420p -c:a aac out.mp4
```
Chrome path used: `/Applications/Google Chrome.app/Contents/MacOS/Google Chrome`.

## Reusing for a new company
Brand text, colours, logo, numbers and copy are written directly in each template's `film.js` / `shots.js` / `chat.js` (not yet split into a `brand.json`). See `SKILL.md`.

## Not in this repo
- Music: no licensed tracks or generated audio stems. `make_sfx*.py` / `make_mix*.py` rebuild the sound effects and mix; bring your own music file.
- `node_modules`, rendered frames.

## Licensing notes
- The finished videos in `videos/` may contain commercial music (e.g. The Weeknd instrumental, a sped-up "supervillain" track) and the MotionWithScale video uses a reference video's audio. Keep this repo **private**; get licences before publishing any of them.
- `references/` contains other people's videos and audio, kept for study only. The silhouette in `personal-intro-silhouette-16x9/assets/guy` was cut from a reference video of a real person.
- Copy such as "10+ customers", "22%", `scalewith.tech`, and "Creative motion for startups" was supplied or invented for the original brands; replace it.
