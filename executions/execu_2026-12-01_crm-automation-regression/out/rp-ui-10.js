eval(require('fs').readFileSync(process.cwd() + '/out/rp-ui-open.js', 'utf8'));
await go('/settings/process-management/review-processes/ededb349-52fa-497e-8bf9-b5a40cc4353c');
await page.getByText('Entry criteria').waitFor({ timeout: 90000 }); await sleep(2500);
await tick('Automation');
await tick('Send notification on submission'); await tick('Send notification on review completion');
await tick('SLA Escalation'); await sleep(1200);
await page.locator('input[type=number]').first().fill('60');
await page.getByRole('button', { name: 'Recipient' }).click(); await sleep(1500);
log('recips', (await page.locator('[role=option]').allInnerTexts()).slice(0, 15));
const s = page.locator('[role=listbox] input, [cmdk-input], input[placeholder*=earch]').last(); if (await s.count()) { await s.fill('ndc-staging'); await sleep(1500); }
await page.locator('[role=option]').filter({ hasText: 'ndc-staging-owner' }).first().click(); await sleep(800);
await shot('rp-03-edit');
await page.getByRole('button', { name: 'Save', exact: true }).click(); await sleep(4000);
const t = await text(); log('after', page.url(), t.slice(-400));
await shot('rp-03-saved');
return 1;
