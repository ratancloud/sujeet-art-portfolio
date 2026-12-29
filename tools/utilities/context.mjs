import {existsSync} from 'node:fs';
import {icon} from '../components/icons.mjs';
const entities={'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'};
export function esc(value){return String(value).replace(/[&<>"']/g,c=>entities[c]);}
export function route(slug='',hi=false){return (hi?'hi/':'')+(slug?slug+'/':'');}
export function artPath(a){return 'artwork/'+a.id;}
export function theme(a){
  // CSS background-position uses the free space after the image is sized.
  const ratio=a.width/a.height;
  const center=(p,fraction)=>Math.max(0,Math.min(100,(p-50*fraction)/(1-fraction))).toFixed(2);
  return `--accent:${a.palette[0]};--wash:${a.palette[1]};--ratio:${ratio};--x:${center(a.focus[0],1/4.7)}%;--y:${center(a.focus[1],ratio/4.7)}%`;
}
export function context(data,slug,hi){
  const {settings}=data;
  const t=(en,hin)=>hi?hin:en;
  const raw=pair=>pair[+hi];
  const tr=pair=>esc(raw(pair));
  const path=route(slug,hi);
  const root='../'.repeat(path.split('/').length-1)||'./';
  const page=(s='',lang=hi)=>root+route(s,lang);
  const src=(a,small=false)=>{
    const prefix='assets/images/'+a.image;
    const suffix=small==='thumb'?'-thumb':'-small';
    return root+prefix+(small&&existsSync(prefix+suffix+'.webp')?suffix:'')+'.webp';
  };
  const picture=(a,eager=false,small=false)=>`<img src="${src(a,small)}" width="${a.width}" height="${a.height}" alt="${tr(a.alt)}" ${eager?'fetchpriority="high"':'loading="lazy"'} decoding="async">`;
  const source=a=>a.instagram?settings.instagram+a.instagram+'/':settings.base+route(artPath(a),hi);
  const wa=(a,subject='')=>{
    const message=a?t(`Hi Sujeet! I like “${raw(a.title)}”. Could I get a quote and timeline for a similar piece?`,`नमस्ते सुजीत! “${raw(a.title)}” जैसा चित्र बनवाने की कीमत और समय बताएँ।`)+'\n'+source(a)
      :t('Hi Sujeet! I visited sujeetarts.shop. Could I get a quote for a custom artwork?','नमस्ते सुजीत! मैंने sujeetarts.shop देखा। चित्र बनवाने की कीमत और समय बताएँ।')+(subject?' '+subject:'');
    return 'https://wa.me/'+settings.phone+'?text='+encodeURIComponent(message);
  };
  const order=(place,a,label,subject)=>`<a class="btn" href="${wa(a,subject)}" data-wa="${place}" data-id="${a?.id||''}" target="_blank" rel="noopener">${icon('whatsapp')}<span>${label||t('Get a quote on WhatsApp','WhatsApp पर कीमत पूछें')}</span></a>`;
  return {...data,t,tr,raw,page,path,root,slug,hi,src,picture,source,wa,order};
}
