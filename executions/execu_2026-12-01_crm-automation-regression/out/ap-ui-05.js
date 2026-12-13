const LEADS = '841043e1-c078-41f9-8d6e-dfd61bee45c3'; const id = 'cd49df1f-0401-4065-be62-15549271791d'; const res = {};
await go(`/modules/${LEADS}/records/${id}`); await page.waitForSelector('text=QA REG AP 05 approve', { timeout: 120000 }); await sleep(4000);
await page.getByText('Respond', { exact: true }).first().click(); await sleep(1500);
await page.getByText('Approve', { exact: true }).last().click(); await sleep(3000);
const dlg = page.locator('[role=dialog]').last(); res.dialog = (await dlg.innerText().catch(() => '')).slice(0, 400);
await shot('AP/ap-05-approve-dialog', { fullPage: true });
const cm = dlg.locator('textarea').first(); if (await cm.count()) await cm.fill('QA REG AP 05 approved on screen');
const btn = dlg.getByRole('button', { name: /^(Approve|Confirm|Submit)$/ }).last(); res.btn = await btn.count(); if (res.btn) { await btn.click(); await sleep(7000); }
res.after = (await text()).match(/[^\n]*(approved|Approved|error|wrong)[^\n]*/g)?.slice(0, 5);
await page.reload(); await page.waitForSelector('text=QA REG AP 05 approve', { timeout: 120000 }); await sleep(6000);
res.badge = (await text()).match(/(Pending approval|Approved|Rejected|Not submitted)/g)?.slice(0, 3);
res.desc = (await text()).match(/QA REG AP approved marker/) ? 'marker shown' : 'no marker on page';
await shot('AP/ap-05-after-approve', { fullPage: true });
return res;
