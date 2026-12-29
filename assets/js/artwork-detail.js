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
