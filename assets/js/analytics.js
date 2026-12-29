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
