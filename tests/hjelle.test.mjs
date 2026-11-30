import test from 'node:test';
import assert from 'node:assert/strict';
import '../public/hjelle-catalog.js';
const H=globalThis.NovooiHjelle;
test('Hjelle audited primary excludes truncated archives and unrelated Siesta families',()=>{
 const s=H.spec(73613),files=[{id:s.file,productId:73613},{id:'trio',productId:73613},{id:'fiora',productId:73613},{id:'other-brand',productId:1}];
 assert.deepEqual(H.files(files).map(f=>f.id),[s.file,'other-brand']);
 assert.equal(H.target(73613),'LK Hjelle - Siesta Classic - armrest.dwg');
 assert.equal(H.models([{rec:{productId:73613,drive:s.file,entry:H.target(73613)}},{rec:{productId:73613,drive:'trio',entry:'Trio.dwg'}}]).length,1);
});
test('Arena and Hal switch exact geometry, excluding chaise, ottoman and other store products',()=>{
 for(const id of [57636,58080]){const s=H.spec(id),terms=Object.keys(s.models);assert.equal(terms.length,2);assert.notEqual(H.target(id,{[s.attribute]:terms[0]}),H.target(id,{[s.attribute]:terms[1]}));for(const e of H.entries(s))assert.match(e,/seater/);assert.equal(H.models([{rec:{productId:id,drive:s.file,entry:'ottoman.dwg'}}]).length,0);}
});
test('all seven currently unreadable products expose no broken primary; unrelated catalogue remains intact',()=>{
 for(const id of [56517,57461,58001,57462,58111,58132,61604]){assert.equal(H.spec(id).unavailable,true);assert.equal(H.files([{id:'broken',productId:id}]).length,0);assert.equal(H.models([{rec:{productId:id,drive:'broken'}}]).length,0);assert.equal(H.target(id),null)}
 assert.equal(H.files([{id:'valid-other',productId:123}]).length,1);
});
