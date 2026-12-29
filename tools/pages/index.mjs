import {layout} from '../components/layout.mjs';
import {hero,inspection} from '../components/hero.mjs';
import {cards,films,gallery,viewer} from '../components/gallery.mjs';
import {about,commission,processSteps,closing} from '../components/sections.mjs';
import {icon} from '../components/icons.mjs';
import {context} from '../utilities/context.mjs';
export function artwork(c,a){
  const {t,tr,page,order,art,source,settings}=c;
  const related=art.filter(w=>w!==a).sort((x,y)=>Number(y.category===a.category)-Number(x.category===a.category)).slice(0,3);
  return `<div class="tint"><section class="wrap section single" data-artwork="${a.id}">
  ${inspection(c,a)}<div><a class="kicker" href="${page('gallery')}">${t('Collection','संग्रह')} / ${tr(settings.categories[a.category])}</a>
  <h1>${tr(a.title)}</h1>${a.medium?`<strong>${tr(a.medium)}</strong>`:''}
  <p>${tr(a.description)}</p><p>${tr(a.subtitle)}</p>
  <div class="actions">${order('artwork',a,t('Order similar','ऐसा चित्र बनवाएँ'))}${a.instagram?`<a href="${source(a)}">Instagram ${icon('out')}</a>`:''}</div></div></section></div>
${films(c,a.video?[a]:[])}
  ${related.length?`<section class="wrap section"><h2>${t('More artwork','और चित्र')}</h2>${cards(c,related)}</section>`:''}${viewer(c)}`;
}
export function service(c){
  const {services,slug,art,page,t,tr,raw,order}=c;
  const [title,description,photo]=services[slug];
  const portrait=art.find(a=>a.id==='charcoal-portrait');
  const show=slug==='charcoal-portrait'&&portrait;
  return `<section class="wrap section ${show?'single':'narrow'}">
  ${show?inspection(c,portrait):''}<div><p class="kicker">Sujeet Arts</p><h1>${tr(title)}</h1>
  <p>${tr(description)}</p><h3>${t('Choosing your photo','फ़ोटो कैसे चुनें')}</h3><p>${tr(photo)}</p>
  <div class="actions">${order('service',null,t('Request a quote','कीमत पूछें'),raw(title))}<a href="${page('gallery')}">${t('See gallery','गैलरी देखें')} ${icon('arrow')}</a></div></div></section>${show?viewer(c):''}`;
}
export function contact(c){
  const {t,settings,order}=c;
  return `<section class="wrap section narrow"><p class="kicker">${t('Lanka, Varanasi','लंका, वाराणसी')}</p>
  <h1>${t('Commission a portrait','अपना पोर्ट्रेट बनवाएँ')}</h1>
  <p>${t('Attach a photo in WhatsApp and tell me the size, number of people, city and date you have in mind. I’ll reply with a quote and availability.','WhatsApp पर फ़ोटो के साथ आकार, लोगों की संख्या, शहर और तारीख भेजें। मैं कीमत और उपलब्धता बताऊँगा।')}</p>
  <div class="actions">${order('contact',null,'+'+settings.phone)}<a href="${settings.instagram}">@sketchartistrj</a></div></section>`;
}
export function render(data,slug,hi,a){
  const c=context(data,slug,hi);
  c.item=a;
  let content;
  if(a) content=artwork(c,a);
  else switch(slug){
    case '':content=hero(c)+gallery(c)+commission(c)+films(c)+about(c)+processSteps(c)+viewer(c);break;
    case 'gallery':content=gallery(c)+films(c)+viewer(c);break;
    case 'about':content=about(c)+processSteps(c);break;
    case 'contact':content=contact(c);break;
    default:content=service(c);
  }
  return layout(c,a,content+closing(c));
}
