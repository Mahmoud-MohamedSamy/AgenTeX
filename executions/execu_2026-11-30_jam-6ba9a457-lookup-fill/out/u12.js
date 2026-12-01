const T = '9f189148-feb5-4d70-b1e8-5bd8de533d04'; const res = {};
await page.goto(H + `/modules/${T}`, { waitUntil: 'domcontentloaded' }); await page.waitForSelector('tr.dt-row', { timeout: 120000 }); await sleep(3000);
for (const n of ['QA LF WF screen', 'QA LF BP screen']) await page.locator('tr.dt-row', { hasText: n }).first().locator('input[type=checkbox]').check();
await sleep(1500); await shot('u12-selected');
const more = page.locator('button').filter({ hasText: /Mass Update|Update/ }); res.massBtn = await more.count();
if (!res.massBtn) { await page.locator('button:has(svg)').filter({ hasText: '' }).nth(0); }
res.buttons = (await page.locator('button').allInnerTexts()).filter(Boolean).slice(0, 40);
return res;
