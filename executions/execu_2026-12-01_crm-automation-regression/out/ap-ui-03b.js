const res = {}; const ID = 'b423d58e-cb7f-48f3-91cc-7c15e18f9d5a';
await go('/settings/process-management/approval-processes/' + ID); await page.waitForSelector('text=Rule Criteria', { timeout: 120000 }); await sleep(3000);
await page.locator('button', { hasText: /^Last Name$/ }).first().click(); await sleep(800);
await page.locator('[role=listbox]').last().locator('[role=option]', { hasText: /^Full Name$/ }).first().click(); await sleep(800);
const op = page.locator('button[aria-label="Operator"]').first(); res.op = await op.innerText().catch(() => '');
if (!/starts/i.test(res.op)) { await op.click(); await sleep(600); await page.locator('[role=listbox]').last().locator('[role=option]', { hasText: /^starts with$/i }).first().click(); await sleep(600); }
const inp = page.locator('xpath=//button[@aria-label="Remove condition"]/preceding-sibling::div//input').first(); res.valBefore = await inp.inputValue().catch(() => '?');
if (res.valBefore !== 'QA REG AP') await inp.fill('QA REG AP');
await page.getByText('Create Only', { exact: true }).click(); await sleep(800); res.execOpts = (await page.locator('[role=listbox], [role=menu]').last().innerText().catch(() => '')).slice(0, 200);
await page.locator('[role=option], [role=menuitem]', { hasText: /Create.*Edit|Create and Edit|Both/i }).first().click().catch(e => res.execErr = String(e).slice(0, 100)); await sleep(800);
await shot('AP/ap-03-edited', { fullPage: true });
await page.getByRole('button', { name: /^Save$/ }).last().click(); await sleep(6000); res.after = page.url();
res.toast = (await text()).match(/[^\n]*(saved|updated|error|failed)[^\n]*/gi);
return res;
