await page.goto(H + '/modules/a9d87b62-b704-4c2e-b2d5-1b745d7c2065/records', { waitUntil: 'domcontentloaded' }); await sleep(6000);
await page.getByRole('button', { name: /^New/ }).first().click(); await sleep(2000);
await page.locator('[role=menu] >> text=Tasks').first().click().catch(async () => { await page.getByText('Tasks', { exact: true }).last().click(); }); await sleep(5000);
await shot('BP/or-dt-task-form'); log('url ' + page.url());
log('form text ' + (await text()).split('\n').filter(l => l.trim()).slice(0, 40).join(' | ').slice(0, 1500));
log('selects ' + JSON.stringify(await page.locator('select:visible').evaluateAll(es => es.map(e => [...e.options].map(o => o.text).slice(0, 12)))).slice(0, 800));
return 1;
