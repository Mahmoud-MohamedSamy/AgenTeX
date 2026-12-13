const N = 'QA REG BP 05 Leads runtime'; const o = {};
await go('/settings/blueprints'); await page.getByText(N).first().waitFor({ timeout: 60000 });
await page.getByText(N).first().click();
const ok = await page.getByText('QA REG 05 go web').first().waitFor({ timeout: 45000 }).then(() => true).catch(() => false); if (!ok) return 'not loaded';
await sleep(1500); if (await page.getByRole('button', { name: 'Discard' }).count()) { await page.getByRole('button', { name: 'Discard' }).click(); await sleep(800); }
await page.getByText('QA REG 05 go web', { exact: true }).first().click(); await sleep(1500);
await page.getByText('After', { exact: true }).first().click(); await sleep(1500);
await shot('BP/bp-16-after-tab');
o.afterTab = (await text()).split('After').slice(-1)[0].slice(0, 1500);
const add = page.locator('button, [role=combobox], select').filter({ hasText: /Add action|\+ Add|Add an action/i }).first();
if (await add.count()) { await add.click(); await sleep(1200); o.menu = (await page.locator('[role=menu], [role=listbox]').allInnerTexts()).join(' | ').slice(0, 800); await shot('BP/bp-16-add-menu'); }
o.selects = await page.locator('select:visible').evaluateAll(es => es.map(e => Array.from(e.options).map(x => x.text).join('/')).filter(s => /task|email|webhook|portal/i.test(s)));
return o;
