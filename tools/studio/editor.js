'use strict';
const $=id=>document.getElementById(id);
const form=$('editor'), frame=document.querySelector('iframe');
const fields={title:'Title',description:'Artwork description',subtitle:'Commission invitation',alt:'Image description for accessibility',medium:'Medium'};
const make=tag=>document.createElement(tag);
let records=[],current,imageFiles,videoFile,dirty=false,busy=false;
let objectURL,photoURL;
function message(text,error=false){
  $('note').textContent=text;
  $('note').classList.toggle('error',error);
  $('status').textContent=error?text:'';
}
function lock(active){
  busy=active;
  for(const id of ['new','save','archive','preview','image','video','clearVideo'])$(id).disabled=active;
}
function input(parent,label,node){
  const wrap=make('label');
  wrap.textContent=label;
  wrap.append(node);parent.append(wrap);
}
for(const [key,name] of Object.entries(fields)){
  ['English','हिन्दी'].forEach((language,index)=>{
    const el=make(['description','alt','subtitle'].includes(key)?'textarea':'input');
    el.id=key+index;el.required=key!=='medium';el.maxLength=key==='title'?70:400;
    el.rows=3;el.lang=index?'hi':'en';
    input($('text'),name+' · '+language,el);
  });
}
['Accent','Paper','1','2','3','4','5'].forEach((s,i)=>{
  const el=make('input');el.type='color';el.id='colour'+i;
  input($('palette'),s,el);
});
function setColours(list){list.forEach((v,i)=>$('colour'+i).value=v);}
function focusAt(x,y){
  current.focus=[x,y].map(v=>Math.round(Math.min(100,Math.max(0,v))));
  const pin=$('focus').querySelector('i');
  pin.style.left=current.focus[0]+'%';pin.style.top=current.focus[1]+'%';
}
$('focus').onclick=e=>{
  if(!e.detail)return;
  const b=$('photo').getBoundingClientRect();
  focusAt(100*(e.clientX-b.x)/b.width,100*(e.clientY-b.y)/b.height);dirty=true;
};
$('focus').onkeydown=e=>{
  if(!e.key.startsWith('Arrow'))return;
  e.preventDefault();
  const [x,y]=current.focus;
  focusAt(x+({ArrowLeft:-2,ArrowRight:2}[e.key]||0),y+({ArrowDown:2,ArrowUp:-2}[e.key]||0));
  dirty=true;
};
function showClip(src){
  const clip=$('clip');
  clip.pause();clip.removeAttribute('src');
  if(objectURL)URL.revokeObjectURL(objectURL);
  objectURL=null;
  if(src){
    if(typeof src!=='string')src=objectURL=URL.createObjectURL(src);
    clip.src=src;
  }
  clip.hidden=$('clearVideo').hidden=$('published').hidden=!src;
  $('date').required=!!src;
}
function categoryChanged(){
  $('featured').disabled=$('category').value==='video';
  if($('featured').disabled)$('featured').checked=false;
}
$('category').onchange=categoryChanged;
function edit(record,force=false){
  if(!force&&(busy||dirty&&!confirm('Discard the unsaved changes?')))return;
  form.reset();imageFiles=videoFile=null;dirty=false;
  if(photoURL)URL.revokeObjectURL(photoURL);
  photoURL=null;
  current=record?structuredClone(record):{
    id:'',category:'portrait',order:Math.max(0,...records.map(a=>a.order))+1,
    featured:true,archived:false,focus:[50,50],palette:['#874258','#efd4da'],swatches:Array(5).fill('#ddd3ce')
  };
  $('heading').textContent=record?record.title[0]:'Add artwork';
  $('frame').hidden=true;
  $('archive').hidden=!record;
  $('archive').textContent=current.archived?'Restore':'Archive';
  for(const key of ['id','category','instagram','order'])$(key).value=current[key]??'';
  $('id').readOnly=!!record;
  $('featured').checked=current.featured;categoryChanged();
  for(const key of Object.keys(fields))for(const i of [0,1])$(key+i).value=current[key]?.[i]||'';
  $('focus').hidden=!record;$('image').required=!record;
  if(record)$('photo').src='/assets/images/'+record.image+'.webp';
  focusAt(...current.focus);
  setColours([...current.palette,...current.swatches]);
  showClip(current.video?'/assets/videos/'+current.video.file+'.mp4':null);
  $('date').value=current.video?.date||new Date().toISOString().slice(0,10);
  for(const b of $('list').children)b.setAttribute('aria-current',b.dataset.id===record?.id);
  message('Saves locally. Publish separately.');
  window.scrollTo(0,0);
}
async function refresh(id){
  const data=await fetch('/api/catalog').then(r=>r.json());
  if(data.error)throw Error(data.error);
  records=data.records;
  $('category').replaceChildren();
  for(const [k,[title]] of Object.entries(data.categories))if(k!=='all')$('category').add(new Option(k==='video'?'Video only':title,k));
  $('list').replaceChildren();
  for(const a of records){
    const button=make('button'),img=make('img');
    img.src='/assets/images/'+a.image+'.webp';img.alt='';
    button.dataset.id=a.id;button.append(img,(a.archived?'Archived · ':'')+a.title[0]);
    button.onclick=()=>edit(a);$('list').append(button);
  }
  edit(id?records.find(a=>a.id===id):records[0],true);
}
$('new').onclick=()=>edit(null);
form.addEventListener('input',e=>{
  if(!['language','device'].includes(e.target.id)){
    dirty=true;$('frame').hidden=true;
  }
});
window.onbeforeunload=e=>{if(dirty){e.preventDefault();e.returnValue=true;}};
const hex=rgb=>'#'+rgb.map(v=>Math.round(v).toString(16).padStart(2,'0')).join('');
function sample(bitmap){
  const canvas=make('canvas');canvas.width=canvas.height=48;
  const ctx=canvas.getContext('2d');ctx.drawImage(bitmap,0,0,48,48);
  const pixels=ctx.getImageData(0,0,48,48).data, bins=new Map();
  for(let i=0;i<pixels.length;i+=4){
    const rgb=Array.from(pixels.slice(i,i+3)),key=rgb.map(v=>v>>5).join('');
    const b=bins.get(key)||{count:0,rgb};b.count++;bins.set(key,b);
  }
  const colors=[...bins.values()].sort((a,b)=>b.count-a.count).map(v=>v.rgb);
  const chosen=[];
  for(const rgb of colors){
    if(chosen.every(c=>Math.hypot(...rgb.map((v,i)=>v-c[i]))>60))chosen.push(rgb);
    if(chosen.length===5)break;
  }
  while(chosen.length<5)chosen.push(colors[chosen.length]||colors[0]);
  const base=chosen.reduce((a,b)=>Math.max(...a)-Math.min(...a)>Math.max(...b)-Math.min(...b)?a:b);
  const brightness=base[0]*.3+base[1]*.6+base[2]*.1;
  return [hex(base.map(v=>Math.min(155,v* Math.min(1,82/(brightness||1))))),hex(base.map(v=>170+v*.31)),...chosen.map(hex)];
}
async function encode(bitmap,max){
  const c=make('canvas'),k=Math.min(1,max/Math.max(bitmap.width,bitmap.height));
  c.width=Math.max(1,Math.round(bitmap.width*k));c.height=Math.max(1,Math.round(bitmap.height*k));
  const ctx=c.getContext('2d');ctx.imageSmoothingQuality='high';ctx.drawImage(bitmap,0,0,c.width,c.height);
  const blob=await new Promise(resolve=>c.toBlob(resolve,'image/webp',max>700 ? .88 : .76));
  if(blob?.type!=='image/webp')throw Error('Use Chrome or Edge for WebP encoding.');
  return {blob,width:c.width,height:c.height};
}
$('image').onchange=async()=>{
  const file=$('image').files[0];if(!file)return;
  lock(true);
  try{
    if(!['image/jpeg','image/png','image/webp'].includes(file.type)||file.size>25*1024*1024)throw Error('Choose JPEG, PNG or WebP up to 25 MB.');
    const bitmap=await createImageBitmap(file);
    const main=await encode(bitmap,1800),small=await encode(bitmap,700),tiny=await encode(bitmap,144);
    setColours(sample(bitmap));bitmap.close();
    current.width=main.width;current.height=main.height;
    imageFiles={image:main.blob,thumb:small.blob,tiny:tiny.blob};
    if(photoURL)URL.revokeObjectURL(photoURL);
    photoURL=URL.createObjectURL(main.blob);
    $('photo').src=photoURL;
    $('focus').hidden=false;focusAt(50,50);
    if(!$('id').value)$('id').value=file.name.replace(/\.[^.]+$/,'').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'').slice(0,60);
    message('Image and thumbnail ready. Choose the magnified detail.');
  }catch(e){$('image').value='';message(e.message,true);}finally{lock(false);}
};
$('video').onchange=async()=>{
  const file=$('video').files[0];if(!file)return;
  lock(true);
  try{
    if(file.size>60*1024*1024||file.type!=='video/mp4')throw Error('Choose a compatible MP4 up to 60 MB.');
    const probe=make('video'),url=URL.createObjectURL(file);
    try{
      await new Promise((ok,fail)=>{
        probe.onloadedmetadata=ok;probe.onerror=()=>fail(Error('Unsupported video.'));
        probe.src=url;
      });
      if(!probe.videoWidth||!Number.isFinite(probe.duration))throw Error('Choose an MP4 with video.');
      videoFile=file;current.video={file:'draft',seconds:Math.ceil(probe.duration)};
      showClip(file);
    }finally{URL.revokeObjectURL(url);}
  }catch(e){$('video').value='';message(e.message,true);}finally{lock(false);}
};
$('clearVideo').onclick=()=>{showClip(null);videoFile=current.video=null;$('video').value='';dirty=true;};
function payload(preview,archive){
  const a=structuredClone(current),data=new FormData();
  const field=id=>$(id).value.trim();
  a.id=field('id');a.order=Number(field('order'));a.category=field('category');
  a.instagram=field('instagram').replace(/^https?:\/\/(?:www\.)?instagram\.com\/(?:sketchartistrj\/)?/,'').split('?')[0].replace(/\/$/,'');
  a.featured=$('featured').checked;
  if(archive)a.archived=!a.archived;
  for(const k of Object.keys(fields))a[k]=[field(k+0),field(k+1)];
  if(!a.medium.some(Boolean))a.medium=null;
  if(a.video)a.video.date=field('date');
  const colours=Array.from({length:7},(_,i)=>field('colour'+i));
  a.palette=colours.slice(0,2);a.swatches=colours.slice(2);
  if(a.category==='video'&&!a.video)throw Error('Video-only entries need an MP4.');
  data.append('new',current.id?'no':'yes');
  data.append('record',JSON.stringify(a));
  for(const [key,blob] of Object.entries(imageFiles||{}))data.append(key,blob);
  if(videoFile&&!preview)data.append('video',videoFile);
  data.append('lang',field('language'));
  return data;
}
function sizeFrame(){
  const w=Number($('device').value),scale=Math.min(1,$('frame').clientWidth/w);
  frame.width=w;frame.height=900;
  frame.style.transform='scale('+scale+')';$('frame').style.height=900*scale+'px';
}
window.addEventListener('resize',sizeFrame);$('device').onchange=sizeFrame;
async function send(preview,archive=false){
  if(busy||!form.reportValidity())return;
  if(archive&&!confirm(current.archived?'Restore and rebuild?':'Archive and remove from the published pages?'))return;
  lock(true);
  try{
    message('Checking artwork…');
    const response=await fetch(preview?'/api/preview':'/api/save',{method:'POST',headers:{'x-studio':'local'},body:payload(preview,archive)});
    const result=await response.json();
    if(!response.ok)throw Error(result.error);
    if(preview){
      const html=result.html;
      const doc=new DOMParser().parseFromString(html,'text/html');
      doc.querySelectorAll('script').forEach(el=>el.remove());
      if($('category').value==='video'){
        const films=doc.querySelector('#studio');
        const film=Array.from(films.querySelectorAll('[data-play]')).find(el=>el.dataset.play===$('id').value.trim());
        films.querySelector('.films').prepend(film);
        doc.querySelector('main').replaceChildren(films);
      }
      if(imageFiles){
        const url=await new Promise(resolve=>{const r=new FileReader();r.onload=()=>resolve(r.result);r.readAsDataURL(imageFiles.image);});
        for(const img of doc.images)if(img.src.includes(result.image+'.webp'))img.src=url;
      }
      for(const lens of doc.querySelectorAll('.lens'))lens.style.backgroundImage='url("'+lens.parentElement.querySelector('img').src+'")';
      frame.srcdoc='<!doctype html>'+doc.documentElement.outerHTML;
      $('frame').hidden=false;sizeFrame();$('frame').scrollIntoView({block:'nearest'});
      message('Layout preview only. No files saved.');
    }else{
      await refresh(result.id);message('Saved and rebuilt locally. ');
      if(result.url){const link=make('a');link.href=result.url;link.target='_blank';link.textContent='View result ↗';$('note').append(link);}
    }
  }catch(e){message(e.message,true);}finally{lock(false);}
}
$('preview').onclick=()=>send(true);
$('language').onchange=()=>{if(!$('frame').hidden)send(true);};
form.onsubmit=e=>{e.preventDefault();send(false);};
$('archive').onclick=()=>send(false,true);
refresh().catch(e=>message(e.message,true));
