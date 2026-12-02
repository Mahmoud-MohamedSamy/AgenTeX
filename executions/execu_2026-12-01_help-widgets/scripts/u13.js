const r={};await go('/modules/1b2164f6-7e44-4c5e-9643-d66b6e6866df/records/70e5cddd-45cc-4e4f-a627-594c68416110');await sleep(9000);
const icons=page.locator('aside button, [role=tablist][aria-orientation=vertical] button, nav[aria-label] button').filter({hasNotText:/\w{3,}/});
const btns=await page.locator('button[aria-label]').evaluateAll(b=>b.map(x=>x.getAttribute('aria-label')).filter(Boolean));r.labels=[...new Set(btns)].slice(0,60);
for(const lab of r.labels.filter(l=>/workspace|customer|context|support|info|detail/i.test(l))){await page.locator(`button[aria-label="${lab}"]`).first().click().catch(()=>{});await sleep(2500);const t=await text();const i=t.search(/workspace/i);r['after_'+lab]=i>=0?t.slice(i-50,i+700):'no';await shot('ui/g3-'+lab.replace(/\W+/g,'_'))}
return r;
