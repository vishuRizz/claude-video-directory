import puppeteer from 'puppeteer-core';
const [,, html, ...ts] = process.argv;
const br = await puppeteer.launch({executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', headless:true, args:['--font-render-hinting=none','--allow-file-access-from-files']});
const pg = await br.newPage(); await pg.setViewport({width:1920,height:1080});
pg.on('pageerror',e=>console.log('ERR',e.message)); pg.on('console',m=>console.log('LOG',m.text()));
await pg.goto('file://'+process.cwd()+'/'+html); await pg.evaluate(()=>window.fontsReady.then(()=>document.fonts.ready));
await pg.evaluate(()=>Promise.all([...document.images].map(i=>i.complete||new Promise(r=>i.onload=r))));
for (const t of ts){ await pg.evaluate(t=>{renderAt(t);return Promise.all([...document.images].map(i=>i.decode().catch(()=>0)))}, +t);
  await pg.screenshot({path:`out/st_${t}.jpg`,type:'jpeg',quality:88}); }
await br.close();
