await go('/settings/process-management/review-processes');
const sw = page.getByRole('switch', { name: 'Toggle QA REG RP Leads main' }); await sw.waitFor({ timeout: 90000 }); await sleep(1500);
log('before', await sw.getAttribute('aria-checked'));
if ((await sw.getAttribute('aria-checked')) === 'false') { await sw.click(); await sleep(3000); const dl = page.getByRole('dialog'); if (await dl.count()) log('dialog', (await dl.innerText()).slice(0, 400)); }
await sleep(1500); log('after', await sw.getAttribute('aria-checked')); await shot('rp-03-toggle-on');
return 1;
