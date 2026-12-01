const posts = []; page.on('request', r => { if (/assignment-rules/.test(r.url()) && r.method() !== 'GET') posts.push(r.method() + ' ' + r.url().split('/api/v1')[1] + ' ' + (r.postData() || '').slice(0, 700)); });
await go('/settings/automation/assignment-rules'); await sleep(3000);
await page.getByText('QA REG AR UI01b screen rule', { exact: true }).first().click(); await sleep(5000);
// AR-02 edit: add Web Form channel, add a second entry (Lead Source = web -> Mahmoud Mohamed)
const wf = page.getByLabel('Web Form', { exact: true }); if (!(await wf.isChecked())) await wf.check();
await page.getByRole('button', { name: 'Create Rule Entry' }).click(); await sleep(4000);
await page.getByText('Records matching certain conditions').click(); await sleep(800);
await page.getByRole('button', { name: '— select field —' }).first().click(); await sleep(1500);
await page.locator('input[placeholder*="earch" i]:visible').last().fill('Lead Source'); await sleep(1200);
await page.getByText('Lead Source', { exact: true }).last().click(); await sleep(1200);
await shot('ar-ui10-ls');
const valCtl = await page.locator('main').innerText(); const vi = valCtl.indexOf('Lead Source');
// value: try a select/combobox in the condition row
const row = page.locator('main button[aria-label="Operator"]').first();
const valBtn = page.locator('main button:right-of(button[aria-label="Operator"])').first();
let picked = 'none';
try { await valBtn.click({ timeout: 4000 }); await sleep(1000); await page.getByText(/^web$/i).last().click({ timeout: 4000 }); picked = 'button'; } catch (e) { try { await page.locator('main input[type=text]:visible').first().fill('web'); picked = 'text'; } catch (e2) { picked = 'fail'; } }
await page.getByRole('button', { name: 'Select Users' }).click(); await sleep(1500);
await page.getByPlaceholder('Search users').fill('Mahmoud Mohamed'); await sleep(1500);
await page.getByText('Mahmoud Mohamed', { exact: true }).last().click(); await sleep(800);
await page.keyboard.press('Escape'); await sleep(500);
await page.getByRole('button', { name: 'Save Rule Entry' }).click(); await sleep(3000);
await page.getByRole('button', { name: 'Save', exact: true }).evaluate(b => b.click()); await sleep(5000);
await shot('ar-ui10-after');
// reopen
await go('/settings/automation/assignment-rules'); await sleep(3000);
await page.getByText('QA REG AR UI01b screen rule', { exact: true }).first().click(); await sleep(5000);
await shot('ar-ui10-reopen', { fullPage: true });
const t = await text(); const k = t.indexOf('Storage Requests');
return { picked, posts, reopen: t.slice(k, k + 1000) };
