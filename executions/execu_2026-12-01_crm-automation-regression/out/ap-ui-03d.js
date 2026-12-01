const res = {};
await go('/settings/process-management/approval-processes'); await page.waitForSelector('text=QA REG AP L1', { timeout: 120000 }); await sleep(3000);
const row = page.locator('tr', { hasText: 'QA REG AP L1' }).first();
await row.locator('button[aria-label="Actions for QA REG AP L1"]').click(); await sleep(1500);
res.menu = (await page.locator('[role=menu]').last().innerText().catch(() => '')).replace(/\n/g, ' | ');
await page.keyboard.press('Escape'); await sleep(500);
await row.locator('[role=switch]').click(); await sleep(3000);
const conf = page.locator('[role=dialog] button, [role=alertdialog] button', { hasText: /activate|confirm|yes|continue/i }).first(); if (await conf.count()) { await conf.click(); await sleep(2500); }
res.after = await row.locator('[role=switch]').getAttribute('aria-checked');
return res;
