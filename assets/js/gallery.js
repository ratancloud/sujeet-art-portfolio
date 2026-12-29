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
