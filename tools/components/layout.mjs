import {icon,mark} from './icons.mjs';
import {theme} from '../utilities/context.mjs';
import {head} from '../seo/index.mjs';
export function layout(c,a,main){
  const {t,tr,root,page,hi,slug,settings,services,order}=c;
  const logo=`<a class="brand" href="${page()}" lang="en">Sujeet Arts${mark}</a>`;
  const nav=[['gallery',t('Collection','गैलरी')],['studio',t('Studio','स्टूडियो')],['about',t('Artist','कलाकार')],['order',t('How to order','ऑर्डर कैसे करें')],['faq',t('FAQs','सवाल')]];
  const links=nav.filter(([id])=>id!=='studio'||c.films.length).map(([id,label])=>`<a href="${slug?page():''}#${id}">${label}</a>`).join('');
  return `<!doctype html>
<html lang="${t('en','hi')}" data-ga="${settings.measurementId}"><head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
${head(c,a)}
<link rel="icon" href="${root}assets/icon.svg">
${!slug?`<link rel="preload" as="image" fetchpriority="high" href="${root}assets/images/desk-small.webp" media="(max-width:780px)">
<link rel="preload" as="image" fetchpriority="high" href="${root}assets/images/desk.webp" media="(min-width:781px)">`:''}
<noscript><style>.controls,.lens,.expand,.filters button,.bar .menu,.swatches button{display:none!important}.swatches{visibility:hidden}@media(max-width:960px){.bar{height:auto;flex-wrap:wrap;padding-block:10px}.bar nav{position:static;display:flex;order:3;flex-wrap:wrap;padding:0;box-shadow:none;gap:4px;font-size:14px}}</style></noscript>
<link rel="stylesheet" href="${root}assets/site.css">
<script src="${root}assets/site.js" defer></script>
</head>
<body data-page="${slug||'home'}" style="${theme(a||c.slides[0])}">
<a class="skip" href="#main">${t('Skip to content','मुख्य भाग पर जाएँ')}</a>
<header><div class="wrap bar">${logo}
<nav id="nav">${links}</nav>
<div class="actions"><a class="language" href="${page(slug,!hi)}" lang="${t('hi','en')}">${icon('globe')}${t('हिन्दी','English')}</a>
${order('header',a,'WhatsApp')}<button class="menu" aria-label="${t('Menu','मेनू')}" aria-expanded="false" aria-controls="nav">${icon('menu')}${icon('close')}</button></div></div></header>
<main id="main">${main}</main>
<footer><div class="wrap foot"><div>${logo}<p>${t('Lanka, Varanasi, India','लंका, वाराणसी, भारत')}</p>
<a href="${settings.instagram}">${icon('insta')} @sketchartistrj</a></div>
<div>${Object.entries(services).map(([s,v])=>`<a href="${page(s)}">${tr(v[0])}</a>`).join('')}</div>
<div>${['gallery','about','contact'].map((s,i)=>`<a href="${page(s)}">${t(['Collection','About Sujeet','Contact'][i],['गैलरी','परिचय','संपर्क'][i])}</a>`).join('')}
<button class="privacy" hidden>${t('Analytics settings','एनालिटिक्स सेटिंग')}</button></div>
${order('footer',a,t('Get a quote','कीमत पूछें'))}</div></footer>
<aside class="consent" hidden aria-label="${t('Analytics choice','एनालिटिक्स विकल्प')}"><p>${t('May we use Google Analytics cookies to see which artworks lead to enquiries? You can change your choice in the footer.','क्या हम Google Analytics कुकीज़ से यह जान सकते हैं कि किन चित्रों पर पूछताछ होती है? आप नीचे सेटिंग बदल सकते हैं।')}</p><button data-choice="no">${t('Decline','नहीं')}</button><button data-choice="yes">${t('Allow analytics','अनुमति दें')}</button></aside>
</body></html>\n`;
}
