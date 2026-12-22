#!/usr/bin/env node
// Generate a HyperFrames composition (index.html) from one of our templates.
//   node scripts/make-hf.mjs <templateDir> [--audio path/to/audio.wav]
//
// Our templates are pure functions of time: window.renderAt(t) paints frame t.
// HyperFrames seeks a *paused GSAP timeline* registered at
// window.__timelines[<composition-id>]. The adapter below registers one timeline
// with a single linear tween over a proxy whose setter calls renderAt(t), so
// seeking the timeline renders our frame. No template code changes.
//
// Output: <templateDir>/index.html  (generated, gitignored; run apply-brand first)
import fs from 'fs';
import path from 'path';

const args = process.argv.slice(2);
const dir = path.resolve(args[0] || '.');
const ai = args.indexOf('--audio');
const audio = ai >= 0 ? args[ai + 1] : null;

const tj = JSON.parse(fs.readFileSync(path.join(dir, 'template.json'), 'utf8'));
const entry = process.env.ENTRY || tj.entry;
const dur = +(process.env.DUR || tj.duration);
const { width: W, height: H, fps } = tj;
let html = fs.readFileSync(path.join(dir, entry), 'utf8');

const bodyOpen = html.match(/<body[^>]*>/i);
if (!bodyOpen) throw new Error(`${entry}: no <body>`);
const bodyStart = bodyOpen.index + bodyOpen[0].length;
const bodyEnd = html.lastIndexOf('</body>');
const before = html.slice(0, bodyStart);
// our canvases are intentional full-bleed art: tell HyperFrames' layout check so
const inner = html.slice(bodyStart, bodyEnd).replace(/<canvas(?![^>]*data-layout-allow-overflow)/g, '<canvas data-layout-allow-overflow');

const GSAP = 'https://cdn.jsdelivr.net/npm/gsap@3.14.2/dist/gsap.min.js';
const head = before.replace('</head>', `<script src="${GSAP}"></script>\n</head>`);

const audioTag = audio
  ? `\n<audio id="soundtrack" src="${audio}" data-start="0" data-duration="${dur}" data-track-index="2" data-volume="1"></audio>`
  : '';

const adapter = `<script>
/* HyperFrames adapter: drive window.renderAt(t) from a paused GSAP timeline. */
(function(){
  var root=document.getElementById('hf-root'), id=root.getAttribute('data-composition-id'), D=${dur};
  var proxy={_t:0};
  Object.defineProperty(proxy,'t',{get:function(){return this._t},set:function(v){this._t=v;if(window.renderAt)window.renderAt(v)}});
  var tl=gsap.timeline({paused:true});
  tl.to(proxy,{t:D,duration:D,ease:'none'},0);
  window.__timelines=window.__timelines||{};
  window.__timelines[id]=tl;
  // text measures differ until webfonts load: repaint the current frame once they do
  if(window.fontsReady)window.fontsReady.then(function(){window.renderAt(tl.time())});
  if(window.renderAt)window.renderAt(0);
})();
</script>`;

const out =
  head +
  `<div id="hf-root" data-composition-id="main" data-start="0" data-duration="${dur}" data-width="${W}" data-height="${H}" data-fps="${fps}" style="position:relative;width:${W}px;height:${H}px;overflow:hidden">\n` +
  inner +
  audioTag +
  `\n</div>\n` +
  adapter +
  `\n</body>\n</html>\n`;

fs.writeFileSync(path.join(dir, 'index.html'), out);
console.log(`hyperframes composition: ${path.join(dir, 'index.html')}  (${W}x${H} @${fps}, ${dur}s)`);
