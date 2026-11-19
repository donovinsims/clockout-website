/* Focused rendered regressions found during the release review. Uses an existing Playwright installation. */
const assert = require('node:assert/strict');
const fs = require('node:fs');
const { chromium } = require(process.env.CLOCKOUT_PLAYWRIGHT_MODULE || 'playwright');
const base = process.env.CLOCKOUT_AUDIT_URL || 'http://127.0.0.1:8893';
(async () => {
  const browser = await chromium.launch({headless:true,executablePath:process.env.CLOCKOUT_CHROME || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',args:['--no-sandbox']});
  const context = await browser.newContext();
  await context.route('**/*', route => route.request().url().startsWith(base) ? route.continue() : route.abort());
  const page = await context.newPage();
  const checks = [];
  for (const width of [390,1440]) {
    await page.setViewportSize({width,height:900});
    for (const route of ['/','/services/','/how-it-works/','/about/','/contact/','/blog/','/blog/the-free-look/','/blog/missed-calls-are-a-process-problem/','/blog/ai-with-a-person-in-charge/']) {
      await page.goto(base+route);
      assert(await page.locator('.co-footer').isVisible(), `${width} ${route}: footer is visible`);
      const labels = await page.locator('form[data-newsletter] button').evaluateAll(buttons => buttons.map(button => {
        const label=button.querySelector('.tsl-btn') || button;
        return {width:button.getBoundingClientRect().width,height:label.getBoundingClientRect().height,whiteSpace:getComputedStyle(label).whiteSpace};
      }));
      for (const label of labels) {
        assert(label.width>=180, `${width} ${route}: newsletter button width`);
        assert(label.height>=44 && label.height<=60, `${width} ${route}: signup label fits one line`);
        assert.equal(label.whiteSpace,'nowrap');
      }
      if (route==='/' || route==='/about/') {
        const statement=page.locator('[data-framer-name="Statement Row"] [data-framer-name="Statement Body"]').first();
        assert((await statement.boundingBox()).width >= Math.min(width-80,600),`${width} ${route}: statement readable width`);
      }
      if (route==='/about/') {
        assert.equal(await page.locator('[data-framer-name="Numbers"]').count(),0);
        assert.equal(await page.locator('#offices [data-framer-name="Art"]').count(),0);
      }
      if (route==='/services/') {
        const cells=await page.locator('#security [data-framer-name="Cell"]').evaluateAll(items=>items.map(item=>({top:item.getBoundingClientRect().top,bottom:item.getBoundingClientRect().bottom})));
        for(let i=0;i<cells.length;i++)for(let j=i+1;j<cells.length;j++)if(Math.abs(cells[i].top-cells[j].top)<1)assert(Math.abs(cells[i].bottom-cells[j].bottom)<1,'ownership cells fill the grid row');
      }
      if (route==='/blog/') {
        const sizes=await page.locator('[data-framer-name="Posts Grid [cards]"] > a h3').evaluateAll(items=>items.map(item=>getComputedStyle(item).fontSize));
        assert.equal(new Set(sizes).size,1,'archive titles have consistent type size');
      }
      if (route==='/contact/') {
        assert(await page.locator('.contact-fallback').isVisible());
        assert(await page.locator('.contact-fallback').evaluate(element=>!!element.nextElementSibling?.classList.contains('tsl-tally-embed')),'direct fallback precedes embed');
      }
      checks.push({width,route,pass:true});
    }
  }
  await page.setViewportSize({width:1440,height:1000});await page.goto(base+'/');
  for(let i=1;i<=4;i++) {
    await page.locator('#method-step-'+i).evaluate(element=>window.scrollTo({top:element.getBoundingClientRect().top+window.scrollY-window.innerHeight*.35,behavior:'instant'}));
    console.log('checking method step',i);
    await page.waitForFunction(index=>document.querySelector('.tsl-stack_visual [data-k="'+index+'"]')?.classList.contains('is-current'),String(i-1));
  }
  checks.push({check:'Method follows all four steps',pass:true});
  const nojs=await browser.newContext({javaScriptEnabled:false,viewport:{width:390,height:844}});
  await nojs.route('**/*',route=>route.request().url().startsWith(base)?route.continue():route.abort());
  const np=await nojs.newPage();
  for(const route of ['/blog/the-free-look/','/blog/missed-calls-are-a-process-problem/','/blog/ai-with-a-person-in-charge/']){await np.goto(base+route);assert(await np.locator('.co-footer').isVisible());}
  checks.push({check:'All three article footers visible without JavaScript',pass:true});
  fs.writeFileSync('/tmp/clockout-release-ui-results.json',JSON.stringify(checks,null,2));
  await page.goto(base+'/');await page.screenshot({path:'/tmp/clockout-release-home-desktop.png'});
  await page.setViewportSize({width:390,height:844});await page.goto(base+'/blog/');await page.locator('#newsletter').screenshot({path:'/tmp/clockout-release-newsletter-mobile.png'});
  console.log(JSON.stringify({checks:checks.length,passed:checks.length,externalRequests:'blocked'},null,2));
  await browser.close();
})().catch(error=>{console.error(error);process.exit(1);});
