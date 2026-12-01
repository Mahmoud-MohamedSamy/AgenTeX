const reqs = []; page.on('request', r => { if (/blueprints\//.test(r.url()) && r.method() !== 'GET') reqs.push(r.method() + ' ' + r.url().replace(/^https:\/\/[^/]+/, '')); });
await go('/settings/blueprints'); 
await page.getByText('QA REG BP 01 Leads screen').first().waitFor({ timeout: 60000 });
await page.getByText('QA REG BP 01 Leads screen').first().click(); await page.getByText('QA REG go referral').first().waitFor({ timeout: 45000 }).catch(() => log('designer not loaded in 45s')); await sleep(1500);
if (await page.getByRole('button', { name: 'Discard' }).count()) { await page.getByRole('button', { name: 'Discard' }).click(); await sleep(1000); }
log('url ' + page.url());
const t = await text(); log('reopened: name shown=' + t.includes('QA REG BP 01 Leads screen') + ' tr1=' + t.includes('QA REG go web') + ' tr2=' + t.includes('QA REG go referral') + ' issues=' + /Resolve the issues/.test(t));
await shot('BP/bp-02-reopened');
const pb = page.getByRole('button', { name: 'Publish' }); log('publish box ' + JSON.stringify(await pb.boundingBox())); await pb.evaluate(b => b.click()); await sleep(2500);
log('after publish click: ' + (await page.locator('[role=dialog]').allInnerTexts()).join(' || ').slice(0, 600));
const conf = page.locator('[role=dialog] button:has-text("Publish")'); if (await conf.count()) { await conf.last().click(); await sleep(3000); }
await shot('BP/bp-02-published');
log('after: url ' + page.url()); log(reqs.join(' ; '));
return 1;
