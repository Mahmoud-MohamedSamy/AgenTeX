const T = '9f189148-feb5-4d70-b1e8-5bd8de533d04'; const res = {}; const S2 = 'QA LF Src Two';
await page.goto(H + `/modules/${T}`, { waitUntil: 'domcontentloaded' }); await page.waitForSelector('tr.dt-row', { timeout: 120000 }); await sleep(3000);
for (const n of ['QA LF WF screen', 'QA LF BP screen']) await page.locator('tr.dt-row', { hasText: n }).first().locator('input[type=checkbox]').check();
await sleep(1000); await page.locator('button:left-of(button:has-text("Create QA LF Target record"))').first().click(); await sleep(1500);
res.menu = (await page.locator('[role=menu], [role=menuitem], [data-radix-popper-content-wrapper]').allInnerTexts()).join(' | ').slice(0, 500); await shot('u13-menu');
const mu = page.locator('text=/Mass Update|Update Selected|Update field/i').first(); if (!(await mu.count())) await mu.click(); await sleep(2500); await shot('u13-mu-dialog'); res.dialog = await page.evaluate(() => (document.querySelector('[role=dialog]') || {}).innerText?.slice(0, 600));

const dlg = page.locator('[role=dialog]');
const ch = dlg.locator('select').first();
if (await ch.count()) { res.options = (await ch.locator('option').allInnerTexts()).slice(0, 30); await ch.selectOption({ label: 'Lookup A' }).catch(e => res.selErr = String(e.message).slice(0, 120)); }
else { await dlg.locator('text=Choose a field').first().click(); await sleep(1500); res.after = (await text()).match(/Choose a field[sS]{0,400}/)?.[0]; }
await sleep(1500); await shot('u13-field-chosen');
res.dialog2 = await page.evaluate(() => (document.querySelector('[role=dialog]') || {}).innerHTML?.slice(0, 2500));
return res;