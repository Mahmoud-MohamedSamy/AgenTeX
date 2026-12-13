const o={};await go('/tickets');await sleep(8000);if(/Sign in Desk/.test(await text())){await signIn();await sleep(6000);await go('/tickets');await sleep(8000)}
await shot('RT8/d14-1-tickets');
const btn=page.getByRole('button',{name:/new ticket|add ticket|create ticket/i}).first();o.btn=await btn.count();
if(o.btn){await btn.click();}else{const l=page.getByRole('link',{name:/new ticket|add ticket/i}).first();o.link=await l.count();if(o.link)await l.click()}
await sleep(6000);o.url=page.url();await shot('RT8/d14-2-form');
o.controls=await page.evaluate(()=>[...document.querySelectorAll('input,select,textarea,[role=combobox],button')].filter(e=>e.offsetParent).map(e=>e.tagName+':'+(e.name||e.id||e.getAttribute('aria-label')||e.getAttribute('placeholder')||e.innerText||'').slice(0,40)).slice(0,80));
return o;
