import assert from 'node:assert/strict';
import {readFile, stat} from 'node:fs/promises';
import vm from 'node:vm';

const root = new URL('../',import.meta.url);
const context = vm.createContext({window:{}});
for (const name of ['content','studio-data','residence','studio']) {
  const code = await readFile(new URL(name+'.js',root),'utf8');
  vm.runInContext(code,context,{timeout:1000,filename:name+'.js'});
}
const {industries,programs,studio} = context.window.ACUMELO;
const {sectors,services,plans,works} = studio;
const ids = list => new Set(list.map(item => item.id));
const bilingual = value => assert(value?.ko?.trim() && value?.en?.trim(),JSON.stringify(value));
assert.deepEqual(new Set(Object.keys(sectors)),ids(industries));
for(const items of [services,plans,works]) assert.equal(ids(items).size,items.length);
assert.deepEqual(ids(services),new Set(['video','design','workflow','social','agent','interactive']));
const media = new Set(['campaigns.png']);
for(const s of services){
  for(const key of ['title','description','steps']) bilingual(s[key]);
  assert(['production','automation','development'].includes(s.kind));
  const icon=s.icon==='design'?'field-design':'industry-'+s.icon;
  assert((await stat(new URL('assets/studio/'+icon+'.svg',root))).size);
}
for (const [id,offers] of Object.entries(sectors)) {
  assert(programs.some(p=>p.industryId===id));
  for (const key of ['video','design','social','agent','workflow','review']) bilingual(offers[key]);
}
for(const cycle of ['single','monthly']) {
  const group=plans.filter(p=>p.cycle===cycle);
  assert.equal(group.length,3);
  for (const item of group) {
    assert(!Object.hasOwn(item, 'price'), 'Do not include pricing in public plans');
    for (const n of [item.videos,item.images]) assert(Number.isInteger(n) && n>0);
    bilingual(item.scope);bilingual(item.audience);
  }
}
for (const work of works) {
  assert(ids(industries).has(work.industry) && ids(services).has(work.service));
  bilingual(work.title); bilingual(work.description);
  assert(['video','design','automation','xr'].includes(work.category));
  if(work.category==='video')for(const ext of ['mp4','png'])media.add(work.id+'.'+ext);
}
for (const name of media) assert((await stat(new URL('assets/portfolio/'+name,root))).size>0,name);
console.log('Studio checks passed:',Object.keys(sectors).length,'industries,',plans.length,'plans,',works.length,'demos.');
