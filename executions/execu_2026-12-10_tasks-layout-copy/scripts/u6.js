const id = require('fs').readFileSync(require('path').resolve('out/p4-id.txt'), 'utf8').trim();
const msgs = async () => ({ toasts: (await page.locator('[role=alert], [role=status], [data-sonner-toast]').allInnerTexts()).filter(Boolean), lines: (await text()).split('\n').filter(l => /required|valid|failed|error|Before completing/i.test(l)).slice(0, 10) });
const resp = []; page.on('response', async r => { if (['PATCH', 'PUT', 'POST'].includes(r.request().method()) && /records/.test(r.url())) { let b = ''; try { b = (await r.text()).slice(0, 300); } catch (e) { } resp.push(r.request().method() + ' ' + r.status() + ' ' + b); } });
await go(`/modules/a9d87b62-b704-4c2e-b2d5-1b745d7c2065/records/${id}`); await sleep(5000);
await page.getByRole('button', { name: 'Edit', exact: true }).first().click(); await sleep(5000); log('edit url ' + page.url().slice(-80));
const d = page.locator('[data-rule-field="description"] textarea, [data-rule-field="description"] input').first();
await d.fill('QA NDC-TASKS edited in web - delete'); await sleep(500);
await page.getByRole('button', { name: 'Save', exact: true }).click(); await sleep(5000);
await shot('u6-edit-save'); log('after full edit save: ' + JSON.stringify(await msgs())); log('responses: ' + JSON.stringify(resp));
// inline edit on the detail page
resp.length = 0; await go(`/modules/a9d87b62-b704-4c2e-b2d5-1b745d7c2065/records/${id}`); await sleep(5000);
const row = page.locator('text=DESCRIPTION').first(); await row.hover(); await sleep(500);
await shot('u6-detail-hover'); log('detail buttons ' + JSON.stringify((await page.locator('button:visible').allInnerTexts()).filter(Boolean).slice(20, 40)));
