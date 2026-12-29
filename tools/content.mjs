import {loadData,validate} from './utilities/data.mjs';
import {artPath} from './utilities/context.mjs';
export function catalog(){
  return validate(loadData());
}
export function paths(data){
  const routes=['','gallery','about','contact',...Object.keys(data.services)];
  const entries=[...routes.map(slug=>[slug]),...data.art.map(a=>[artPath(a),a])];
  return entries.flatMap(([slug,a])=>[false,true].map(hi=>[slug,hi,a]));
}
