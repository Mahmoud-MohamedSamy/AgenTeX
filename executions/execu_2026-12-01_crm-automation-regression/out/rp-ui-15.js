await go('/modules/841043e1-c078-41f9-8d6e-dfd61bee45c3/records/new?layout=a600034b-e50a-4c60-9b72-ccadabe9df8d');
for (let i = 0; i < 20; i++) { if (await page.locator('main input:visible').count() > 2) break; await sleep(2000); }
await sleep(2000); await shot('rp-u-create2');
log(await page.locator('main').innerText().catch(() => ''));
log('ctl', await page.locator('main input:visible, main button:visible, main textarea:visible').evaluateAll(es => es.map(e => `${e.tagName}|${e.type||''}|${e.getAttribute('aria-label')||''}|${e.getAttribute('name')||''}|${e.id}|${(e.innerText||'').slice(0,25)}`)));
return 1;
