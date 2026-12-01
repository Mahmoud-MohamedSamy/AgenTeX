eval(require('fs').readFileSync(process.cwd() + '/out/rp-ui-open.js', 'utf8'));
await openNew('QA REG RP Leads main', 'Leads', 'QA REG Layout RP');
await page.getByText('Leads matching certain conditions').click(); await sleep(1200);
log('selects', await page.locator('select').count(), await page.locator('select').evaluateAll(s => s.map(x => [...x.options].map(o => o.text).slice(0, 12).join('|'))));
const fb = page.getByRole('button', { name: /select field/ }); log('fieldbtn', await fb.count());
if (await fb.count()) { await fb.first().click(); await sleep(1000); log('field opts', (await page.locator('[role=option], [role=menuitem], [cmdk-item]').allInnerTexts()).slice(0, 30)); }
else { const c = page.getByRole('combobox'); log('combos', await c.count(), await c.allInnerTexts()); await c.first().click(); await sleep(1000); log('field opts', (await page.locator('[role=option], [role=menuitem], [cmdk-item]').allInnerTexts()).slice(0, 30)); }
await shot('rp-x-fieldopen');
return 1;
