// shared start for the approval builder
const res = {};
await page.goto(H + '/settings/process-management/approval-processes/new', { waitUntil: 'domcontentloaded' }); await page.waitForSelector('text=New Approval Process', { timeout: 120000 }); await sleep(3000);
await page.getByText('Select a module').click(); await sleep(1000); await page.getByText('QA LF Target', { exact: true }).last().click();
await page.getByPlaceholder('e.g. High-value deal sign-off').fill('QA LF AP screen-built');
await page.getByRole('button', { name: 'Add Rule to this process' }).click(); await sleep(4000);
await page.getByRole('button', { name: 'Add condition' }).click(); await sleep(2000); await shot('u18-cond');
res.cond = await page.evaluate(() => { const h = [...document.querySelectorAll('*')].find(e => e.childElementCount === 0 && /Please configure the criteria/.test(e.textContent)); let p = h; for (let i = 0; i < 3 && p; i++) p = p.parentElement; return p ? p.innerHTML.replace(/class="[^"]*"/g, '').replace(/<svg[\s\S]*?<\/svg>/g, '').slice(0, 2500) : 'none'; });
return res;
