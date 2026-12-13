const resp = []; page.on('response', async r => { if (['PATCH', 'PUT', 'POST'].includes(r.request().method()) && /records/.test(r.url())) { let b = ''; try { b = (await r.text()).slice(0, 400); } catch (e) { } resp.push(r.request().method() + ' ' + r.url().replace(/.*api\/v1/, '') + ' ' + r.status() + ' ' + b); } });
await go('/modules/a9d87b62-b704-4c2e-b2d5-1b745d7c2065/records'); await sleep(5000);
const row = page.locator('tbody tr', { hasText: 'mahmoud.mahamed1515' }).first(); log('row text ' + (await row.innerText()).replace(/s+/g, ' ').slice(0, 120)); log('row ' + await row.count());
if (!(await row.count())) { log('names: ' + (await text()).match(/QA NDC-TASKS[^\n]*/g)); }
await row.locator('input[type=checkbox], [role=checkbox]').first().click(); await sleep(1500);
await shot('u8-selected');
log('toolbar buttons ' + JSON.stringify((await page.locator('button:visible').allInnerTexts()).map(x => x.trim()).filter(Boolean).slice(8, 40)));
await page.getByText('1 selected').click(); await sleep(1500); await shot('u8-bulk-menu');
log('menu ' + JSON.stringify((await page.locator('[role=menu]:visible, [role=dialog]:visible, [role=listbox]:visible').allInnerTexts()).map(x => x.slice(0, 300))));
