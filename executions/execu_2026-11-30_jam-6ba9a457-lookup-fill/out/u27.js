const T = '9f189148-feb5-4d70-b1e8-5bd8de533d04'; const res = {};
await page.goto(H + `/modules/${T}/records/new?layout=231ec35f-875c-4380-83f2-46d4d630d1df`, { waitUntil: 'domcontentloaded' }); await page.waitForSelector('[data-rule-field=name] input', { timeout: 120000 }); await sleep(1500);
await page.locator('[data-rule-field=name] input').fill('QA LF AP2 screen'); await page.locator('button').filter({ hasText: /^Save$/ }).first().click();
await page.waitForURL(u => /\/records\/[0-9a-f-]{36}/.test(u.href), { timeout: 60000 }); res.id = page.url().match(/records\/([0-9a-f-]{36})/)[1];
await sleep(10000); await page.reload(); await sleep(8000); await shot('u27-ap2-record', { fullPage: true });
res.buttons = (await page.locator('button').allInnerTexts()).filter(t => /approv|reject|respond|delegate/i.test(t));
res.badge = (await text()).match(/(Pending approval|Not submitted|Approved|Rejected)/)?.[0];
return res;
