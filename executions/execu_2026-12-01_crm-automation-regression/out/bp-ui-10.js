const reqs = []; page.on('response', r => { if (/blueprints/.test(r.url()) && r.request().method() !== 'GET') reqs.push(r.status() + ' ' + r.request().method() + ' ' + r.url().replace(/^https:\/\/[^/]+\/api\/v1/, '')); });
await go('/settings/blueprints'); await page.getByText('QA REG BP 01 Leads screen').first().waitFor({ timeout: 60000 });
await page.getByText('QA REG BP 01 Leads screen').first().click();
const ok = await page.getByText('QA REG go referral').first().waitFor({ timeout: 45000 }).then(() => true).catch(() => false); log('loaded ' + ok); if (!ok) return 'not loaded';
await sleep(1500);
await page.getByRole('button', { name: 'Publish' }).evaluate(b => b.click()); await sleep(2500);
const dl = await page.locator('[role=dialog]').allInnerTexts(); log('dialog: ' + dl.join(' || ').slice(0, 500));
const conf = page.locator('[role=dialog] button:has-text("Publish")'); if (await conf.count()) { await conf.last().click(); await sleep(3000); }
await sleep(2000); await shot('BP/bp-02-published');
log('url ' + page.url()); log(reqs.join(' ; '));
return 1;
