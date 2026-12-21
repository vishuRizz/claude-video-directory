// Usage: node render.mjs <html> <width> <height> <fps> <startFrame> <endFrame> <outDir>
// Every template exposes window.renderAt(t) (pure function of seconds) and optionally window.fontsReady.
import puppeteer from 'puppeteer-core';
import fs from 'fs';
import path from 'path';
const CHROME = process.env.CHROME_PATH || [
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome', '/usr/bin/chromium', '/usr/bin/chromium-browser',
  'C:/Program Files/Google/Chrome/Application/chrome.exe'].find(p => fs.existsSync(p));
if (!CHROME) { console.error('Chrome not found: set CHROME_PATH'); process.exit(1); }
const [,, html, w, h, fps, a, b, dir] = process.argv;
fs.mkdirSync(dir, { recursive: true });
const br = await puppeteer.launch({ executablePath: CHROME, headless: true, args: ['--font-render-hinting=none', '--allow-file-access-from-files'] });
const pg = await br.newPage(); await pg.setViewport({ width: +w, height: +h });
await pg.goto('file://' + path.resolve(html));
await pg.evaluate(() => (window.fontsReady || Promise.resolve()).then(() => document.fonts.ready));
await pg.evaluate(() => Promise.all([...document.images].map(i => i.complete || new Promise(r => i.onload = r))));
for (let f = +a; f <= +b; f++) {
  await pg.evaluate(t => { renderAt(t); return Promise.all([...document.images].map(i => i.decode().catch(() => 0))); }, f / +fps);
  await pg.screenshot({ path: `${dir}/f${String(f).padStart(4, '0')}.jpg`, type: 'jpeg', quality: 95 });
}
await br.close();
