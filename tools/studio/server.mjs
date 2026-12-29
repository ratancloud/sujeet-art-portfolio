import http from 'node:http';
import fs from 'node:fs';
import {join,extname} from 'node:path';
import {randomUUID} from 'node:crypto';
import {build,publicFiles} from '../build.mjs';
import {loadData,validate} from '../utilities/data.mjs';
import {render} from '../pages/index.mjs';
import {route,artPath} from '../utilities/context.mjs';
import {paths} from '../content.mjs';
const port=Number(process.env.STUDIO_PORT||4173);
const origin='http://127.0.0.1:'+port;
const mime={'.js':'text/javascript','.css':'text/css','.html':'text/html; charset=utf-8','.svg':'image/svg+xml','.woff2':'font/woff2','.webp':'image/webp','.mp4':'video/mp4','.txt':'text/plain','.xml':'application/xml'};
const limit=72*1024*1024;
const ensure=(ok,message)=>{if(!ok)throw Error(message);};
const json=(res,data)=>{res.setHeader('Content-Type','application/json');res.end(JSON.stringify(data));};

function serve(req,res,path){
  const data=validate(loadData());
  const files=publicFiles(data);
  for(const slug of ['robots.txt','sitemap.xml','assets/site.css','assets/site.js'])files.add(slug);
  for(const [slug,hi] of paths(data))files.add(route(slug,hi)+'index.html');
  for(const a of data.records){
    files.add('assets/images/'+a.image+'.webp');
    if(a.video)files.add('assets/videos/'+a.video.file+'.mp4');
  }
  const name=(!path||path.endsWith('/'))?path+'index.html':path;
  if(!files.has(name)&&!['tools/studio/index.html','tools/studio/editor.js','tools/studio/editor.css'].includes(name)){
    res.statusCode=404;
    return res.end('Page not found');
  }
  const size=fs.statSync(name).size;
  res.setHeader('Content-Type',mime[extname(name)]||'application/octet-stream');
  res.setHeader('Accept-Ranges','bytes');
  let start=0,end=size-1;
  const range=req.headers.range?.match(/^bytes=(\d+)-(\d*)$/);
  if(range){
    start=Number(range[1]);
    end=range[2]?Math.min(Number(range[2]),end):end;
    if(start>end){res.writeHead(416);return res.end();}
    res.statusCode=206;
    res.setHeader('Content-Range',`bytes ${start}-${end}/${size}`);
  }
  res.setHeader('Content-Length',end-start+1);
  fs.createReadStream(name,{start,end}).on('error',()=>res.destroy()).pipe(res);
}

async function parse(req){
  ensure(req.headers.origin===origin&&req.headers['x-studio']==='local','Open the editor on localhost.');
  ensure(Number(req.headers['content-length'])<=limit,'Combined upload exceeds 72 MB.');
  const chunks=[];
  let bytes=0;
  for await(const chunk of req){
    bytes+=chunk.length;
    ensure(bytes<=limit,'Upload too large.');
    chunks.push(chunk);
  }
  return new Response(Buffer.concat(chunks),{headers:{'Content-Type':req.headers['content-type']}}).formData();
}
async function upload(form,name,max){
  const file=form.get(name);
  ensure(file?.size>0&&file.size<=max*1024*1024,'Invalid '+name+' size.');
  const buf=Buffer.from(await file.arrayBuffer());
  if(name==='video')ensure(buf.toString('ascii',4,8)==='ftyp'&&file.type==='video/mp4','Expected an MP4 file.');
  else ensure(buf.toString('ascii',0,4)==='RIFF'&&buf.toString('ascii',8,12)==='WEBP','Expected WebP output.');
  return buf;
}
async function change(form,preview){
  const data=loadData();
  const a=JSON.parse(form.get('record'));
  const old=data.records.find(w=>w.id===a.id);
  ensure(form.get('new')==='yes'?!old:!!old,'Artwork ID already taken or no longer available.');
  ensure(typeof a.id==='string'&&/^[a-z0-9]+(-[a-z0-9]+)*$/.test(a.id)&&a.id.length<=72,'Use a short lowercase ID with hyphens.');
  const token=a.id+'-'+randomUUID().slice(0,8);
  const pending=new Map();
  if(form.has('image')){
    a.image=token;
    pending.set('assets/images/'+token+'.webp',await upload(form,'image',10));
    pending.set('assets/images/'+token+'-small.webp',await upload(form,'thumb',3));
    pending.set('assets/images/'+token+'-thumb.webp',await upload(form,'tiny',1));
  }else{
    ensure(old,'Choose an image.');
    a.image=old.image;a.width=old.width;a.height=old.height;
  }
  if(a.video){
    if(form.has('video')||preview&&a.video.file==='draft'){
      a.video.file=token;
      pending.set('assets/videos/'+token+'.mp4',preview?null:await upload(form,'video',60));
    }else{
      ensure(old?.video,'Choose an MP4.');
      a.video.file=old.video.file;
    }
  }
  const changed={...data,records:[...data.records.filter(w=>w.id!==a.id),a]};
  if(preview)a.archived=false;
  const next=validate(changed,pending);
  if(preview){
    if(a.category!=='video')next.slides=[a];
    const page=render(next,'',form.get('lang')==='hi');
    return {html:page.replace('<head>','<head><base href="/">').replaceAll('../assets/','/assets/'),image:token};
  }
  const recordFile=join('content/artworks',a.id+'.json');
  const original=old&&fs.readFileSync(recordFile);
  // Validate the entire catalogue before writing anything. Existing media stays intact.
  const written=[];
  try{
    for(const [path,buf] of pending){fs.writeFileSync(path,buf,{flag:'wx'});written.push(path);}
    fs.writeFileSync(recordFile,JSON.stringify(a,null,2)+'\n');
    build();
  }catch(error){
    if(original)fs.writeFileSync(recordFile,original);
    else if(fs.existsSync(recordFile))fs.unlinkSync(recordFile);
    for(const file of written)fs.unlinkSync(file);
    build();
    throw error;
  }
  return {id:a.id,url:a.archived?null:a.category==='video'?'/#studio':'/'+artPath(a)+'/'};
}

const server=http.createServer(async(req,res)=>{
  res.setHeader('X-Content-Type-Options','nosniff');
  res.setHeader('Cache-Control','no-store');
  res.setHeader('X-Frame-Options','SAMEORIGIN');
  try{
    if(req.headers.host!=='127.0.0.1:'+port){res.writeHead(403);return res.end();}
    const path=new URL(req.url,origin).pathname.slice(1);
    if(req.method==='GET'&&path==='api/catalog'){
      const {records,settings}=loadData();
      return json(res,{records:records.sort((a,b)=>a.order-b.order),categories:settings.categories});
    }
    if(req.method==='POST'&&['api/preview','api/save'].includes(path)){
      const form=await parse(req);
      return json(res,await change(form,path==='api/preview'));
    }
    if(req.method!=='GET'&&req.method!=='HEAD'){res.writeHead(405);return res.end();}
    serve(req,res,path);
  }catch(e){res.statusCode=400;json(res,{error:e.message});}
});
server.listen(port,'127.0.0.1',()=>console.log('Sujeet Arts Studio  '+origin+'/tools/studio/'));
