const T = '9f189148-feb5-4d70-b1e8-5bd8de533d04', id = 'aec64fb2-22fd-40fb-9b33-994466dacf6d'; const res = {};
await page.goto(H + `/modules/${T}/records/${id}`, { waitUntil: 'domcontentloaded' }); await page.locator('button', { hasText: 'QA LF go' }).first().waitFor({ timeout: 120000 }); await sleep(2000);
await page.locator('button', { hasText: 'QA LF go' }).first().click(); await sleep(3000); await shot('u8-bp-click', { fullPage: true });
res.dialog = await page.evaluate(() => { const d = document.querySelector('[role=dialog]'); return d ? d.innerText.slice(0, 600) : 'no dialog'; });
const btns = page.locator('[role=dialog] button'); res.dialogButtons = await btns.allInnerTexts();
const go = page.locator('[role=dialog] button').filter({ hasText: /^Execute$/ }).first(); if (await go.count()) { await go.click(); await sleep(8000); }
await shot('u8-bp-after-confirm', { fullPage: true }); res.body = (await text()).match(/CURRENT STATE[\s\S]{0,80}/)?.[0];
return res;
