import {icon} from './icons.mjs';
export function commission(c){
  const {t,tr,services,page}=c;
  return `<section class="tint"><div class="wrap section duo">
  <div><p class="kicker">${t('Custom commissions','आपकी पसंद के चित्र')}</p><h2>${t('Made from your memories','आपकी यादों से')}</h2>
  <p>${t('Start with a photo you love. Choose the people and details you want to keep, and I’ll help you find the right size and medium.','अपनी पसंद की तस्वीर से शुरुआत करें। बताएँ कि किन लोगों और बारीकियों को रखना है। मैं आकार और माध्यम चुनने में मदद करूँगा।')}</p>
  <div class="actions">${c.order('reference',null,t('Send a photo on WhatsApp','WhatsApp पर फ़ोटो भेजें'),t('I’d like to use my own photo.','मैं अपनी फ़ोटो से चित्र बनवाना चाहता हूँ।'))}</div></div>
  <div class="commission-list">${Object.entries(services).map(([s,copy])=>`<a href="${page(s)}">${tr(copy[0])}${icon('out')}</a>`).join('')}</div></div></section>`;
}
export function about(c){
  const {t,tr,artist,slug,root,settings}=c;
  const h=slug?'h1':'h2';
  return `<section id="about" class="tint"><div class="wrap section bio">
  <img src="${root}assets/images/sujeet-kumar.webp" loading="lazy" alt="${t('Sujeet Kumar','सुजीत कुमार')}" width="800" height="885">
  <div><p class="kicker">${t('The artist','कलाकार')}</p><${h}>${t('Meet Sujeet Kumar','सुजीत कुमार से मिलें')}</${h}>
  <p>${tr(artist.intro)}</p><p>${t('I draw portraits in pencil and charcoal. Beyond the studio, I paint the boats and steps along the river, village scenes and larger murals. I also work in watercolour, acrylic and oil.', 'मैं पेंसिल और चारकोल से पोर्ट्रेट बनाता हूँ। नदी किनारे की नावें, घाट की सीढ़ियाँ और गाँव के दृश्य भी मेरे पसंदीदा विषय हैं। मैं जलरंग, ऐक्रेलिक और तेल रंगों में काम करता हूँ और भित्ति चित्र भी बनाता हूँ।')}</p>
  <a class="text-link" href="${settings.instagram}">${icon('insta')} @sketchartistrj</a></div></div></section>`;
}
export function processSteps(c){
  const {t}=c;
  const steps=[
    ['M5 6h28v26H5z M5 26l9-10 8 8 4-4 7 7 M25 11a2 2 0 1 0 0 4 2 2 0 1 0 0-4',t('Share a photo','फ़ोटो भेजें'),t('Send a clear reference on WhatsApp with your city and any gift date.','WhatsApp पर साफ़ फ़ोटो के साथ अपना शहर और ज़रूरी तारीख भेजें।')],
    ['M5 34l2-9L27 5l7 7-20 20z M8 25l6 6 M23 9l7 7 M11 28l15-15',t('Choose a style','शैली चुनें'),t('Tell me which piece caught your eye. We’ll discuss size, medium and price.','अपना पसंदीदा चित्र बताएँ। हम आकार, माध्यम और कीमत पर बात करेंगे।')],
    ['M5 7h30v26H5z M5 15h30 M20 7v26 M20 7Q4 -5 10 7 M20 7Q35 -5 30 7',t('Confirm your order','ऑर्डर तय करें'),t('Agree on the quote, payment terms, completion date and delivery before booking.','बुकिंग से पहले कीमत, भुगतान, समय और डिलीवरी की पुष्टि कर लें।')]
  ];
  return `<section class="wrap section" id="order"><h2>${t('From photo to artwork','फ़ोटो से चित्र तक')}</h2><ol>${steps.map(([d,title,copy])=>`<li><svg viewBox="0 0 40 40" aria-hidden="true"><path d="${d}"/></svg><h3>${title}</h3><p>${copy}</p></li>`).join('')}</ol></section>`;
}
export function closing(c){
  const {t,tr,order,page}=c;
  return `<section id="faq" class="wrap section duo"><h2>${t('Frequently asked questions','अक्सर पूछे जाने वाले सवाल')}</h2>
  <div>${c.faq.map(([q,a])=>`<details><summary>${tr(q)}</summary><p>${tr(a)}</p></details>`).join('')}</div></section>
  <section class="tint closing section"><h2>${t('What would you like me to draw?','आप क्या बनवाना चाहेंगे?')}</h2><div class="actions">${order('closing',c.item)}<a href="${page('contact')}">${t('Contact details','संपर्क विवरण')}${icon('arrow')}</a></div></section>`;
}
