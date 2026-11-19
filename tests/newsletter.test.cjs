const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const source=fs.readFileSync('assets/js/site.js','utf8');
const handler=source.slice(source.indexOf('  function setupForms()'),source.indexOf('  /* ---------- tally embeds'));
function fixture(response={status:200,ok:true,json:async()=>({ok:true})}, newsletter=true) {
 const listeners={}; let calls=[];let focus=false;
 const email={value:'owner@example.com',setAttribute(k,v){this[k]=v},removeAttribute(k){delete this[k]},focus(){focus=true},addEventListener(k,v){listeners['email:'+k]=v}};
 const status={textContent:'',setAttribute(){}};const button={disabled:false};
 const fields={website:{value:''},company:{value:''},title:{value:''}};
 const form={dataset:{},querySelector(s){if(s==='[data-tally-src]')return null;if(s==='input[type="email"]')return email;if(s==='.tsl-form-status')return status;if(s.startsWith('button'))return button;return fields[(s.match(/name="(.*?)"/)||[])[1]]||null},hasAttribute(k){return k==='data-newsletter'&&newsletter},setAttribute(k,v){this[k]=v},removeAttribute(k){delete this[k]},addEventListener(k,v){listeners[k]=v}};
 const sandbox={document:{querySelectorAll:()=>[form]},fetch:async(url,opts)=>{calls.push({url,payload:JSON.parse(opts.body)});if(response instanceof Error)throw response;return typeof response==='function'?response():response},AbortController,setTimeout,clearTimeout,window:{location:{href:''}}};
 vm.runInNewContext(handler+';setupForms();',sandbox);
 return {form,email,status,button,fields,calls,focused:()=>focus,submit:()=>listeners.submit({preventDefault(){}}),input:()=>listeners['email:input']()};
}
test('success preserves payload and requires confirmation; duplicate submit blocked',async()=>{const f=fixture();f.fields.title.value='';await f.submit();await f.submit();assert.equal(f.calls.length,1);assert.deepEqual(f.calls[0].payload,{email:'owner@example.com',website:'',company:'',title:''});assert.equal(f.calls[0].url,'https://whop-kit-bridge.emaildonovin.workers.dev/subscribe');assert.match(f.status.textContent,/not subscribed until you confirm/);assert.equal(f.form.dataset.state,'success')});
test('pending disables button and prevents concurrent requests',async()=>{let resolve;const f=fixture(()=>new Promise(r=>resolve=r));const task=f.submit();assert.equal(f.button.disabled,true);assert.equal(f.form.dataset.state,'pending');await f.submit();assert.equal(f.calls.length,1);resolve({status:200,ok:true,json:async()=>({ok:true})});await task;assert.equal(f.button.disabled,false)});
test('HTTP 400 exact correction message and focus',async()=>{const f=fixture({status:400});await f.submit();assert.equal(f.status.textContent,"That email doesn't look right — check it and try again");assert.ok(f.focused());assert.equal(f.email['aria-invalid'],'true')});
test('invalid local email never reaches service',async()=>{const f=fixture();f.email.value='bad';await f.submit();assert.equal(f.calls.length,0);assert.ok(f.focused())});
test('all three honeypots transmitted',async()=>{const f=fixture();for(const k in f.fields)f.fields[k].value='trap-'+k;await f.submit();for(const k in f.fields)assert.equal(f.calls[0].payload[k],'trap-'+k)});
test('rate limit gives retry guidance',async()=>{const f=fixture({status:429});await f.submit();assert.equal(f.form.dataset.state,'limited');assert.match(f.status.textContent,/minute/)});
for(const response of [{status:500,ok:false},{status:502,ok:false},new Error('network'),{status:200,ok:true,json:async()=>({ok:false})}])test('service failure directs to monitored address '+String(response.status||response.message),async()=>{const f=fixture(response);await f.submit();assert.equal(f.form.dataset.state,'error');assert.match(f.status.textContent,/donovin@clockout.us/);assert.equal(f.button.disabled,false)});
test('unhandled form shows accessible error and makes no request',async()=>{const f=fixture(undefined,false);await f.submit();assert.equal(f.form.dataset.state,'error');assert.equal(f.calls.length,0)});
