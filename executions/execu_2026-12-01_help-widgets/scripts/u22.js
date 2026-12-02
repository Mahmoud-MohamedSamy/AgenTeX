const r={};await go('/');await sleep(8000);
for(const t of ['Throw a JavaScript error','Reject a promise','Log a console error']){await page.getByRole('button',{name:t}).click();await sleep(600)}
await sleep(4000);r.status=await page.locator('#status').innerText();r.diag=await page.locator('#diag-status').innerText();r.count=await page.locator('#err-count').innerText();r.list=await page.locator('#err-list').innerText();
await page.locator('#err-list').scrollIntoViewIfNeeded();await page.screenshot({path:RUN+'/evidence/widget-test-errors.png'});return r;
