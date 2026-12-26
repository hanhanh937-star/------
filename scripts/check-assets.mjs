import { existsSync } from 'node:fs';
import { projects } from '../src/projects.js';
const paths=new Set(['/media/ai/home-motion.mp4','/media/covers/home-echo.png']);
for(const p of projects){
  paths.add(p.cover);
  for(const w of p.works){paths.add(w.src);if(w.poster)paths.add(w.poster);}
}
const missing=[...paths].filter(p=>!existsSync('public'+p));
if(missing.length){console.error('Missing assets:',missing);process.exitCode=1;}
else console.log(`${projects.length} projects, ${paths.size} local assets found.`);
