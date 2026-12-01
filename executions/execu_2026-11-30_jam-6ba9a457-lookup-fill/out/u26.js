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
await page.getByText('Select', { exact: true }).first().click(); await sleep(1200);
await page.getByPlaceholder('Search').last().fill('ndc-staging-owner'); await sleep(2000);
await page.locator('text=/^ndc-staging-owner ·/').first().click(); await sleep(1000); await page.keyboard.press('Escape'); await sleep(500);
await page.getByText('Action(s) upon Approval', { exact: true }).click(); await sleep(1500);
await page.getByText('Update Fields', { exact: true }).first().click(); await sleep(2500);
const ufd = () => page.locator('[role=dialog]').last();
await ufd().getByText('Add field', { exact: true }).click(); await sleep(1500);
await ufd().locator('button[aria-label="— select field —"]').first().click(); await sleep(1000);
res.fieldOpts = (await page.locator('[role=listbox]').last().innerText()).slice(0, 600); await page.locator('[role=listbox]').last().getByText('Lookup A', { exact: true }).first().click(); await sleep(1500);
await ufd().getByText('Choose a record…').click(); await sleep(2500);
const pk = page.locator('[role=dialog][aria-label="Choose a record"]'); if (await pk.count()) { await pk.locator('tr.dt-row:has(span[title="QA LF Src One Renamed"]) td.dt-cell:not(.dt-cell-select)').first().click(); await sleep(500); await pk.locator('button', { hasText: /^Select$/ }).click(); }
else { await page.getByText('QA LF Src One Renamed').first().click(); }
await sleep(1500); await shot('u24-uf-filled'); res.ufText = await page.locator('[role=dialog]').last().innerText().then(t => t.slice(0, 300));
await page.locator('[role=dialog]').last().getByRole('button', { name: 'Save' }).click(); await sleep(2000);
await page.getByText('Process Admin Settings', { exact: true }).click(); await sleep(2000);
await page.getByText('Add Users', { exact: true }).click(); await sleep(1200);
await page.getByPlaceholder('Search').last().fill('ndc-staging-owner'); await sleep(2000);
await page.locator('text=/^ndc-staging-owner ·/').last().click(); await sleep(1000); await page.keyboard.press('Escape'); await sleep(800);
res.sec6 = (await text()).match(/Add Process Admins[\s\S]{0,150}/)?.[0];
await page.getByRole('button', { name: 'Save', exact: true }).last().click(); await sleep(7000); await shot('u26-saved', { fullPage: true });
res.afterSave = page.url();
return res;
