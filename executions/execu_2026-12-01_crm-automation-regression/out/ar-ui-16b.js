await go('/settings/automation/assignment-rules/new?moduleId=841043e1-c078-41f9-8d6e-dfd61bee45c3');
await page.getByRole('button', { name: 'Create Rule Entry' }).waitFor({ timeout: 60000 }); await sleep(1500);
await page.getByRole('button', { name: 'Create Rule Entry' }).click(); await sleep(4000);
await page.getByText('Users matching certain conditions').click(); await sleep(2000);
await shot('ar-16-user-conditions', { fullPage: true });
const t = await text(); const k = t.indexOf('Users matching certain conditions');
let fields = 'none';
const btn = page.getByRole('button', { name: '— select field —' }).last();
if (await btn.count()) { await btn.click(); await sleep(1500); const t2 = await page.locator('body').innerText(); const j = t2.lastIndexOf('Save Rule Entry'); fields = t2.slice(j + 15, j + 800).replace(/\n+/g, ' | '); }
return { block: t.slice(k, k + 700).replace(/\n+/g, ' | '), fields };
