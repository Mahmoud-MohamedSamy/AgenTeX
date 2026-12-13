await page.goto(H + '/modules/a9d87b62-b704-4c2e-b2d5-1b745d7c2065/records', { waitUntil: 'domcontentloaded' }); await sleep(6000);
const btns = (await page.locator('button:visible, a:visible').allInnerTexts()).filter(t => /new|create|task/i.test(t)).slice(0, 10); log('btns ' + btns.join(' | '));
const nb = page.getByRole('button', { name: /^(New|Create)/ }).first(); if (await nb.count()) { await nb.click(); await sleep(3000); }
await shot('BP/or-dt-task-new'); log('url ' + page.url()); log('dialog ' + (await page.locator('[role=dialog],[role=menu]').allInnerTexts()).join(' || ').slice(0, 600));
log('layout bits ' + (await text()).split('\n').filter(l => /layout/i.test(l)).slice(0, 6).join(' | '));
return 1;
