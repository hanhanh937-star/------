import {readdirSync, readFileSync, statSync, existsSync} from 'node:fs';
import {join} from 'node:path';
import {gzipSync} from 'node:zlib';
function files(dir){return readdirSync(dir,{withFileTypes:true}).flatMap(e=>e.isDirectory()?files(join(dir,e.name)):[join(dir,e.name)]);}
const size=p=>statSync(p).size;
const assets=files('public/media');
const videos=files('public/media/ai').filter(p=>p.endsWith('.mp4')).map(p=>{
  const original=join('.media-originals',p.replace(/^public[\\/]+media[\\/]+/,''));
  return {file:p.split(/[\\/]/).pop(),webBytes:size(p),originalBytes:existsSync(original)?size(original):size(p)};
});
const bundles=files('dist/assets').filter(p=>/\.(js|css)$/.test(p)).map(p=>({file:p.split(/[\\/]/).pop(),bytes:size(p),gzipBytes:gzipSync(readFileSync(p)).length}));
console.log(JSON.stringify({publicMediaBytes:assets.reduce((n,p)=>n+size(p),0),heroPosterBytes:size('public/media/covers/home-echo.png'),heroVideoBytes:size('public/media/ai/home-motion.mp4'),videos,bundles},null,2));
