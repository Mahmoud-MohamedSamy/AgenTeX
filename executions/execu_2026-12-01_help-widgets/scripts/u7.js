const r={net:[],console:[]};page.on('response',x=>{const u=x.url();if(/support|embed\/help|help-center\/public/.test(u))r.net.push(x.status()+' '+x.request().method()+' '+u.replace(/hw\w?1\.[\w.-]+/g,'<k>').slice(0,140))});
page.on('console',m=>{if(/error|warn/i.test(m.type()))r.console.push(m.text().slice(0,200))});page.on('requestfailed',x=>{if(/support|embed|help/.test(x.url()))r.net.push('FAILED '+x.url().slice(0,120)+' '+x.failure()?.errorText)});
await go('/');await sleep(30000);r.btnBusy=await page.locator('button[aria-label="Get help"]').getAttribute('aria-busy');
await page.locator('button[aria-label="Get help"]').click();await sleep(15000);
const fr=page.frames().filter(f=>/embed\/help/.test(f.url()));for(const f of fr){const t=await f.evaluate(()=>document.body.innerText).catch(()=>'');if(t.trim())r.text=t.slice(0,600)}
await shot('ui/e1-stg-after-click');return r;
