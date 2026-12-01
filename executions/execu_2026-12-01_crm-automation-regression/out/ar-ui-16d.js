const posts = []; page.on('request', r => { if (/assignment-rules/.test(r.url()) && r.method() !== 'GET') posts.push(r.method() + ' ' + (r.postData() || '')); });
await go('/settings/automation/assignment-rules'); await sleep(2500);
await page.getByRole('button', { name: 'Create Assignment Rule' }).click(); await sleep(1500);
await page.getByRole('button', { name: 'Select a module' }).click(); await sleep(1000);
await page.getByRole('option', { name: 'Leads', exact: true }).first().click().catch(async () => { await page.getByText('Leads', { exact: true }).last().click(); });
await page.getByPlaceholder('e.g. Enterprise inbound').fill('QA REG AR P15 reporting manager');
await page.getByRole('button', { name: 'Next' }).click(); await page.getByRole('button', { name: 'Create Rule Entry' }).waitFor({ timeout: 60000 }); await sleep(1500);
await page.getByLabel('Import', { exact: true }).check().catch(() => {});
await page.getByRole('button', { name: 'Create Rule Entry' }).click(); await sleep(4000);
// records: Full Name starts with QA REG AR P15
await page.getByText('Records matching certain conditions').click(); await sleep(800);
await page.getByRole('button', { name: '— select field —' }).first().click(); await sleep(1200);
await page.keyboard.type('Full Name'); await sleep(1000); await page.getByText('Full Name', { exact: true }).last().click(); await sleep(800);
await page.getByRole('button', { name: 'Operator' }).first().click(); await sleep(800); await page.getByText('starts with', { exact: true }).last().click(); await sleep(500);
await page.locator('main input[type=text]:visible').first().fill('QA REG AR P15');
// target: users whose Reporting Manager is Mahmoud Mohamed
await page.getByText('Users matching certain conditions').click(); await sleep(1500);
await page.getByRole('button', { name: 'Add condition' }).last().click(); await sleep(1200);
await page.getByRole('button', { name: '— select field —' }).last().click(); await sleep(1200);
await page.getByText('Reporting Manager', { exact: true }).last().click(); await sleep(1500);
await page.getByRole('button', { name: '— select value —' }).last().click(); await sleep(1500);
await page.keyboard.type('Mahmoud Mohamed'); await sleep(1500);
await page.getByText('Mahmoud Mohamed', { exact: true }).last().click(); await sleep(1000);
await page.keyboard.press('Escape'); await sleep(500);
await shot('ar-16-rm-filled');
await page.getByRole('button', { name: 'Save Rule Entry' }).click(); await sleep(3000);
await page.getByRole('button', { name: 'Save', exact: true }).evaluate(b => b.click()); await sleep(5000);
await shot('ar-16-saved');
return { url: page.url(), posts: posts.map(p => p.slice(0, 1500)) };