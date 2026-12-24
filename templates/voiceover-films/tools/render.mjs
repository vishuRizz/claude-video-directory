// cd <film folder>; node ../tools/render.mjs <out.mp4> [startFrame endFrame] [audio.wav]
// Pipes frames straight into ffmpeg (nothing written to disk). V=<n> overrides motion-blur sub-frames (V=1 = off, fast draft).
import {spawn} from 'child_process'; import {openFilm} from './common.mjs';
const [,, out, a='0', b='-1', audio] = process.argv; const FPS=30;
if(!out){console.log('usage: node ../tools/render.mjs out.mp4 [startFrame endFrame] [audio.wav]');process.exit(1)}
const {br,pg}=await openFilm(process.env.V?'?v='+process.env.V:'');
const dur=await pg.evaluate(()=>window.DUR); const last=+b<0?Math.round(dur*FPS)-1:+b;
const args=['-y','-v','error','-f','image2pipe','-framerate',String(FPS),'-i','-'];
if(audio) args.push('-i',audio);
args.push('-vf','noise=alls=3:allf=t,scale=out_color_matrix=bt709:out_range=tv,format=yuv420p','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-color_range','tv','-c:v','libx264','-crf','15','-preset','slow');
if(audio) args.push('-c:a','aac','-b:a','256k','-shortest'); args.push('-movflags','+faststart',out);
const ff=spawn('ffmpeg',args,{stdio:['pipe','inherit','inherit']});
for(let f=+a;f<=last;f++){
  await pg.evaluate(t=>renderAt(t),f/FPS);
  const buf=await pg.screenshot({type:'jpeg',quality:94});
  if(!ff.stdin.write(buf)) await new Promise(r=>ff.stdin.once('drain',r));
  if(f%60===0) process.stdout.write(`\r${f}/${last}`);
}
ff.stdin.end(); await new Promise(r=>ff.on('close',r)); await br.close(); console.log('\ndone',out);
