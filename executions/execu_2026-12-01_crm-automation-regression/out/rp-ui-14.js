await go('/modules/841043e1-c078-41f9-8d6e-dfd61bee45c3');
const b = page.getByRole('button', { name: /^Create Lead/ }).first(); await b.waitFor({ timeout: 90000 }); await sleep(1500);
await b.click(); await sleep(4000); log('url', page.url());
let t = await text(); log(t.slice(t.indexOf('Create'), t.indexOf('Create') + 1500));
await shot('rp-u-create');
log('ctl', await page.locator('input:visible, button:visible, textarea:visible').evaluateAll(es => es.slice(-45).map(e => `${e.tagName}|${e.type||''}|${e.getAttribute('aria-label')||''}|${e.getAttribute('name')||''}|${e.getAttribute('placeholder')||''}|${(e.innerText||'').slice(0,25)}`)));
return 1;
