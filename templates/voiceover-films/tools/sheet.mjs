// cd <film folder>; node ../tools/sheet.mjs out.png t1 t2 ...   contact sheet of chosen times (V=1 skips motion blur)
import fs from 'fs'; import {openFilm} from './common.mjs';
const [,, out, ...ts]=process.argv;
const {br,pg,W,H}=await openFilm(process.env.V?'?v='+process.env.V:'');
const imgs=[]; for(const t of ts){await pg.evaluate(t=>renderAt(t),+t); imgs.push((await pg.screenshot({type:'jpeg',quality:80})).toString('base64'));}
const cw=W>H?480:270, ch=Math.round(cw*H/W), cols=Math.min(ts.length,W>H?4:6);
const p2=await br.newPage(); await p2.setViewport({width:cw*cols,height:ch*Math.ceil(ts.length/cols)});
await p2.setContent(`<body style="margin:0;display:flex;flex-wrap:wrap;width:${cw*cols}px;background:#444">${imgs.map(i=>`<img style="width:${cw}px;height:${ch}px" src="data:image/jpeg;base64,${i}">`).join('')}</body>`);
fs.writeFileSync(out,await p2.screenshot({type:'png'})); await br.close(); console.log('sheet',out);
