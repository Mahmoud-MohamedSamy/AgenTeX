await go('/sales-agent?tab=settings'); await page.getByRole('button',{name:'Edit settings'}).waitFor({timeout:150000}); await sleep(2000);
await page.getByRole('button',{name:'Edit settings'}).evaluate(b=>b.click()); await sleep(5000);
log('dialogs '+await page.locator('[role=dialog]').count()); await shot('b09-edit-open');
const dlg=page.locator('[role=dialog]').last(); log((await dlg.innerText().catch(e=>'ERR '+e.message)).slice(0,500));
log(await dlg.locator('button,[role=tab],[role=switch]').evaluateAll(a=>a.map(b=>b.getAttribute('role')+':'+(b.innerText||b.getAttribute('aria-label')||'').trim().slice(0,40))));
