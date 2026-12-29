import {readFileSync, readdirSync, existsSync} from 'node:fs';
const json = file => JSON.parse(readFileSync('content/'+file+'.json','utf8'));
const key = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const pair = value => Array.isArray(value) && value.length===2 && value.every(s=>typeof s==='string' && s.trim() && !s.includes('???'));
export function loadData(){
  const settings=json('settings');
  settings.measurementId=process.env.GA_MEASUREMENT_ID ?? settings.measurementId;
  const records=readdirSync('content/artworks').filter(f=>f.endsWith('.json')).map(f=>{
    const a=json('artworks/'+f.slice(0,-5));
    if (a.id+'.json'!==f) throw Error('Artwork ID must match '+f);
    return a;
  });
  return {settings,records,artist:json('artist'),services:json('services'),faq:json('faq')};
}
export function validate(data, pending=new Set()){
  const {settings,records,artist,services,faq}=data;
  const ids=new Set();
  if (!/^https:\/\/[\w.-]+\/$/.test(settings.base)||!/^\d{10,15}$/.test(settings.phone)||
    !/^https:\/\/www\.instagram\.com\/[\w.]+\/$/.test(settings.instagram)||
    settings.measurementId && !/^G-[A-Z0-9]+$/.test(settings.measurementId)) throw Error('Invalid site settings');
  if(!pair(artist.intro)||![...Object.values(services).flat(),...faq.flat(),...Object.values(settings.categories)].every(pair)) throw Error('Missing translation in site content');
  for(const a of records){
    const check=(ok,field)=>{ if(!ok)throw Error(`${a.id}: invalid or missing ${field}`); };
    check(typeof a.id==='string' && key.test(a.id) && !ids.has(a.id),'unique artwork ID');
    ids.add(a.id);
    for(const field of ['title','description','alt','subtitle']) check(pair(a[field]),field+' in both languages');
    check(!a.medium || pair(a.medium),'medium');
    check(Object.hasOwn(settings.categories,a.category)&&a.category!=='all','category');
    check(!a.instagram || /^(p|reel)\/[\w-]+$/.test(a.instagram),'Instagram path');
    check(Number.isInteger(a.order)&&typeof a.featured==='boolean'&&typeof a.archived==='boolean','display settings');
    check(Array.isArray(a.focus)&&a.focus.length===2&&a.focus.every(x=>Number.isFinite(x)&&x>=0&&x<=100),'focus');
    for(const [list,count] of [[a.palette,2],[a.swatches,5]]) check(Array.isArray(list)&&list.length===count&&list.every(c=>typeof c==='string'&&/^#[\da-f]{6}$/i.test(c)),'colours');
    check([a.width,a.height].every(x=>Number.isInteger(x)&&x>0),'image dimensions');
    check(a.category!=='video'||(a.video&&!a.featured),'video poster');
    if(a.video)check(Number.isFinite(a.video.seconds)&&a.video.seconds>0&&/^\d{4}-\d\d-\d\d$/.test(a.video.date)&&Number.isFinite(Date.parse(a.video.date)),'video metadata');
    for(const [id,folder,ext] of [[a.image,'images','webp'],...(a.video?[[a.video.file,'videos','mp4']]:[])]){
      const path=`assets/${folder}/${id}.${ext}`;
      check(typeof id==='string' && key.test(id) && (pending.has(path)||existsSync(path)),path);
    }
  }
  const items=records.filter(a=>!a.archived).sort((a,b)=>a.order-b.order||a.id.localeCompare(b.id));
  const art=items.filter(a=>a.category!=='video');
  if (!art.length)throw Error('Keep one published artwork.');
  const slides=art.filter(a=>a.featured);
  return {...data,items,art,slides:slides.length?slides:[art[0]],films:items.filter(a=>a.video)};
}
