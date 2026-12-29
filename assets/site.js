(()=>{
'use strict';
const measurement = document.documentElement.dataset.ga;
const local = ['localhost','127.0.0.1',''].includes(location.hostname);
const debug = local && new URLSearchParams(location.search).has('debug');
const enabled = debug || (!local && /^G-[A-Z0-9]+$/.test(measurement));
let tracking = false;
function gtag(){window.dataLayer.push(arguments);}
function track(event, attributes={}){
  if(!tracking)return;
  const data={language:document.documentElement.lang,page:document.body.dataset.page,...attributes};
  if(debug){
    (window.studioEvents ||= []).push({event,data});
    console.info(event,data);
  }else gtag('event',event,data);
}
function activate(){
  if(tracking)return;
  tracking=true;
  if(!debug){
    window['ga-disable-'+measurement]=false;
    window.dataLayer ||= [];
    gtag('js',new Date());
    gtag('config',measurement,{send_page_view:false,allow_google_signals:false,
      allow_ad_personalization_signals:false,page_location:location.origin+location.pathname,page_referrer:''});
    const script=document.createElement('script');
    script.async=true;
    script.src='https://www.googletagmanager.com/gtag/js?id='+measurement;
    document.head.append(script);
  }
  track('page_view');
  const item=one('[data-artwork]');
  if(item)track('artwork_view',{artwork:item.dataset.artwork});
}
document.addEventListener('click',e=>{
  const a=e.target.closest('a');
  if(!a)return;
  if(a.hasAttribute('data-wa')){
    const data={placement:a.dataset.wa,artwork:a.dataset.id};
    track('whatsapp_click',data);
    if(data.artwork)track('order_similar_click',data);
  }else if(a.matches('.language'))track('language_change',{target:a.lang});
  else if(a.hostname==='www.instagram.com')track('instagram_click');
});
function consent(){
  if(!enabled)return;
  const panel=one('.consent'),settings=one('.privacy'),key='sujeet-analytics';
  let choice;
  try{choice=localStorage.getItem(key);}catch{}
  panel.hidden=!!choice;
  settings.hidden=false;
  settings.onclick=()=>{panel.hidden=false;panel.querySelector('button').focus();};
  panel.onclick=e=>{
    const value=e.target.dataset.choice;
    if(!value)return;
    try{localStorage.setItem(key,value);}catch{}
    panel.hidden=true;
    if(value==='yes')activate();
    else if(tracking){
      tracking=false;
      window['ga-disable-'+measurement]=true;
      if(!debug)location.reload();
    }
  };
  if(choice==='yes')activate();
}
function navigation(){
  if(location.protocol==='file:'){
    for(const a of all('a[href]')){
      if(a.protocol==='file:'&&a.pathname.endsWith('/'))a.pathname+='index.html';
    }
  }
  const button=one('button.menu'),nav=one('nav');
  function set(open){
    nav.classList.toggle('open',open);
    button.setAttribute('aria-expanded',open);
  }
  button.onclick=()=>set(!nav.classList.contains('open'));
  document.addEventListener('click',e=>{if(!button.contains(e.target))set(false);});
  document.addEventListener('keydown',e=>{
    if(e.key==='Escape'&&nav.classList.contains('open')){set(false);button.focus();}
  });
}
function swipe(el,callback){
  let start;
  el.addEventListener('touchstart',e=>start=e.touches.length===1?e.touches[0]:null,{passive:true});
  el.addEventListener('touchend',e=>{
    if(!start||e.target.closest('video,.lens'))return;
    const dx=start.clientX-e.changedTouches[0].clientX;
    const dy=start.clientY-e.changedTouches[0].clientY;
    if(Math.abs(dx)>Math.max(42,Math.abs(dy)))callback(Math.sign(dx));
    start=null;
  });
}
function carousel(){
  const hero=one('.hero');
  if(!hero)return;
  const slides=all('.print'), captions=all('.caption'), thumbs=all('.thumbs a');
  const controls=one('.controls'), toggle=one('.rotate'), quote=one('.copy .btn');
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  let current=0,timer,visible=false,hover=false,playing=!reduced.matches&&slides.length>1;
  function schedule(){
    clearTimeout(timer);
    toggle.classList.toggle('paused',!playing);
    toggle.setAttribute('aria-label',playing?toggle.dataset.pauseLabel:toggle.dataset.playLabel);
    if(playing&&visible&&!hover&&!document.hidden&&!one('dialog[open]')){
      timer=setTimeout(()=>select(current+1),7000);
    }
  }
  function pause(){playing=false;schedule();}
  function resetPalette(){
    const style=slides[current].querySelector('.inspection').style;
    for(const prop of ['--accent','--wash'])hero.style.setProperty(prop,style.getPropertyValue(prop));
    for(const b of all('.swatches [aria-pressed=true]'))b.setAttribute('aria-pressed','false');
  }
  for(const b of all('.swatches button')){
    b.onclick=()=>{
      pause();
      const active=b.getAttribute('aria-pressed')==='true';
      resetPalette();
      if(active)return;
      b.setAttribute('aria-pressed','true');
      const rgb=b.dataset.color.slice(1).match(/../g).map(v=>parseInt(v,16));
      const tint=fn=>'rgb('+rgb.map(v=>Math.round(fn(v))).join(' ')+')';
      const scale=Math.min(1,94/Math.max(...rgb));
      hero.style.setProperty('--accent',tint(v=>v*scale));
      hero.style.setProperty('--wash',tint(v=>178+v*.30));
    };
  }
  function select(index,manual=false){
    if(index!==current)hero.classList.add('changing');
    current=(index+slides.length)%slides.length;
    const selected=thumbs[current];
    slides.forEach((el,i)=>{
      el.hidden=i!==current;
      captions[i].setAttribute('aria-hidden',el.hidden);
      thumbs[i].setAttribute('aria-current',!el.hidden);
    });
    resetPalette();
    quote.href=selected.dataset.quote;
    quote.dataset.id=selected.dataset.id;
    one('.controls b').textContent=String(current+1).padStart(2,'0');
    controls.style.setProperty('--pct',100*(current+1)/slides.length+'%');
    const strip=one('.thumbs');
    if(strip.scrollWidth>strip.clientWidth)strip.scrollLeft=selected.offsetLeft-thumbs[0].offsetLeft-(strip.clientWidth-selected.clientWidth)/2;
    if(manual){
      playing=false;
      one('.hero .sr').textContent=captions[current].innerText;
      track('carousel_select',{artwork:selected.dataset.id});
    }
    schedule();
  }
  thumbs.forEach((a,i)=>a.onclick=e=>{
    if(e.metaKey||e.ctrlKey||e.shiftKey)return;
    e.preventDefault();
    select(i,true);
  });
  for(const b of all('.controls [data-dir]'))b.onclick=()=>select(current+Number(b.dataset.dir),true);
  toggle.onclick=()=>{playing=!playing;schedule();};
  hero.addEventListener('keydown',e=>{
    if(!['ArrowLeft','ArrowRight'].includes(e.key))return;
    e.preventDefault();
    select(current+(e.key==='ArrowLeft'?-1:1),true);
    if(thumbs.includes(e.target))thumbs[current].focus({preventScroll:true});
    if(e.target.closest('.print'))slides[current].querySelector('.canvas').focus({preventScroll:true});
    if(e.target.closest('.caption'))captions[current].querySelector('a').focus({preventScroll:true});
  });
  hero.addEventListener('focusin',e=>{if(e.target!==toggle)pause();});
  for(const target of all('.prints,.copy .actions,.thumbs,.captions')){
    target.onmouseenter=()=>{hover=true;schedule();};
    target.onmouseleave=()=>{hover=false;schedule();};
  }
  swipe(one('.prints'),step=>select(current+step,true));
  reduced.onchange=pause;
  document.addEventListener('visibilitychange',schedule);
  one('dialog').addEventListener('close',schedule);
  new IntersectionObserver(([entry])=>{
    visible=entry.intersectionRatio>=.35;
    schedule();
  },{threshold:[0,.35]}).observe(hero);
  select(0);
}
function artworkDetail(){
  for(const box of all('.inspection')){
    const photo=box.querySelector('.canvas img'), lens=box.querySelector('.lens');
    lens.style.backgroundImage='url("'+photo.src+'")';
    function move(e){
      const b=photo.getBoundingClientRect();
      for(const [prop,value] of [['--x',(e.clientX-b.left)/b.width],['--y',(e.clientY-b.top)/b.height]]){
        const fraction=(prop==='--x'?1:photo.width/photo.height)/4.7;
        const position=100*(value-fraction/2)/(1-fraction);
        lens.style.setProperty(prop,Math.max(0,Math.min(100,position))+'%');
      }
    }
    photo.addEventListener('pointermove',move);
    photo.addEventListener('pointerleave',e=>{
      if(e.pointerType==='mouse'){
        lens.style.removeProperty('--x');
        lens.style.removeProperty('--y');
      }
    });
    lens.addEventListener('keydown',e=>{
      const axis={w:['--y',-5],s:['--y',5],a:['--x',-5],d:['--x',5]}[e.key];
      if(!axis)return;
      const [prop,step]=axis;
      const pos=parseFloat(getComputedStyle(lens).getPropertyValue(prop));
      lens.style.setProperty(prop,Math.max(0,Math.min(100,pos+step))+'%');
    });
  }
}
function gallery(){
  const dialog=one('#viewer');
  if(!dialog)return;
  const items=new Map(all('[data-media]').map(el=>[el.dataset.media,el.dataset]));
  const cards=all('.collection article');
  const media=one('.media'), image=media.querySelector('img'), player=videoPlayer(media.querySelector('video'));
  const details=one('.details'), source=one('.source'), toggle=one('.toggle'), link=one('dialog .btn');
  let group=[],position=0,film=false;
  for(const button of all('[data-filter]')){
    button.onclick=()=>{
      const filter=button.dataset.filter;
      all('[data-filter]').forEach(b=>b.setAttribute('aria-pressed',b===button));
      cards.forEach(el=>el.hidden=filter!=='all'&&el.dataset.category!==filter);
      track('gallery_filter',{category:filter});
    };
  }
  function display(index,asFilm=film){
    position=(index+group.length)%group.length;
    const id=group[position],item=items.get(id);
    const showFilm=!!item.video&&(asFilm||!item.page);
    player.stop();
    one('#title').textContent=item.title;
    image.hidden=showFilm;
    image.classList.remove('enlarged');
    if(showFilm)player.open(item);
    else{
      image.src=item.src;
      image.alt=item.alt;
      track('artwork_zoom',{artwork:id});
    }
    details.hidden=!item.page;
    details.href=item.page;
    if(location.protocol==='file:'&&item.page)details.pathname+='index.html';
    link.href=item.quote;
    link.dataset.id=id;
    source.hidden=!item.source;
    source.href=item.source;
    toggle.hidden=!item.page||!item.video;
    toggle.textContent=document.documentElement.lang==='hi'?(showFilm?'चित्र देखें':'वीडियो देखें'):(showFilm?'View painting':'Watch video');
    all('.media button').forEach(b=>b.hidden=group.length<2);
  }
  toggle.onclick=()=>display(position,!image.hidden);
  image.onclick=()=>image.classList.toggle('enlarged');
  image.onpointermove=e=>{
    image.style.setProperty('--x',100*e.offsetX/image.width+'%');
    image.style.setProperty('--y',100*e.offsetY/image.height+'%');
  };
  for(const target of all('[data-zoom],[data-play]')){
    target.onclick=e=>{
      if(e.ctrlKey||e.metaKey)return;
      e.preventDefault();
      film=!!target.dataset.play;
      const id=target.dataset.play||target.dataset.zoom;
      if(film)group=[...new Set(all('[data-play]').map(el=>el.dataset.play))];
      else if(target.closest('.print'))group=all('.print').map(el=>el.dataset.id);
      else if(target.closest('article'))group=cards.filter(el=>!el.hidden).map(el=>el.dataset.id);
      else group=[id];
      dialog.showModal();
      display(group.indexOf(id));
    };
  }
  dialog.addEventListener('close',player.stop);
  dialog.onclick=e=>{if(e.target===dialog)dialog.close();};
  dialog.onkeydown=e=>{
    if(e.target.matches('video'))return;
    if(e.key==='ArrowRight')display(position+1);
    if(e.key==='ArrowLeft')display(position-1);
  };
  all('.media [data-dir]').forEach(b=>b.onclick=()=>display(position+Number(b.dataset.dir)));
  swipe(media,step=>display(position+step));
}
function videoPlayer(el){
  const failure=one('.failure');
  function stop(){
    el.hidden=true;
    el.onplay=el.onended=el.onerror=null;
    if(el.hasAttribute('src')){
      el.pause();
      el.removeAttribute('src');
      el.load();
    }
    failure.hidden=true;
  }
  function open(item){
    el.hidden=false;
    el.setAttribute('aria-label',item.alt);
    el.poster=item.src;
    el.src=item.video;
    el.onerror=()=>failure.hidden=false;
    el.onplay=()=>{track('video_start',{artwork:item.media});el.onplay=null;};
    el.onended=()=>track('video_complete',{artwork:item.media});
    el.play().catch(err=>{if(err.name==='NotSupportedError')failure.hidden=false;});
  }
  return {open,stop};
}
const one=selector=>document.querySelector(selector);
const all=selector=>[...document.querySelectorAll(selector)];
navigation();
consent();
carousel();
artworkDetail();
gallery();
})();
