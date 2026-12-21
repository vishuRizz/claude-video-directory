import puppeteer from 'puppeteer-core';
const br=await puppeteer.launch({executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',headless:true});
const pg=await br.newPage(); await pg.setViewport({width:1440,height:900,deviceScaleFactor:1});
await pg.goto('https://entropiacity.com',{waitUntil:'networkidle2',timeout:60000});
for(let y=0;y<10000;y+=600){await pg.evaluate(y=>scrollTo(0,y),y);await new Promise(r=>setTimeout(r,250))}
const imgs=await pg.evaluate(()=>[...document.images].map(i=>({s:i.currentSrc||i.src,w:i.naturalWidth,h:i.naturalHeight,a:i.alt})).filter(i=>i.w>200));
console.log(imgs.map(i=>`${i.w}x${i.h} ${i.a.slice(0,50)} ${i.s.slice(0,140)}`).join('\n'));
await br.close();
