const T = '9f189148-feb5-4d70-b1e8-5bd8de533d04'; const res = {};
await page.goto(H + `/modules/${T}`, { waitUntil: 'domcontentloaded' }); await page.waitForSelector('tr.dt-row', { timeout: 120000 }); await sleep(3000);
await page.locator('button:left-of(button:has-text("Create QA LF Target record"))').first().click(); await sleep(1500);
await page.getByText('Approve QA LF Target', { exact: true }).click(); await sleep(8000); await shot('u15-approve-page', { fullPage: true });
res.url = page.url(); const t = await text(); res.listed = ['QA LF AP screen', 'QA LF AP api 4'].map(n => n + ':' + t.includes(n)); res.snip = t.slice(t.indexOf('QA LF Target'), t.indexOf('QA LF Target') + 600);
return res;
