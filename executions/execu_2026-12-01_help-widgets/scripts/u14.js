const r={};await go('/modules/1b2164f6-7e44-4c5e-9643-d66b6e6866df/records/70e5cddd-45cc-4e4f-a627-594c68416110');await sleep(9000);
const t=await text();for(const k of ['Customer workspace','Help journey']){const i=t.lastIndexOf(k);r[k]=i>=0?t.slice(i,i+800):'missing'}
const sec=page.locator('[data-testid="customer-workspace"]');if(await sec.count()){await sec.scrollIntoViewIfNeeded();await sleep(800);await sec.screenshot({path:RUN+'/evidence/ui/g3-workspace-card.png'})}
return r;
