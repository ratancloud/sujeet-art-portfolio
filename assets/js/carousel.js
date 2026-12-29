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
