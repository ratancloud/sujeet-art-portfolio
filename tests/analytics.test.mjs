import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';

function setup(id='G-EXAMPLE'){
  const saved=new Map(), scripts=[], listeners={};
  const panel={hidden:true,querySelector:()=>({focus(){}})};
  const button={hidden:true};
  const browser={
    location:{hostname:'www.sujeetarts.shop',origin:'https://www.sujeetarts.shop',pathname:'/',reload(){}},
    localStorage:{getItem:key=>saved.get(key),setItem:(key,value)=>saved.set(key,value)},
    document:{
      documentElement:{lang:'en',dataset:{ga:id}},body:{dataset:{page:'home'}},
      addEventListener:(name,fn)=>{listeners[name]=fn;},
      createElement:()=>({}),head:{append:el=>scripts.push(el)}
    },
    one:selector=>({'.consent':panel,'.privacy':button})[selector]
  };
  browser.window=browser;
  const sources=['analytics','consent'].map(name=>readFileSync(`assets/js/${name}.js`,'utf8'));
  runInNewContext(sources.join('\n')+'\nconsent();',browser);
  return {
    panel,button,scripts,
    choose:choice=>panel.onclick({target:{dataset:{choice}}}),
    click:()=>listeners.click({target:{closest:()=>({hasAttribute:name=>name==='data-wa',
      href:'https://wa.me/123456?text=PRIVATE',dataset:{wa:'hero',id:'example'}})}}),
    events:()=>Array.from(browser.dataLayer||[]).filter(args=>args[0]==='event')
  };
}
test('missing measurement ID disables the consent prompt and tag',()=>{
  const app=setup('');
  app.click();
  assert(app.panel.hidden&&app.button.hidden);
  assert.equal(app.scripts.length,0);
  assert.equal(app.events().length,0);
});
test('analytics waits for opt-in and honours withdrawal',()=>{
  const app=setup();
  assert.equal(app.panel.hidden,false);
  app.click();
  app.choose('no');
  app.click();
  assert.equal(app.scripts.length,0);
  assert.equal(app.events().length,0);
  app.button.onclick();
  app.choose('yes');
  app.click();
  assert.equal(app.scripts.length,1);
  assert.deepEqual(app.events().map(e=>e[1]),['page_view','whatsapp_click','order_similar_click']);
  assert.equal(app.events()[1][2].placement,'hero');
  assert.doesNotMatch(JSON.stringify(app.events()),/PRIVATE|123456|wa\.me/);
  app.choose('no');
  app.click();
  assert.equal(app.events().length,3);
});
