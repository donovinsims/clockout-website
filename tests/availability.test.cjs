const {test}=require('node:test');const assert=require('node:assert/strict');const vm=require('node:vm');const fs=require('node:fs');
const script=fs.readFileSync('assets/js/availability.js','utf8');
function run(now,dismissed=false){let click;const p={textContent:''};const a={hidden:true,querySelector:s=>s==='p, span'?p:{addEventListener:(_k,fn)=>click=fn}};vm.runInNewContext(script,{document:{querySelectorAll:()=>[a]},Date:{parse:Date.parse,now:()=>Date.parse(now)},localStorage:{getItem:()=>dismissed?'1':null,setItem(){}}});return {a,p,click}}
test('shown through December 31 Central time; expiry at January 1',()=>{assert.equal(run('2026-12-31T23:59:59-06:00').a.hidden,false);assert.equal(run('2027-01-01T00:00:00-06:00').a.hidden,true);assert.equal(run('2027-02-01').a.hidden,true)});
test('dismissal persists and button works',()=>{assert.equal(run('2026-11-18',true).a.hidden,true);const f=run('2026-11-18');f.click();assert.equal(f.a.hidden,true)});
