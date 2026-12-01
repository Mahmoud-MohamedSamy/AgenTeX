const reqs = []; page.on('response', r => { if (/blueprints/.test(r.url()) && r.request().method() !== 'GET') reqs.push(r.status() + ' ' + r.request().method() + ' ' + r.url().replace(/^https:\/\/[^/]+\/api\/v1/, '')); });
const N = 'QA REG BP 13 note attach'; const o = {};
await go('/settings/blueprints'); await page.getByText(N).first().waitFor({ timeout: 60000 });
const row = page.locator('tr:has-text("' + N + '")').first();
o.inProgressCol = await row.innerText();
const sw = row.locator('[role=switch], button[aria-checked]').first();
await sw.click(); await sleep(2500);
o.offDialog = (await page.locator('[role=dialog]').allInnerTexts()).join(' || ').slice(0, 500);
await shot('BP/bp-04-off-dialog');
const c = page.locator('[role=dialog] button').filter({ hasText: /Deactivate|Confirm|Turn off|Yes/ }); if (await c.count()) { await c.last().click(); await sleep(2500); }
o.switchAfter = await sw.getAttribute('aria-checked');
await row.locator('button').last().click(); await sleep(1200);
o.menu = (await page.locator('[role=menu]').allInnerTexts()).join(' | ');
await page.locator('[role=menuitem]').filter({ hasText: 'Delete' }).first().click(); await sleep(2000);
o.delDialog = (await page.locator('[role=dialog]').allInnerTexts()).join(' || ').slice(0, 600);
await shot('BP/bp-04-delete-dialog');
const d = page.locator('[role=dialog] button').filter({ hasText: /^Delete/ }); if (await d.count()) { await d.last().click(); await sleep(3000); }
o.afterDelete = ((await text()).match(/(cannot|can't|in progress|records|deleted)[^\n]{0,140}/i) || [''])[0];
await shot('BP/bp-04-after-delete');
o.reqs = reqs;
return o;
