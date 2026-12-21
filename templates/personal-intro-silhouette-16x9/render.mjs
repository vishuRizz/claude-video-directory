import puppeteer from 'puppeteer-core'; import fs from 'fs';
const [,, html, dir, a, b, fps='60'] = process.argv; fs.mkdirSync(dir,{recursive:true});
const br = await puppeteer.launch({executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', headless:true, args:['--font-render-hinting=none','--allow-file-access-from-files']});
const pg = await br.newPage(); await pg.setViewport({width:1920,height:1080});
pg.on('pageerror',e=>console.log('ERR',e.message));
await pg.goto('file://'+process.cwd()+'/'+html); await pg.evaluate(()=>window.fontsReady.then(()=>document.fonts.ready));
await pg.evaluate(()=>Promise.all([...document.images].map(i=>i.complete||new Promise(r=>i.onload=r))));
for (let f=+a; f<=+b; f++){
  await pg.evaluate(t=>{renderAt(t);return Promise.all([...document.images].map(i=>i.decode().catch(()=>0)))}, f/+fps);
  await pg.screenshot({path:`${dir}/f${String(f).padStart(4,'0')}.jpg`,type:'jpeg',quality:93});
}
await br.close();
