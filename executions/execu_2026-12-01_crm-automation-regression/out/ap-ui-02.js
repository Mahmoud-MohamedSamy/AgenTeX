const res = {};
await go('/settings/process-management/approval-processes/new'); await page.waitForSelector('text=New Approval Process', { timeout: 120000 }); await sleep(3000);
// 1) Save with nothing
const saveBtn = () => page.getByRole('button', { name: /^Save$/ }).last();
res.saveVisible0 = await saveBtn().count();
if (res.saveVisible0) { res.save0Enabled = await saveBtn().isEnabled(); if (res.save0Enabled) { await saveBtn().click(); await sleep(2500); res.msg0 = (await text()).match(/[^\n]*(required|please|select|enter|must)[^\n]*/gi)?.slice(0, 6); } }
await page.getByText('Select a module').click(); await sleep(1000); await page.getByText('Leads', { exact: true }).last().click(); await sleep(1000);
await page.getByPlaceholder('e.g. High-value deal sign-off').fill('QA REG AP REQ');
await page.getByRole('button', { name: 'Add Rule to this process' }).click(); await sleep(4000);
const pickList = async (btn, opt) => { await btn.click(); await sleep(800); await page.locator('[role=listbox]').last().locator('[role=option]', { hasText: opt }).first().click(); await sleep(800); };
await page.getByRole('button', { name: 'Add condition' }).click(); await sleep(1500);
await pickList(page.locator('button[aria-label="— select field —"]').first(), /^Full Name$/);
await pickList(page.locator('button[aria-label="Operator"]').first(), /^starts with$/i);
await page.locator('xpath=//button[@aria-label="Remove condition"]/preceding-sibling::div//input').first().fill('QA REG AP REQ');
// 2) Save without approver and without admin
res.save1Enabled = await saveBtn().isEnabled(); if (res.save1Enabled) { await saveBtn().click(); await sleep(3000); }
res.url1 = page.url(); res.msg1 = (await text()).match(/[^\n]*(approver|admin|required|please|at least|must)[^\n]*/gi)?.slice(0, 8);
await shot('AP/ap-02-no-approver', { fullPage: true });
// 3) Add approver, still no admin
if (/\/new/.test(page.url())) {
  await page.getByText('Who should approve', { exact: true }).click(); await sleep(2000);
  await page.getByText('Select', { exact: true }).first().click(); await sleep(1200);
  await page.getByPlaceholder('Search').last().fill('Mahmoud Mohamed'); await sleep(2000);
  await page.locator('text=/^Mahmoud Mohamed ·/').first().click(); await sleep(1000); await page.keyboard.press('Escape'); await sleep(500);
  res.save2Enabled = await saveBtn().isEnabled(); if (res.save2Enabled) { await saveBtn().click(); await sleep(4000); }
  res.url2 = page.url(); res.msg2 = (await text()).match(/[^\n]*(admin|required|please|at least|must)[^\n]*/gi)?.slice(0, 8);
  await shot('AP/ap-02-no-admin', { fullPage: true });
}
return res;
