const res = {};
await go('/settings/process-management/approval-processes'); await page.waitForSelector('text=QA REG AP L1', { timeout: 120000 }); await sleep(3000);
const row = page.locator('tr', { hasText: 'QA REG AP L1' }).first();
res.rowHtmlCtl = await row.locator('button, [role=switch], input[type=checkbox]').evaluateAll(els => els.map(e => (e.getAttribute('role') || e.tagName) + ':' + (e.getAttribute('aria-label') || e.innerText || '') + ':' + (e.getAttribute('aria-checked') || e.checked)));
res.hasDrag = await page.locator('[aria-label*="drag" i], [aria-label*="reorder" i], [data-drag-handle]').count();
res.headers = (await page.locator('thead').first().innerText().catch(() => '')).replace(/\s+/g, ' ');
const sw = row.locator('[role=switch], button[aria-checked], input[type=checkbox]').first();
if (await sw.count()) {
  await sw.click(); await sleep(3000); res.dialog1 = (await page.locator('[role=dialog], [role=alertdialog]').last().innerText().catch(() => '')).slice(0, 300);
  const conf = page.locator('[role=dialog] button, [role=alertdialog] button', { hasText: /deactivate|confirm|yes|continue/i }).first(); if (await conf.count()) { await conf.click(); await sleep(3000); }
  await shot('AP/ap-03-deactivated', { fullPage: true }); res.after1 = await sw.getAttribute('aria-checked').catch(() => '?');
}
return res;
