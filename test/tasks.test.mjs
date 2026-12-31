import test from 'node:test'; import assert from 'node:assert';
test('toggle logic',()=>{const t=[{id:'1',done:false}].map(x=>x.id==='1'?{...x,done:!x.done}:x);assert.equal(t[0].done,true);});
