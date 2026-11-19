const {chromium}=require(process.env.CLOCKOUT_PLAYWRIGHT_MODULE || 'playwright');
const fs=require('node:fs');
const assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({headless:true,executablePath:process.env.CLOCKOUT_CHROME || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',args:['--no-sandbox']});
 const routes=['/','/services/','/how-it-works/','/about/','/contact/','/blog/','/privacy/','/404.html','/blog/the-free-look/','/blog/missed-calls-are-a-process-problem/','/blog/ai-with-a-person-in-charge/'];
 const report={routes:[],nojs:[],performance:[],interactions:[],baseline:[]};
 const base=process.env.CLOCKOUT_AUDIT_URL || 'http://127.0.0.1:8873';
 const context=await browser.newContext();await context.route('**/*',r=>r.request().url().startsWith(base)?r.continue():r.abort());
 const page=await context.newPage();const errors=[];page.on('pageerror',e=>errors.push(e.message));
 for(const width of [390,1440]){
  await page.setViewportSize({width,height:width===390?844:1000});
  for(const route of routes){
   const response=await page.goto(base+route+'?final=1');await page.evaluate(()=>document.fonts.ready);
   await page.keyboard.press('Tab');
   const item=await page.evaluate(()=>({route:location.pathname,width:innerWidth,overflow:document.documentElement.scrollWidth-innerWidth,h1:document.querySelector('h1')?.innerText,focus:getComputedStyle(document.activeElement).outlineStyle,hiddenHeadings:[...document.querySelectorAll('h1,h2,h3')].filter(e=>getComputedStyle(e).opacity==='0').length,targets:[...document.querySelectorAll('a,button,input[type=email]')].filter(e=>{let r=e.getBoundingClientRect();return r.width>0&&r.height>0&&r.height<43.5&&!e.closest('[data-framer-name="Article"]')}).map(e=>({text:e.innerText?.slice(0,35),h:e.getBoundingClientRect().height})).slice(0,15),postCTA:(()=>{let a=document.querySelector('[data-framer-name="Post CTA"]'),h=document.querySelector('#more h2');return a&&h?{clearance:h.getBoundingClientRect().top-a.getBoundingClientRect().bottom}:null})()}));
   item.status=response.status();report.routes.push(item);
   await page.screenshot({path:'/tmp/clockout-'+width+'-'+(route.replaceAll('/','-')||'home')+'.png',fullPage:true});
  }
 }
 // Current branch's known aliases, in both widths.
 for(const width of [390,1440]){await page.setViewportSize({width,height:900});for(const id of ['how','layers','agents','traces']){await page.goto(base+'/services/#'+id);await page.evaluate(()=>document.fonts.ready);report.interactions.push(await page.evaluate(id=>({check:'anchor',width:innerWidth,id,top:document.getElementById(id).getBoundingClientRect().top}),id))}}
 // FAQ keyboard operation, filter membership and mobile CTA clearance.
 await page.goto(base+'/services/');const faq=page.locator('.tsl-faq_q').first();await faq.focus();await faq.press('Enter');assert.equal(await faq.getAttribute('aria-expanded'),'true');report.interactions.push({check:'FAQ Enter',pass:true});
 await page.goto(base+'/blog/');await page.getByRole('button',{name:'All',exact:true}).click();assert.equal(await page.locator('[data-framer-name="Posts Grid [cards]"] > a:visible').count(),3);await page.getByRole('button',{name:'Process',exact:true}).press('Enter');assert.equal(await page.locator('[data-framer-name="Posts Grid [cards]"] > a:visible').count(),1);report.interactions.push({check:'Blog All=3, Process=1',pass:true});
 // Browser-level newsletter mock: interception prevents live subscribers.
 for(const status of [200,400,429,502]){
  await page.route('**/subscribe',r=>r.fulfill({status,contentType:'application/json',body:JSON.stringify(status===200?{ok:true}:{error:'test'})}));
  await page.goto(base+'/');const f=page.locator('form[data-newsletter]').first();await f.locator('input[type=email]').fill('owner@example.com');await f.locator('button').click();await page.waitForFunction(()=>document.querySelector('form[data-newsletter]').dataset.state!=='pending');const observed=await f.getAttribute('data-state');report.interactions.push({check:'newsletter '+status,state:observed,focused:await page.locator('input[type=email]').evaluate(e=>e===document.activeElement),message:await f.locator('.tsl-form-status').innerText()});await page.unroute('**/subscribe');
 }
 // No JS: inspect every route, use native table and readable FAQ answers.
 const nj=await browser.newContext({javaScriptEnabled:false,viewport:{width:390,height:844}});await nj.route('**/*',r=>r.request().url().startsWith(base)?r.continue():r.abort());const np=await nj.newPage();
 for(const route of routes){await np.goto(base+route);report.nojs.push({route,h1:await np.locator('h1').innerText(),visible:await np.locator('h1').isVisible(),overflow:await np.evaluate(()=>document.documentElement.scrollWidth-innerWidth)});}
 await np.goto(base+'/contact/');assert(await np.getByRole('link',{name:'Open the form on Tally',exact:true}).isVisible());report.interactions.push({check:'Blocked Tally and no JS direct fallback',pass:true});
 // Reduced motion computed styles, plus functional method linkage.
 await page.emulateMedia({reducedMotion:'reduce'});await page.goto(base+'/');await page.locator('#method-step-3').scrollIntoViewIfNeeded();await page.waitForTimeout(100);report.interactions.push(await page.evaluate(()=>({check:'reduced motion and Method',reduced:matchMedia('(prefers-reduced-motion: reduce)').matches,layer:[...document.querySelectorAll('.tsl-stack_visual [data-k]')].filter(x=>x.classList.contains('is-current')).map(x=>x.getAttribute('data-k')),animation:getComputedStyle(document.querySelector('.tsl-stack_item')).animationName})));
 // Mobile lab only: 4x CPU, 150ms RTT, 1.6Mbps down, 750Kbps up.
 const pc=await browser.newContext({viewport:{width:390,height:844},isMobile:true,deviceScaleFactor:1});await pc.route('**/*',r=>r.request().url().startsWith(base)?r.continue():r.abort());await pc.addInitScript(()=>{window.metrics={lcp:0,cls:0,events:[]};new PerformanceObserver(l=>l.getEntries().forEach(e=>window.metrics.lcp=e.startTime)).observe({type:'largest-contentful-paint',buffered:true});new PerformanceObserver(l=>l.getEntries().forEach(e=>{if(!e.hadRecentInput)window.metrics.cls+=e.value})).observe({type:'layout-shift',buffered:true});new PerformanceObserver(l=>l.getEntries().forEach(e=>window.metrics.events.push({name:e.name,duration:e.duration}))).observe({type:'event',buffered:true,durationThreshold:16})});const pp=await pc.newPage();const cdp=await pc.newCDPSession(pp);await cdp.send('Network.enable');await cdp.send('Network.setCacheDisabled',{cacheDisabled:true});await cdp.send('Emulation.setCPUThrottlingRate',{rate:4});await cdp.send('Network.emulateNetworkConditions',{offline:false,latency:150,downloadThroughput:200000,uploadThroughput:93750});
 for(const route of ['/','/services/','/blog/the-free-look/']){await pp.goto(base+route,{waitUntil:'networkidle'});await pp.evaluate(()=>document.fonts.ready);await pp.waitForTimeout(1500);const nav=pp.locator('.tsl-nav_toggle:visible').first();if(await nav.count())await nav.click();await pp.waitForTimeout(100);report.performance.push(await pp.evaluate(()=>({route:location.pathname,...window.metrics,navigation:performance.getEntriesByType('navigation').map(n=>({duration:n.duration,domContentLoaded:n.domContentLoadedEventEnd})),resources:performance.getEntriesByType('resource').length})));}
 assert.equal(report.routes.filter(x=>x.overflow||x.hiddenHeadings||x.targets.length).length,0,'responsive geometry and standalone targets');assert.equal(report.nojs.filter(x=>!x.visible||x.overflow).length,0,'no-JS content');assert.equal(errors.length,0,'browser runtime errors');report.errors=errors;fs.writeFileSync('/tmp/clockout-browser-report.json',JSON.stringify(report,null,2));console.log(JSON.stringify({routes:report.routes.length,nojs:report.nojs.length,errors,overflows:report.routes.filter(x=>x.overflow),smallTargets:report.routes.filter(x=>x.targets.length),performance:report.performance,interactions:report.interactions},null,2));await browser.close();
})().catch(e=>{console.error(e);process.exit(1)});
