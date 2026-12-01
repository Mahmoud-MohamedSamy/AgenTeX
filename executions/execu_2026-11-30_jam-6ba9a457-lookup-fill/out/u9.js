const T = '9f189148-feb5-4d70-b1e8-5bd8de533d04', id = 'f8538d15-b7ae-4ac6-9ddf-8149cd0614c6'; const res = {};
await page.goto(H + `/modules/${T}/records/${id}`, { waitUntil: 'domcontentloaded' }); await page.waitForSelector('text=QA LF AP screen', { timeout: 120000 }); await sleep(3000);
await page.locator('text=Pending approval').first().click().catch(() => {}); await sleep(2500); await shot('u9-pending-click', { fullPage: true });
res.afterBadge = await page.evaluate(() => { const d = document.querySelector('[role=dialog],[role=menu],[data-radix-popper-content-wrapper]'); return d ? d.innerText.slice(0, 500) : 'nothing opened'; });
await page.keyboard.press('Escape'); await page.locator('button', { hasText: 'Actions' }).first().click(); await sleep(1500); res.actions = (await page.locator('[role=menu] , [role=menuitem]').allInnerTexts()).join(' | ').slice(0, 600); await shot('u9-actions');
await page.keyboard.press('Escape');
await page.goto(H + '/approvals', { waitUntil: 'domcontentloaded' }); await sleep(8000); await shot('u9-approvals', { fullPage: true }); res.approvalsPage = (await text()).includes('QA LF AP screen') ? 'record listed' : 'record NOT listed; url=' + page.url();
return res;
