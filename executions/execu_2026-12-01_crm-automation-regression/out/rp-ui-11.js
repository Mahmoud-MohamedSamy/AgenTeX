await go('/settings/process-management/review-processes');
const row = page.locator('tr').filter({ hasText: 'QA REG RP Leads main' }).first(); await row.waitFor({ timeout: 90000 }); await sleep(1500);
log('row html', (await row.innerHTML()).replace(/class="[^"]*"/g, '').replace(/<svg.*?<\/svg>/g, '').slice(-900));
const sw = row.locator('[role=switch], input[type=checkbox], button[aria-pressed]').first(); log('switch', await sw.count(), await sw.getAttribute('aria-checked').catch(() => ''));
await sw.click(); await sleep(3000); await shot('rp-03-toggle-off');
const dl = page.getByRole('dialog'); if (await dl.count()) { log('dialog', (await dl.innerText()).slice(0, 600)); }
return 1;
