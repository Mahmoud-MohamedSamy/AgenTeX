const res = {};
await page.goto(H + '/settings/process-management/approval-processes/new', { waitUntil: 'domcontentloaded' }); await page.waitForSelector('text=New Approval Process', { timeout: 120000 }); await sleep(3000);
const sel = page.locator('select').first(); res.isSelect = await sel.count();
if (res.isSelect) await sel.selectOption({ label: 'QA LF Target' }); else { await page.getByText('Select a module').click(); await sleep(1000); await page.getByText('QA LF Target', { exact: true }).last().click(); }
await page.getByPlaceholder('e.g. High-value deal sign-off').fill('QA LF AP screen-built');
await page.getByRole('button', { name: 'Add Rule to this process' }).click(); await sleep(4000); await shot('u17-rule', { fullPage: true });
const t = await text(); res.page = t.slice(t.indexOf('QA LF AP screen-built'), t.indexOf('QA LF AP screen-built') + 2000);
return res;
