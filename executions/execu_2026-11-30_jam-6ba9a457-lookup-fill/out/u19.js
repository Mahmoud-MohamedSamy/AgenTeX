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
await page.getByText('Who should approve', { exact: true }).click(); await sleep(2500); await shot('u19-approver', { fullPage: true });
const t = await text(); res.sec2 = t.slice(t.indexOf('Who should approve'), t.indexOf('Who should approve') + 1200);
res.ruleText = t.slice(t.indexOf('Rule Criteria'), t.indexOf('Rule Criteria') + 300);
return res;
