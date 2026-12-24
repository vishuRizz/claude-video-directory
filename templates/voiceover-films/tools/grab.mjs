// cd <film folder>; node ../tools/grab.mjs out.png t [x y w h]   one full-resolution frame, no motion blur, optional crop
import {openFilm} from './common.mjs';
const [,,out,t,...c]=process.argv;
const {br,pg,W,H}=await openFilm('?v=1');
const [x=0,y=0,w=W,h=H]=c.map(Number);
await pg.evaluate(t=>renderAt(t),+t); await pg.screenshot({path:out,clip:{x,y,width:w,height:h}}); await br.close(); console.log('frame',out);
