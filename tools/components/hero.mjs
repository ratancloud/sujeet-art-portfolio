import {icon,mark} from './icons.mjs';
import {theme,artPath} from '../utilities/context.mjs';
export function inspection(c,a){
  const {page,t,tr,picture,src}=c;
  return `<div class="inspection ${a.width>a.height?'landscape':''}" style="${theme(a)}" data-inspect="${a.id}">
  <a class="canvas" href="${page(artPath(a))}" data-zoom="${a.id}">${picture(a,a===c.slides[0]||!!c.slug,!c.slug)}</a>
  <button class="lens" aria-label="${t('Enlarge','बड़ा करें')} · ${tr(a.title)}" data-zoom="${a.id}"></button>
  </div>`;
}
export function hero(c){
  const {t,tr,slides,order,src,page,wa,films}=c;
  const lead=slides[0], workshop=films.find(w=>w.category==='video')||films[0];
  const control=(dir,label)=>`<button data-dir="${dir}" class="round" aria-label="${label}">${icon('arrow')}</button>`;
  return `<section class="hero" aria-label="${t('Featured commissions','चुनिंदा चित्र')}" aria-roledescription="${t('carousel','स्लाइडर')}">
  <div class="wrap split"><div class="copy">
  <p class="kicker">${t('Sujeet Kumar &nbsp; / &nbsp; Varanasi, India','सुजीत कुमार &nbsp; / &nbsp; वाराणसी, भारत')}</p>
  <h1>${t('Your photo,','आपकी तस्वीर,')}<br><em>${t('hand-drawn.','मेरी कला।')}${mark}</em></h1>
  <div class="captions">${slides.map((a,i)=>`<div class="caption" aria-hidden="${!!i}"><h2><a href="${page(artPath(a))}">${tr(a.title)} ${icon('out')}</a></h2><p>${tr(a.subtitle)}</p></div>`).join('')}</div>
  <div class="actions">${order('hero',lead)}${workshop?`<a class="watch" data-play="${workshop.id}" href="${c.root}assets/videos/${workshop.video.file}.mp4">${icon('watch')}${t('Watch me paint','वीडियो देखें')}</a>`:''}</div></div>
  <div class="stage">
   <div class="prints">${slides.map((a,i)=>`<div class="print" data-id="${a.id}" ${i?'hidden':''}>${inspection(c,a)}
   <div class="swatches">${a.swatches.map(color=>`<button data-color="${color}" aria-label="${t('Try colour','रंग आज़माएँ')} ${color}" aria-pressed="false" style="--paint:${color}"></button>`).join('')}<small>${t('Palette','रंग')}</small></div></div>`).join('')}</div>
   <div class="controls" ${slides.length===1?'hidden':''}>
   ${control(-1,t('Previous work','पिछला चित्र'))}<b>01</b><i></i>${String(slides.length).padStart(2,'0')}${control(1,t('Next work','अगला चित्र'))}
   <button class="rotate" data-play-label="${t('Play slideshow','चलाएँ')}" data-pause-label="${t('Pause slideshow','रोकें')}">${icon('watch')}<svg class="pause" viewBox="0 0 18 18" aria-hidden="true"><path d="M5 2v14M13 2v14" stroke="currentColor" stroke-width="3"/></svg></button></div>
  </div>
  <div class="thumbs" role="group" aria-label="${t('Choose artwork','चित्र चुनें')}">${slides.map((a,i)=>`<a href="${page(artPath(a))}" aria-label="${tr(a.title)}" aria-current="${!i}" data-quote="${wa(a)}" data-id="${a.id}"><img alt="" width="110" height="110" src="${src(a,'thumb')}"></a>`).join('')}</div>
  <span class="sr" aria-live="polite"></span></div></section>`;
}
