import {readFileSync,writeFileSync,mkdirSync,existsSync,copyFileSync,readdirSync,unlinkSync} from 'node:fs';
import {dirname,join,resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {catalog,paths} from './content.mjs';
import {route} from './utilities/context.mjs';
import {render} from './pages/index.mjs';
import {discovery} from './seo/index.mjs';
const layers={
  css:'tokens typography base navigation hero gallery video sections animations responsive',
  js:'analytics consent navigation carousel artwork-detail gallery video main'
};
export function bundles(){
  const files={};
  for(const [ext,list] of Object.entries(layers)){
    const parts=list.split(' ').map(name=>readFileSync('assets/'+ext+'/'+name+'.'+ext,'utf8').trim());
    let code=parts.join('\n');
    if(ext==='js')code="(()=>{\n'use strict';\n"+code+"\n})();";
    files['assets/site.'+ext]=code+'\n';
  }
  return files;
}
export function generate(data){
  const pages=paths(data);
  const files={...bundles(),...discovery(data,pages)};
  for(const [slug,hi,a] of pages)files[route(slug,hi)+'index.html']=render(data,slug,hi,a);
  return files;
}
export function publicFiles(data){
  const media=new Set(['404.html','assets/icon.svg','assets/images/sujeet-kumar.webp','assets/images/desk.webp','assets/images/desk-small.webp']);
  for(const file of readdirSync('assets/fonts'))media.add('assets/fonts/'+file);
  for(const a of data.items){
    media.add('assets/images/'+a.image+'.webp');
    for(const suffix of ['-small','-thumb']){
      const file='assets/images/'+a.image+suffix+'.webp';
      if(existsSync(file))media.add(file);
    }
    if(a.video)media.add('assets/videos/'+a.video.file+'.mp4');
  }
  return media;
}
export function build(dest='.'){
  const data=catalog();
  const files=generate(data);
  const media=publicFiles(data);
  for(const [f,text] of Object.entries(files)){
    const path=join(dest,f);
    mkdirSync(dirname(path),{recursive:true});
    writeFileSync(path,text);
  }
  if(dest!=='.'){
    for(const f of media){
      const path=join(dest,f);
      mkdirSync(dirname(path),{recursive:true});
      copyFileSync(f,path);
    }
    for(const dir of ['assets/images','assets/videos']){
      if(!existsSync(join(dest,dir)))continue;
      for(const file of readdirSync(join(dest,dir))){
        const f=dir+'/'+file;
        if(!media.has(f)&&/^[a-z0-9-]+\.(webp|mp4)$/.test(file))unlinkSync(join(dest,f));
      }
    }
  }
  for(const a of data.records.filter(a=>a.archived||a.category==='video')){
    for(const lang of ['','hi/']){
      const f=join(dest,lang,'artwork',a.id,'index.html');
      if(existsSync(f)&&readFileSync(f,'utf8').includes('data-artwork="'+a.id+'"'))unlinkSync(f);
    }
  }
  console.log('Built '+paths(data).length+' pages in '+resolve(dest));
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href)build(process.argv.includes('--dist')?'dist':'.');
