// shared start for the approval builder
const res = {};
await page.goto(H + '/settings/process-management/approval-processes/new', { waitUntil: 'domcontentloaded' }); await page.waitForSelector('text=New Approval Process', { timeout: 120000 }); await sleep(3000);
await page.getByText('Select a module').click(); await sleep(1000); await page.getByText('QA LF Target', { exact: true }).last().click();
await page.getByPlaceholder('e.g. High-value deal sign-off').fill('QA LF AP screen-built');
await page.getByRole('button', { name: 'Add Rule to this process' }).click(); await sleep(4000);
const pickList = async (btn, opt) => { await btn.click(); await sleep(800); await page.locator('[role=listbox] [role=option]', { hasText: opt }).first().click(); await sleep(800); };
await page.getByRole('button', { name: 'Add condition' }).click(); await sleep(1500);
await pickList(page.locator('button[aria-label="— select field —"]').first(), /^Name$/);
await pickList(page.locator('button[aria-label="Operator"]').first(), /^starts with$/i);
await page.locator('xpath=//button[@aria-label="Remove condition"]/preceding-sibling::div//input').first().fill('QA LF AP2');
await page.getByText('Who should approve', { exact: true }).click(); await sleep(2000);
const lvl = page.locator('text=Level 1').first().locator('xpath=ancestor::div[2]');
await page.getByText('Select', { exact: true }).first().click(); await sleep(1500); await shot('u20-select-open');
res.opts = (await page.locator('[role=listbox] [role=option], [role=option]').allInnerTexts()).slice(0, 10);
const opt = page.locator('[role=option]', { hasText: 'ndc-staging-owner' }).first(); if (await opt.count()) { await opt.click(); await sleep(1000); }
await page.keyboard.press('Escape'); await sleep(500);
await page.getByRole('button', { name: 'Update Fields' }).first().click(); await sleep(2500); await shot('u20-update-fields', { fullPage: true });
res.ufDialog = await page.evaluate(() => { const d = [...document.querySelectorAll('[role=dialog]')].pop(); return d ? d.innerText.slice(0, 800) : 'no dialog'; });
return res;
