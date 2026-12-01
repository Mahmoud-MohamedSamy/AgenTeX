const M = '841043e1-c078-41f9-8d6e-dfd61bee45c3', id = '3edf5d0d-6264-4306-a101-61f7918f319e'; const o = {};
await page.goto(H + `/modules/${M}/records/${id}`, { waitUntil: 'domcontentloaded' });
await page.locator('button', { hasText: 'QA REG 05 common' }).first().waitFor({ timeout: 120000 }); await sleep(2000);
await page.locator('button', { hasText: 'QA REG 05 common' }).first().click(); await sleep(2500);
o.dialog = (await page.locator('[role=dialog]').allInnerTexts()).join(' || ').slice(0, 300);
await page.locator('[role=dialog] button').filter({ hasText: /^Execute$/ }).first().click();
for (const s of [3, 10, 20]) { await sleep(s === 3 ? 3000 : (s === 10 ? 7000 : 10000)); o['state@' + s + 's'] = ((await text()).match(/CURRENT STATE\n([^\n]+)/) || [, '?'])[1] + ' / buttons: ' + (await page.locator('button:visible').allInnerTexts()).filter(t => /QA REG/.test(t)).join(','); }
await shot('BP/bp-c3-no-refresh');
o.toast = ((await text()).match(/(moved|success|transition)[^\n]{0,80}/i) || [''])[0];
await page.reload({ waitUntil: 'domcontentloaded' }); await page.getByText('CURRENT STATE').first().waitFor({ timeout: 120000 }); await sleep(2500);
o.afterReload = ((await text()).match(/CURRENT STATE\n([^\n]+)/) || [, '?'])[1];
await shot('BP/bp-c3-after-reload');
return o;
