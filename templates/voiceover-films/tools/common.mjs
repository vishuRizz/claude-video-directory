// shared: open a film folder's film.html in headless Chrome at the canvas's own size
import puppeteer from 'puppeteer-core'; import fs from 'fs';
const CANDIDATES=[process.env.CHROME_PATH,'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
 '/usr/bin/google-chrome','/usr/bin/chromium','/usr/bin/chromium-browser','C:/Program Files/Google/Chrome/Application/chrome.exe'];
export async function openFilm(query=''){
  const exe=CANDIDATES.find(p=>p&&fs.existsSync(p)); if(!exe) throw new Error('Chrome not found: set CHROME_PATH');
  if(!fs.existsSync('film.html')) throw new Error('run this from a film folder (one with film.html)');
  const br=await puppeteer.launch({executablePath:exe,headless:true,args:['--font-render-hinting=none','--allow-file-access-from-files']});
  const pg=await br.newPage(); pg.on('pageerror',e=>console.log('ERR',e.message));
  const html=fs.readFileSync('film.html','utf8'); const m=html.match(/<canvas[^>]*width="(\d+)"[^>]*height="(\d+)"/);
  const W=m?+m[1]:1920, H=m?+m[2]:1080; await pg.setViewport({width:W,height:H});
  await pg.goto('file://'+process.cwd()+'/film.html'+query);
  await pg.evaluate(()=>window.fontsReady.then(()=>document.fonts.ready));
  return {br,pg,W,H};
}
