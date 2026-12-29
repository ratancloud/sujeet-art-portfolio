import {test} from 'node:test';
import assert from 'node:assert/strict';
import {existsSync,readFileSync} from 'node:fs';
import {catalog,paths} from '../tools/content.mjs';
import {validate,loadData} from '../tools/utilities/data.mjs';
import {generate,publicFiles} from '../tools/build.mjs';
import {route} from '../tools/utilities/context.mjs';
const data=catalog();
const files=generate(data);
test('all published pages use matching canonical, language alternates and sitemap entries',()=>{
  const entries=paths(data);
  assert.equal(entries.length,16+2*data.art.length);
  const locs=[...files['sitemap.xml'].matchAll(/<loc>(.*?)<\/loc>/g)].map(m=>m[1]);
  assert.equal(new Set(locs).size,entries.length);
  for(const [slug,hi,a] of entries){
    const path=route(slug,hi),url=data.settings.base+path,html=files[path+'index.html'];
    assert(locs.includes(url));
    assert(html.includes('rel="canonical" href="'+url+'"'));
    assert(html.includes('hreflang="'+(hi?'en':'hi')+'" href="'+data.settings.base+route(slug,!hi)+'"'));
    assert.equal(html.match(/<h1>/g)?.length,1);
    assert(!html.includes('undefined'));
    const graph=JSON.parse(html.match(/application\/ld\+json">(.*?)<\/script>/s)[1])['@graph'];
    if(a)assert(graph.some(item=>item['@type']==='VisualArtwork'&&item.name===a.title[+hi]));
    assert(html.includes('https://wa.me/'+data.settings.phone));
    for(const [,attr] of html.matchAll(/(?:href|src)="([^"]+)"/g)){
      if(/^(https?:|#)/.test(attr))continue;
      let relative=new URL(attr,url).pathname.slice(1);
      if(!relative||relative.endsWith('/'))relative+='index.html';
      assert(Object.hasOwn(files,relative)||existsSync(relative),path+' → '+relative);
    }
  }
});
test('reordering and archive preserve stable IDs and leave unpublished media out of releases',()=>{
  const input=loadData();
  const target=input.records.find(a=>a.category!=='video');
  target.order=-1;
  assert.equal(validate(input).art[0].id,target.id);
  target.archived=true;
  const updated=validate(input);
  assert(!paths(updated).some(([, ,a])=>a?.id===target.id));
  assert(!publicFiles(updated).has('assets/images/'+target.image+'.webp'));
});
test('invalid records are rejected before generating pages',()=>{
  for(const bad of [{alt:['English','']},{palette:['red','blue']},{image:'missing-test-image'},{focus:[101,0]},{instagram:'javascript:invalid'}]){
    const input=loadData();
    Object.assign(input.records[0],bad);
    assert.throws(()=>validate(input));
  }
  const input=loadData();
  input.records.push(input.records[0]);
  assert.throws(()=>validate(input),/unique/);
});
test('HTML input is escaped and cannot terminate the structured data',()=>{
  const input=loadData();
  input.records[0].title[0]='</script><img src=x>';
  assert(!generate(validate(input))['index.html'].includes('</script><img src=x>'));
});
test('checked in pages and runtime bundles are current',()=>{
  for(const [file,output] of Object.entries(files)){
    assert.equal(readFileSync(file,'utf8').replaceAll('\r',''),output.replaceAll('\r',''),file);
  }
});
