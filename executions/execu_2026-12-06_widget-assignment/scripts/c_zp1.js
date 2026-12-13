// Look at the new trial's "Create your helpdesk" form (read only). node c_zp1.js <state> <shot>
const path=require('path');const P='D:/Software Testing/Automation/Agentex Installation/Agentex Installation';const {chromium}=require(path.join(P,'node_modules/playwright-core'));
(async()=>{const b=await chromium.launch({headless:false,channel:'msedge'});const ctx=await b.newContext({storageState:process.argv[2],viewport:{width:1600,height:900}});const page=await ctx.newPage();
await page.goto('https://desk.zoho.com/agent/',{waitUntil:'domcontentloaded',timeout:90000}).catch(()=>{});await page.waitForTimeout(15000);
const f=await page.evaluate(()=>[...document.querySelectorAll('input,select,textarea')].filter(e=>e.offsetParent).map(e=>({tag:e.tagName,type:e.type,name:e.name||e.id,ph:e.placeholder,req:e.required||e.getAttribute('aria-required'),label:(e.closest('div')?.innerText||'').split('\n')[0].slice(0,50),filled:!!e.value})));
console.log(JSON.stringify({url:page.url().replace(/[?#].*/,''),fields:f},null,1));const t=(await page.innerText('body')).replace(/[\w.+-]+@[\w.-]+/g,'<e>').replace(/\+?\d[\d\s-]{6,}/g,'<num>');console.log(t.slice(0,900));
await page.screenshot({path:process.argv[3]});await b.close()})().catch(e=>{console.error('ERR',e.message.split('\n')[0]);process.exit(1)});
