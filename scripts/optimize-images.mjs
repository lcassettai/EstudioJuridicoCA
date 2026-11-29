import sharp from 'sharp';
import { readFile, writeFile, mkdir, stat } from 'node:fs/promises';
const cssPath='public/css/agency.css';
let css=await readFile(cssPath,'utf8');
await mkdir('public/img/optimized',{recursive:true});
const urls=[...new Set([...css.matchAll(/url\("\.\.\/img\/([^"\)]+)"\)/g)].map(m=>m[1]))];
let before=0,after=0;
for(const relative of urls){
 const input='public/img/'+relative;
 const output='public/img/optimized/'+relative.replaceAll('/','-').replace(/\.[^.]+$/,'.webp');
 const width=relative.startsWith('services/')?400:1600;
 await sharp(input).rotate().resize({width,withoutEnlargement:true}).webp({quality:82}).toFile(output);
 before+=(await stat(input)).size;after+=(await stat(output)).size;
 css=css.replaceAll('../img/'+relative,'../img/optimized/'+output.split('/').at(-1));
}
css=css.replace('animation-duration: 8s;','animation-duration: 0.3s;');
await writeFile(cssPath,css);
const files=['img/logos/logoPpalPc.png','img/logos/logoMenuPc.png','img/about/oficina3.jpeg','img/about/oficina5.jpg','img/espacio_legal.png'];
const dimensions={};for(const file of files){const m=await sharp('public/'+file).metadata();dimensions['/'+file]={width:m.width,height:m.height};}
await writeFile('scripts/image-dimensions.json',JSON.stringify(dimensions));
console.log(JSON.stringify({backgroundBytesBefore:before,backgroundBytesAfter:after}));
