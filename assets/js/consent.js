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
