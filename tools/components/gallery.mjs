import {icon} from './icons.mjs';
import {artPath,theme} from '../utilities/context.mjs';
export function cards(c,list){
  const {t,tr,page,wa,picture,settings}=c;
  return `<div class="collection">${list.map(a=>`<article data-category="${a.category}" data-id="${a.id}" style="${theme(a)}">
    <div class="mount"><a href="${page(artPath(a))}" class="art">${picture(a,false,true)}</a>
    <button class="expand round" data-zoom="${a.id}" aria-label="${t('Zoom','बड़ा करें')} · ${tr(a.title)}">${icon('out')}</button></div>
    <div class="caption-row"><div><h3><a href="${page(artPath(a))}">${tr(a.title)}</a></h3><p>${tr(a.medium||settings.categories[a.category])}</p></div>
    <a class="ask" data-wa="collection" data-id="${a.id}" href="${wa(a)}">${t('Order similar','ऐसा बनवाएँ')} ${icon('out')}</a></div>
    </article>`).join('')}</div>`;
}
export function gallery(c){
  const {t,tr,slug,settings,art,page}=c;
  const heading=slug?'h1':'h2';
  return `<section class="wrap section" id="gallery">
  <div class="row"><${heading}>${t('The collection','चित्र संग्रह')}</${heading}>
  <div class="filters" role="group" aria-label="${t('Filter by subject','विषय चुनें')}">${Object.entries(settings.categories).filter(([id])=>id==='all'||id!=='video'&&art.some(a=>a.category===id)).map(([id,label])=>`<button aria-pressed="${id==='all'}" data-filter="${id}">${tr(label)}</button>`).join('')}${c.films.length?`<a href="#studio">${icon('watch')}${t('Videos','वीडियो')}</a>`:''}</div></div>
  ${cards(c,art)}
  <div class="end"><a class="text-link" href="${slug?settings.instagram:page('gallery')}">${slug?icon('insta')+' @sketchartistrj':t('Open full collection','पूरा संग्रह देखें')}${icon('out')}</a></div></section>`;
}
export function films(c,list=c.films){
  const {t,tr,root,picture}=c;
  if(!list.length)return '';
  return `<section id="studio" class="section wrap"><div class="row"><h2>${t('Inside the studio','स्टूडियो की झलक')}</h2><span class="kicker">${t('Sujeet on film','वीडियो')}</span></div>
  <div class="films">${list.map(a=>`<a data-play="${a.id}" href="${root}assets/videos/${a.video.file}.mp4">${picture(a,false,true)}<div>${icon('watch')}<h3>${tr(a.title)}</h3><small>${Math.floor(a.video.seconds/60)}:${String(Math.floor(a.video.seconds%60)).padStart(2,'0')}</small></div></a>`).join('')}</div></section>`;
}
export function viewer(c){
  const {t,tr,src,root,items,page,source,wa}=c;
  return `<dialog id="viewer" aria-labelledby="title"><form method="dialog"><button class="round" aria-label="${t('Close','बंद करें')}">${icon('close')}</button></form>
  <div class="media"><button class="round" data-dir="-1" aria-label="${t('Previous','पिछला')}">${icon('arrow')}</button>
  <img alt=""><video controls muted playsinline preload="none" hidden></video>
  <button class="round" data-dir="1" aria-label="${t('Next','अगला')}">${icon('arrow')}</button></div>
  <p class="failure" hidden>${t('Playback unavailable. Try the original link.','वीडियो उपलब्ध नहीं है। मूल लिंक खोलें।')}</p>
  <h3 id="title"></h3><div class="actions"><a class="btn" data-wa="viewer">${icon('whatsapp')}${t('Get a quote','कीमत पूछें')}</a>
  <a class="details">${t('Artwork details','चित्र का विवरण')} ${icon('out')}</a>
  <button class="toggle"></button><a class="source" aria-label="Instagram">${icon('insta')}</a></div>
  <div hidden>${items.map(a=>`<span data-media="${a.id}" data-title="${tr(a.title)}" data-alt="${tr(a.alt)}" data-src="${src(a)}" data-video="${a.video?root+'assets/videos/'+a.video.file+'.mp4':''}" data-page="${a.category!=='video'?page(artPath(a)):''}" data-quote="${wa(a)}" data-source="${a.instagram?source(a):''}"></span>`).join('')}</div>
  </dialog>`;
}
