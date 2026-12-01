const reqs = []; page.on('response', r => { if (/blueprints/.test(r.url()) && r.request().method() !== 'GET') reqs.push(r.status() + ' ' + r.request().method() + ' ' + r.url().replace(/^https:\/\/[^/]+\/api\/v1/, '')); });
await go('/settings/blueprints'); await page.getByText('QA REG BP 01 Leads screen').first().waitFor({ timeout: 60000 });
await page.getByText('QA REG BP 01 Leads screen').first().click();
const ok = await page.getByText('QA REG go referral').first().waitFor({ timeout: 45000 }).then(() => true).catch(() => false); log('loaded ' + ok); if (!ok) { await shot('BP/bp-c1-empty-' + Date.now()); return 'not loaded'; }
await sleep(1500);
await page.getByText('QA REG go web', { exact: true }).first().click(); await sleep(1500);
const nm = page.getByPlaceholder('Transition name'); log('name field: ' + await nm.inputValue());
await nm.fill('QA REG go web v2'); await sleep(800);
await page.getByRole('button', { name: 'Save as draft' }).click(); await sleep(4000);
await shot('BP/bp-02-draft-saved'); log('url ' + page.url()); log(reqs.join(' ; '));
return 1;
