const o={};await go('/modules/88e8ea44-1658-4df3-9930-d0902b91073d/records/new');for(let i=0;i<15;i++){await sleep(2000);if(!/Loading layouts/.test(await text()))break}
await sleep(3000);await shot('RT8/d14-3-form');
o.labels=await page.evaluate(()=>[...document.querySelectorAll('label')].filter(e=>e.offsetParent).map(e=>e.innerText.trim()+'→'+(e.htmlFor||'')).slice(0,40));
o.inputs=await page.evaluate(()=>[...document.querySelectorAll('input,select,textarea,[role=combobox]')].filter(e=>e.offsetParent).map(e=>e.tagName+':'+(e.name||e.id||'')+':'+(e.getAttribute('aria-label')||e.getAttribute('placeholder')||'')+':'+(e.getAttribute('role')||'')).slice(0,40));
o.buttons=await page.evaluate(()=>[...document.querySelectorAll('main button, form button')].filter(e=>e.offsetParent).map(e=>(e.innerText||e.getAttribute('aria-label')||'').trim().slice(0,30)).slice(0,30));
return o;
