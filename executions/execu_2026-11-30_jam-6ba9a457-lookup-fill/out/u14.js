const T = '9f189148-feb5-4d70-b1e8-5bd8de533d04'; const res = {};
await page.goto(H + `/modules/${T}`, { waitUntil: 'domcontentloaded' }); await page.waitForSelector('tr.dt-row', { timeout: 120000 }); await sleep(3000);
for (const n of ['QA LF WF screen', 'QA LF BP screen']) await page.locator('tr.dt-row', { hasText: n }).first().locator('input[type=checkbox]').check();
await sleep(1000); await page.locator('button:left-of(button:has-text("Create QA LF Target record"))').first().click(); await sleep(1500);
await page.getByText('Mass Update', { exact: true }).click(); await page.waitForSelector('[role=dialog]', { timeout: 20000 }); await sleep(1500);

await page.locator('[role=dialog] button[aria-label="Choose a field"]').click(); await sleep(1200);
await page.locator('[role=listbox] [role=option]', { hasText: /^Lookup A$/ }).first().click(); await sleep(2000); await shot('u14-field');
res.afterField = await page.evaluate(() => document.querySelector('[role=dialog]').innerText.slice(0, 400));
const cb = page.locator('[role=dialog] button[role=combobox]').last(); if (await cb.count()) { await cb.click(); await page.waitForSelector('[role=dialog][aria-label="Choose a record"] tr.dt-row', { timeout: 30000 }); const pk = page.locator('[role=dialog][aria-label="Choose a record"]'); await pk.locator('tr.dt-row:has(span[title="QA LF Src Two"]) td.dt-cell:not(.dt-cell-select)').first().click(); await sleep(500); await pk.locator('button', { hasText: /^Select$/ }).click(); await sleep(1500); }
await shot('u14-value'); res.beforeUpdate = await page.evaluate(() => [...document.querySelectorAll('[role=dialog]')].map(d => d.innerText.slice(0, 300)).join(' || '));
await page.getByRole('button', { name: 'Update records' }).last().click(); await sleep(4000);
const conf = page.locator('[role=dialog] button', { hasText: /^(Update|Confirm|Yes|Update records)$/ }); if (await conf.count()) { await conf.last().click(); await sleep(3000); }
await sleep(8000); await shot('u14-done');
return res;
