import {esc,route,artPath} from '../utilities/context.mjs';
import {defaults} from '../utilities/meta.mjs';
export function head(c,a){
  const {t,raw,settings,slug,hi,artist,services,path,films}=c;
  const {base}=settings;
  const url=base+path;
  const service=services[slug];
  const [title,description]=a?[raw(a.title)+' | '+raw(a.medium||settings.categories[a.category])+' · Sujeet Arts',raw(a.description)]:
    service?[raw(service[0])+' | Sujeet Arts, '+t('Varanasi','वाराणसी'),raw(service[1])]:
    defaults(t,t('Meet Sujeet Kumar','सुजीत कुमार से मिलें'),t('Commission a portrait','अपना पोर्ट्रेट बनवाएँ'),raw(artist.intro))[slug];
  const cover=a?.image||(slug==='about'?'sujeet-kumar':slug==='charcoal-portrait'?c.art.find(w=>w.id==='charcoal-portrait')?.image:null)||c.slides[0].image;
  const image=base+'assets/images/'+cover+'.webp';
  const profile={'@type':'Person','@id':base+'#artist',name:artist.name,jobTitle:'Artist',sameAs:[settings.instagram],image:base+'assets/images/sujeet-kumar.webp',workLocation:{'@type':'Place',name:'Lanka, Varanasi, India'}};
  const website={'@type':'WebSite','@id':base+'#site',url:base,name:'Sujeet Arts',creator:{'@id':profile['@id']}};
  const web={'@type':'WebPage','@id':url+'#page',name:title,description,url,inLanguage:t('en','hi'),isPartOf:{'@id':website['@id']},about:{'@id':profile['@id']},image};
  const graph=[profile,website,web];
  if(a||service){
    const item={'@id':url+'#item',url,description};
    if(a)Object.assign(item,{'@type':'VisualArtwork',name:raw(a.title),creator:{'@id':profile['@id']},image:{'@type':'ImageObject',contentUrl:image,width:a.width,height:a.height,caption:raw(a.alt)},...(a.medium?{artMedium:raw(a.medium)}:{})});
    else Object.assign(item,{'@type':'Service',name:raw(service[0]),provider:{'@id':profile['@id']}});
    graph.push(item);
    web.mainEntity={'@id':item['@id']};
  }
  if(slug){
    const crumbs=[[t('Home','होम'),base+route('',hi)]];
    if(a)crumbs.push([t('Gallery','गैलरी'),base+route('gallery',hi)]);
    crumbs.push([a?raw(a.title):title,url]);
    graph.push({'@type':'BreadcrumbList',itemListElement:crumbs.map(([name,item],i)=>({'@type':'ListItem',position:i+1,name,item}))});
  }
  for(const f of films.filter(f=>!slug||slug==='gallery'||f===a)){
    graph.push({'@type':'VideoObject',name:raw(f.title),description:raw(f.alt),thumbnailUrl:base+'assets/images/'+f.image+'.webp',contentUrl:base+'assets/videos/'+f.video.file+'.mp4',uploadDate:f.video.date,duration:'PT'+Math.ceil(f.video.seconds)+'S'});
  }
  return `<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<link rel="canonical" href="${url}">
${['en','hi','x-default'].map(l=>`<link rel="alternate" hreflang="${l}" href="${base+route(slug,l==='hi')}">`).join('\n')}
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:type" content="website">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${image}">
<meta name="twitter:card" content="summary_large_image">
<script type="application/ld+json">${JSON.stringify({'@context':'https://schema.org','@graph':graph}).replaceAll('<','\\u003c')}</script>`;
}
export function discovery(data,paths){
  const base=data.settings.base;
  const entries=paths.map(([slug,hi,a])=>{
    const images=a?[a]:!slug||slug==='gallery'?data.items:[];
    return `<url><loc>${base+route(slug,hi)}</loc>${images.map(w=>`<image:image><image:loc>${base}assets/images/${w.image}.webp</image:loc></image:image>`).join('')}</url>`;
  });
  return {'robots.txt':`User-agent: *\nAllow: /\n\nSitemap: ${base}sitemap.xml\n`,
    'sitemap.xml':`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n${entries.join('\n')}\n</urlset>\n`};
}
