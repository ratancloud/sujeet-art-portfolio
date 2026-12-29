import { existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { phone, profile, categories, works, videos, showcase, services, questions } from './content.mjs';
const base='https://sujeetarts.shop/';
const icons={
 watch:'<path d="M7 4 20 12 7 20Z" fill="currentColor"/>',
 whatsapp:'<path d="M20.7 11.9a8.8 8.8 0 0 1-13 7.7L3 21l1.3-4.6A8.8 8.8 0 1 1 20.7 12Z"/><path fill="currentColor" stroke="none" d="M8.3 7.1c.3-.2 1-.2 1.2.1l1 2.3c.2.5-.4 1-.9 1.6.8 1.6 2 2.6 3.6 3.2l1.2-1.4c.2-.2.4-.2.7-.1l2.2 1.1c.5.4.1 1.8-.5 2.2-1.1.9-2.1 1-4.3 0-2.7-1.1-4.3-3.2-5.1-4.8-.9-1.7-.5-3.3.9-4.2Z"/>',
 insta:'<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4.3"/><circle cx="17.5" cy="6.6" r=".6"/>',
 arrow:'<path d="M3 12h18m-7-7 7 7-7 7"/>',
 out:'<path d="M5 19 19 5M6 5h13v13"/>',
 menu:'<path d="M2 6h20M2 12h20M2 18h20"/>',
 close:'<path d="M5 5l14 14M5 19 19 5"/>',
 globe:'<circle cx="12" cy="12" r="9.5"/><ellipse cx="12" cy="12" rx="4" ry="9.5"/><path d="M3 12h18"/>'
};
const icon=name=>`<svg class="icon ${name}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[name]}</svg>`;
const mark=`<svg class="stroke" viewBox="0 0 300 18" aria-hidden="true"><path fill="currentColor" d="M0 14Q105 -5 292 5L300 7Q164 2 82 11Q224 3 285 12Q149 6 38 17L47 13L5 17Z"/></svg>`;
const pathFor=(hi,slug)=>(hi?'hi/':'')+(slug?slug+'/':'');
const pages=['','gallery','about','contact',...Object.keys(services)];
const sitemap=[];
const thumbnail=key=>existsSync('assets/images/'+key+'-small.webp')?key+'-small':key;
function render(hi,slug){
 const t=(a,b)=>hi?b:a;
 const tr=pair=>pair[Number(hi)];
 const path=pathFor(hi,slug);
 const root='../'.repeat(path.split('/').length-1);
 const page=(s='',lang=hi)=>root+pathFor(lang,s)+'index.html';
 const home=section=>(slug?page():'')+'#'+section;
 const img=key=>root+'assets/images/'+key+'.webp';
 const service=services[slug];
 const msg=t('Hi Sujeet! I visited sujeetarts.shop. Could you share the price and timing for a custom artwork?', 'नमस्ते सुजीत! मैंने sujeetarts.shop देखा। कृपया चित्र बनवाने की कीमत और समय बताएँ।');
 const wa=(message=msg)=>`https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
 const order=(text,message)=>`<a class="btn" href="${wa(message)}" target="_blank" rel="noopener">${icon('whatsapp')}${text}</a>`;
 const brand=`<a class="brand" href="${page()}" lang="en">Sujeet Arts${mark}</a>`;
 const link=(href,text)=>`<a class="link" href="${href}">${text} ${icon('out')}</a>`;
 const galleryTitle=t('Selected works','चुनिंदा चित्र');
 const aboutTitle=t('Meet Sujeet Kumar','सुजीत कुमार से मिलें');
 const contactTitle=t('Commission a portrait','अपना पोर्ट्रेट बनवाएँ');
 const intro=t('I’m Sujeet Kumar, a fine artist from Sasaram, Bihar, working in Lanka, Varanasi. I have a Bachelor of Fine Arts and I’m pursuing my MFA at Mahatma Gandhi Kashi Vidyapith.', 'मैं सुजीत कुमार हूँ। मैं सासाराम, बिहार से हूँ और लंका, वाराणसी में काम करता हूँ। मैंने बीएफए किया है और अभी महात्मा गांधी काशी विद्यापीठ से एमएफए कर रहा हूँ।');
 const meta={
   '':[t('Sketch Artist in Varanasi | Custom Portraits by Sujeet Kumar','वाराणसी में स्केच आर्टिस्ट | सुजीत कुमार के पोर्ट्रेट'),t('Order a hand-drawn pencil sketch or charcoal portrait from your photo. Explore Sujeet Kumar’s paintings in Varanasi and ask for a quote on WhatsApp.','सुजीत कुमार से अपनी फ़ोटो का पेंसिल स्केच या चारकोल पोर्ट्रेट बनवाएँ। वाराणसी के कलाकार के चित्र देखें और WhatsApp पर कीमत पूछें।')],
   gallery:[t('Art Gallery | Portraits and Paintings by Sujeet Kumar','सुजीत कुमार की चित्र दीर्घा'),t('Explore a charcoal portrait, river landscapes, still life and wall paintings. Ask Sujeet Kumar for a custom piece inspired by your favourite work.','चारकोल पोर्ट्रेट, नदी, स्थिर चित्र और दीवार पर बनी कलाकृतियाँ देखें। अपनी पसंद की शैली में चित्र बनवाने के लिए संपर्क करें।')],
   about:[aboutTitle+t(' | Varanasi Portrait Artist',' | वाराणसी के चित्रकार'),intro],
   contact:[contactTitle+t(' | Contact Sujeet Arts',' | संपर्क करें'),t('Contact Sujeet Kumar in Lanka, Varanasi on WhatsApp. Discuss a reference photo, portrait size, price and delivery date.','सुजीत कुमार, लंका, वाराणसी से WhatsApp पर चित्र के आकार, कीमत और डिलीवरी की चर्चा करें।')]
 };
 const [title,description]=service?[tr(service[0])+' | Sujeet Arts, '+t('Varanasi','वाराणसी'),tr(service[1])]:meta[slug];
 const nav=[[page(),t('Home','होम')],[home('gallery'),t('Gallery','गैलरी')],[home('about'),t('About','परिचय')],[home('order'),t('How to order','ऑर्डर कैसे करें')],[home('faq'),t('FAQs','सवाल')]];
 const header=`<header><div class="wrap bar">${brand}
 <nav id="nav">${nav.map(([href,label],i)=>`<a href="${href}"${i===0&&!slug?' aria-current="page"':''}>${label}</a>`).join('')}</nav>
 <div class="actions"><a class="language" href="${page(slug,!hi)}" lang="${t('hi','en')}">${icon('globe')}${t('हिन्दी','English')}</a>
 ${order('WhatsApp')}
 <button class="menu" aria-label="${t('Menu','मेनू')}" aria-controls="nav" aria-expanded="false">${icon('menu')}${icon('close')}</button></div></div></header>`;
 const artImg=(i,hero=false)=>{
   const [key,,,,alt]=works[i];
   return `<img src="${img(key)}" alt="${tr(alt)}" ${thumbnail(key)!==key?`srcset="${img(key+'-small')} 600w, ${img(key)} 1280w" sizes="(max-width: 700px) 70vw, 35vw"`:''} ${hero?'fetchpriority="high"':'loading="lazy"'}>`;
 };
 const control=step=>`<button class="round ${step<0?'prev':'next'}" data-step="${step}" aria-label="${t(step<0?'Previous work':'Next work',step<0?'पिछला चित्र':'अगला चित्र')}">${icon('arrow')}</button>`;
 const featured=Object.entries(showcase).map(([key,copy])=>{
   const i=works.findIndex(work=>work[0]===key);
   const [,category,post,label]=works[i];
   const [first,second,lead]=tr(copy);
   const request=t(
     `Hi Sujeet! I like “${tr(label)}” on sujeetarts.shop. Could you quote for a similar ${['','portrait','landscape','still life painting','mural','wildlife painting'][category]} and tell me when it could be ready?`,
     `नमस्ते सुजीत! मुझे sujeetarts.shop पर “${tr(label)}” पसंद आया। ऐसा चित्र बनवाने की कीमत और समय बताएँ।`
   );
   return {i,key,first,second,lead,quote:request+'\n'+profile+post+'/'};
 });
 const quoteLabel=t('Get a quote on WhatsApp','WhatsApp पर कीमत पूछें');
 const workshop=works.findIndex(([key])=>key==='bhu-art-workshop');
 const tiles=works.map(([key,cat,post,label],i)=>{
   const video=videos[key] ? root+'assets/videos/'+key+'.mp4' : '';
   const isWorkshop=i===workshop;
   const message=isWorkshop
     ? t('Hi Sujeet! I watched your BHU workshop video. Can I get a quote for a custom painting? ','नमस्ते सुजीत! मैंने आपकी बीएचयू कार्यशाला का वीडियो देखा। अपनी पसंद की पेंटिंग बनवाने की कीमत बताएँ। ')
     : t('Hi Sujeet! I saw “'+tr(label)+'” on sujeetarts.shop. Can you quote for a similar piece? ','नमस्ते सुजीत! मैंने sujeetarts.shop पर “'+tr(label)+'” देखा। ऐसा चित्र बनवाने की कीमत बताएँ। ');
   return `<article data-category="${cat}"${video?` data-video="${video}"`:''}>
 <div class="art-cover">
 <a class="work ${key}" href="${isWorkshop?video:img(key)}" data-open="${i}" ${isWorkshop?'data-play-video':''}>${artImg(i)}<span>${icon('out')}</span></a>
${video?`<a class="play-badge" href="${video}" data-open="${i}" data-play-video aria-label="${t('Watch video','वीडियो देखें')} · ${tr(label)}">${icon('watch')} ${videos[key]}</a>`:''}
 </div><h3>${tr(label)}</h3>
 <a class="ask" data-source="${profile+post}/" href="${wa(message+profile+post+'/')}">${isWorkshop?t('Get a quote','कीमत पूछें'):t('Order similar','ऐसा चित्र बनवाएँ')} ${icon('out')}</a>
 </article>`;
 }).join('\n');
 const hero=`<section class="hero" aria-label="${t('Art commissions','अपनी पसंद का चित्र बनवाएँ')}" aria-roledescription="${t('carousel','चित्र स्लाइडर')}"><div class="wrap split">
 <div class="copy">
 <p class="eyebrow">${t('Sujeet Kumar &nbsp;·&nbsp; Varanasi, India','सुजीत कुमार &nbsp;·&nbsp; वाराणसी, भारत')}</p>
 <h1>${featured.map(({first,second},j)=>`<span class="headline" ${j?'hidden':''}>${first}<br><em>${second}${mark}</em></span>`).join('')}</h1>
 <div class="prompts">${featured.map(({lead},j)=>`<p class="lead" ${j?'aria-hidden="true"':''}>${lead}</p>`).join('')}</div>
 <div class="links">${order(quoteLabel,featured[0].quote)}<a class="watch-link" href="${root}assets/videos/bhu-art-workshop.mp4" data-open="${workshop}" data-play-video>${icon('watch')}${t('Watch me paint','वीडियो देखें')}</a></div>
 </div>
 <div class="showcase">
 <div class="paper-stage">${featured.map(({i,key},j)=>`<button class="print${['portrait-in-pink','peacock','charcoal-portrait','moored-boats','lion-mural'].includes(key)?'':' wide'}" data-open="${i}" ${j?'hidden':''}>${artImg(i,!j)}</button>`).join('')}</div>
 <div class="counter">${control(-1)}<span>01</span><i style="--count:${featured.length}"></i>${String(featured.length).padStart(2,'0')}${control(1)}
 <button class="rotation" data-play="${t('Play slideshow','स्लाइड चलाएँ')}" data-pause="${t('Pause slideshow','स्लाइड रोकें')}" hidden>
 <svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path class="pause" d="M5 3h3v14H5zm7 0h3v14h-3z"/><path class="play" d="M5 2l12 8-12 8z"/></svg></button></div>
 </div>
 <div class="previews" role="group" aria-label="${t('Choose an artwork','चित्र चुनें')}">
 ${featured.map(({key,first,second,quote},j)=>`<button aria-label="${first} ${second}" aria-pressed="${!j}" data-quote="${wa(quote)}"><img alt="" src="${img(thumbnail(key))}"></button>`).join('')}
 </div>
 <span class="announcement" aria-live="polite"></span>
 </div></section>`;
 const heading=title=>slug?`<h1>${title}</h1>`:`<h2>${title}</h2>`;
 const gallery=`<section class="wrap section" id="gallery">
 <div class="section-head">${heading(galleryTitle)}
 <div class="filters" role="group" aria-label="${t('Filter gallery','चित्र चुनें')}">${categories.map((c,i)=>`<button data-filter="${i}" aria-pressed="${i===0}">${tr(c)}</button>`).join('')}</div></div>
 <div class="grid">${tiles}</div>
 <div class="gallery-end">${link(profile,icon('insta')+' '+t('More on Instagram','Instagram पर और देखें'))}</div>
 <dialog aria-labelledby="work-title"><form method="dialog"><button class="round" aria-label="${t('Close','बंद करें')}">${icon('close')}</button></form>
 <div class="viewer">${control(-1)}<img alt=""><video hidden controls playsinline muted preload="none"></video>${control(1)}</div>
 <h3 id="work-title" aria-live="polite"></h3>
 <button class="switch-media" data-video-label="${t('Watch video','वीडियो देखें')}" data-image-label="${t('View painting','चित्र देखें')}" hidden></button>
 <p class="video-error" hidden>${t('Video unavailable. Open the original on Instagram below.','वीडियो उपलब्ध नहीं है। नीचे Instagram पर देखें।')}</p><div class="links"><a class="btn" target="_blank" rel="noopener">${icon('whatsapp')}${t('Order similar','ऐसा चित्र बनवाएँ')}</a><a class="source link">Instagram ${icon('out')}</a></div></dialog></section>`;
 const about=`<section id="about" class="tint"><div class="wrap section bio">
 <img src="${img('sujeet-kumar')}" loading="lazy" alt="${t('Sujeet Kumar','सुजीत कुमार')}">
 <div><p class="eyebrow">${t('The artist','कलाकार')}</p>${heading(aboutTitle)}
 <p>${intro}</p><p>${t('I draw portraits in pencil and charcoal. Beyond the studio, I paint the boats and steps along the river, village scenes and larger murals. I also work in watercolour, acrylic and oil.', 'मैं पेंसिल और चारकोल से पोर्ट्रेट बनाता हूँ। नदी किनारे की नावें, घाट की सीढ़ियाँ और गाँव के दृश्य भी मेरे पसंदीदा विषय हैं। मैं जलरंग, ऐक्रेलिक और तेल रंगों में काम करता हूँ और भित्ति चित्र भी बनाता हूँ।')}</p>
 ${link(profile,icon('insta')+' @sketchartistrj')}</div></div></section>`;
 const how=`<section id="order" class="wrap section"><h2>${t('How to order','ऑर्डर कैसे करें')}</h2><div class="steps">
 ${[
 [t('Share a photo','फ़ोटो भेजें'),t('Open WhatsApp and attach a clear reference photo. Include your city and any gift date.','WhatsApp पर एक साफ़ फ़ोटो भेजें। अपना शहर और ज़रूरी तारीख भी बताएँ।')],
 [t('Choose your style','शैली चुनें'),t('Tell me which artwork you like. We’ll discuss the medium, size and number of faces.','अपना पसंदीदा चित्र बताएँ। हम माध्यम, आकार और चेहरों की संख्या पर बात करेंगे।')],
 [t('Confirm your order','ऑर्डर तय करें'),t('Review the quote, payment terms, completion date and delivery options with me before booking.','बुकिंग से पहले कीमत, भुगतान, समय और डिलीवरी की पुष्टि कर लें।')]
 ].map(([a,b],i)=>`<div><span>0${i+1}</span><h3>${a}</h3><p>${b}</p></div>`).join('')}</div>
 <div class="links">${order(t('Get a quote','कीमत पूछें'))}${link(page('contact'),t('Contact details','संपर्क विवरण'))}</div></section>`;
 const faq=`<section class="wrap section faq" id="faq"><h2>${t('Frequently asked questions','अक्सर पूछे जाने वाले सवाल')}</h2><div>${questions.map(([q,a])=>`<details><summary>${tr(q)}</summary><p>${tr(a)}</p></details>`).join('')}</div></section>`;
 const contact=`<section class="wrap section narrow"><p class="eyebrow">${t('Lanka, Varanasi','लंका, वाराणसी')}</p><h1>${contactTitle}</h1>
 <p>${t('Attach a photo in WhatsApp and tell me the size, number of people, city and date you have in mind. I’ll reply with a quote and availability.','WhatsApp पर फ़ोटो के साथ आकार, लोगों की संख्या, शहर और तारीख भेजें। मैं कीमत और उपलब्धता बताऊँगा।')}</p>
 <div class="links">${order('+91 '+phone.slice(2,7)+' '+phone.slice(7))}${link(profile,'@sketchartistrj')}</div></section>`;
 const detail=service?`<section class="wrap section narrow"><p class="eyebrow">Sujeet Arts</p><h1>${tr(service[0])}</h1>
 ${slug==='charcoal-portrait'?artImg(works.findIndex(([key])=>key==='charcoal-portrait'),true):''}<p>${tr(service[1])}</p>
 <h3>${t('Choosing your photo','फ़ोटो कैसे चुनें')}</h3><p>${tr(service[2])}</p>
 <div class="links">${order(t('Request a quote','कीमत पूछें'),tr(service[0])+' · '+msg)}${link(page('gallery'),t('See gallery','गैलरी देखें'))}</div></section>`:'';
 const main=slug?({gallery,about,contact}[slug]||detail)+faq:hero+gallery+about+how+faq;
 const footer=`<footer><div class="wrap">
 <div>${brand}<p>${t('Lanka, Varanasi, India','लंका, वाराणसी, भारत')}</p>${link(profile,icon('insta')+' @sketchartistrj')}</div>
 <div>${Object.entries(services).map(([s,a])=>`<a href="${page(s)}">${tr(a[0])}</a>`).join('')}</div>
 <div>${['gallery','about','contact'].map((s,i)=>`<a href="${page(s)}">${t(['Gallery','About Sujeet','Contact'][i],['गैलरी','परिचय','संपर्क'][i])}</a>`).join('')}</div>
 ${order(t('Get a quote','कीमत पूछें'))}</div></footer>
 <a class="floating" href="${wa()}" aria-label="WhatsApp" hidden>${icon('whatsapp')}</a>`;
 const artist={'@type':'Person','@id':base+'#artist',name:'Sujeet Kumar',jobTitle:'Artist',sameAs:[profile],image:base+'assets/images/sujeet-kumar.webp',workLocation:{'@type':'Place',name:'Lanka, Varanasi, India'}};
 const schema={'@context':'https://schema.org','@type':service?'Service':'WebPage',name:title,description,url:base+path,[service?'provider':'about']:artist};
 const html=`<!doctype html>
<html lang="${t('en','hi')}"><head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${title}</title>
<meta name="description" content="${description}">
<link rel="canonical" href="${base+path}">
<link rel="alternate" hreflang="en" href="${base+pathFor(false,slug)}">
<link rel="alternate" hreflang="hi" href="${base+pathFor(true,slug)}">
<meta property="og:title" content="${title}">
<meta property="og:type" content="website">
<meta property="og:description" content="${description}">
<meta property="og:url" content="${base+path}">
<meta property="og:image" content="${base}assets/images/${slug==='about'?'sujeet-kumar':'charcoal-portrait'}.webp">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="${root}assets/icon.svg">
<link rel="stylesheet" href="${root}assets/site.css">
<script type="application/ld+json">${JSON.stringify(schema)}</script>
<script src="${root}assets/site.js" defer></script>
</head><body>${header}
<main>${main}</main>
${footer}</body></html>`;
 if(path) mkdirSync(path,{recursive:true});
 writeFileSync(path+'index.html',html);
 sitemap.push(`<url><loc>${base+path}</loc></url>`);
}
for(const slug of pages) for(const hi of [false,true]) render(hi,slug);
writeFileSync('sitemap.xml','<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+sitemap.join('\n')+'\n</urlset>');
