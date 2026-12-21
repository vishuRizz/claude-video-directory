import puppeteer from 'puppeteer-core';
const CHROME='/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const br=await puppeteer.launch({executablePath:CHROME,headless:true});
const pg=await br.newPage(); await pg.setViewport({width:1440,height:900,deviceScaleFactor:1.5});
await pg.goto('https://entropiacity.com',{waitUntil:'networkidle2',timeout:60000}); await new Promise(r=>setTimeout(r,2500));
const H=await pg.evaluate(()=>document.documentElement.scrollHeight); console.log('height',H);
for(let i=0;i<8;i++){ await pg.evaluate(y=>window.scrollTo(0,y),i*900); await new Promise(r=>setTimeout(r,900)); await pg.screenshot({path:`shots/home_${i}.jpg`,type:'jpeg',quality:90}); }
const links=await pg.evaluate(()=>[...document.querySelectorAll('a')].map(a=>a.href).filter(h=>h.includes('entropiacity')).slice(0,40)); console.log([...new Set(links)].join('\n'));
await br.close();
