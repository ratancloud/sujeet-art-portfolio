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
