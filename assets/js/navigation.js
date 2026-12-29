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
