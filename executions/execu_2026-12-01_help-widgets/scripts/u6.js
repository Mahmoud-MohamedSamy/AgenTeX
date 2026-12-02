const r={};await go('/');await sleep(12000);
await page.locator('button[aria-label="Get help"]').click();await sleep(10000);
const fr=page.frames().filter(f=>/embed\/help/.test(f.url()));r.frames=fr.map(f=>f.url().replace(/hw1\.[\w.-]+/,'<k>'));
for(const f of fr){const t=await f.evaluate(()=>document.body.innerText).catch(()=>'');if(t.trim())r.text=t.slice(0,900)}
await shot('ui/e1-stg-widget-open');return r;
