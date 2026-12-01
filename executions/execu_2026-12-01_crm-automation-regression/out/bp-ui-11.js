const reqs = []; page.on('response', r => { if (/blueprints/.test(r.url()) && r.request().method() !== 'GET') reqs.push(r.status() + ' ' + r.request().method() + ' ' + r.url().replace(/^https:\/\/[^/]+\/api\/v1/, '')); });
await go('/settings/blueprints'); await page.getByText('QA REG BP 01 Leads screen').first().waitFor({ timeout: 60000 });
const row = page.locator('tr:has-text("QA REG BP 01 Leads screen")').first();
const sw = row.locator('[role=switch], button[aria-checked], input[type=checkbox]').first();
log('switch before ' + await sw.getAttribute('aria-checked'));
await sw.click(); await sleep(2500);
log('dialog: ' + (await page.locator('[role=dialog]').allInnerTexts()).join(' || ').slice(0, 400));
const c = page.locator('[role=dialog] button:has-text("Activate"), [role=dialog] button:has-text("Confirm")'); if (await c.count()) { await c.last().click(); await sleep(2500); }
log('switch after ' + await sw.getAttribute('aria-checked')); await shot('BP/bp-04-activated');
log(reqs.join(' ; '));
return 1;
