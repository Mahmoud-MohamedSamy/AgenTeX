const N = 'QA REG DK 1'; const o = {};
const reqs = []; page.on('request', r => { if (r.url().includes('/api/v1/') && r.method() === 'DELETE') reqs.push('DELETE ' + r.url().split('/api/v1')[1]); });
await page.goto(H + '/settings/automation/blueprints?department=a373cfd1-85e8-495d-af9a-1a003d2a08a3', { waitUntil: 'domcontentloaded' });
const sel = page.locator('select').first(); await sleep(6000);
o.deptSelect = await page.locator('select').count();
const deptOpt = await page.locator('select option').allInnerTexts().catch(() => []); const pa = deptOpt.find(x => /QA PA Dept 1/.test(x)); if (pa) { await page.locator('select').first().selectOption({ label: pa }); await sleep(3000); }
await page.getByText(N, { exact: true }).first().waitFor({ timeout: 60000 });
const row = page.locator(':is(tr,li,[role=row],div[class*=row]):has-text("' + N + '")').last();
await row.locator('button').last().click(); await sleep(1500);
o.menu = (await page.locator('[role=menu]').allInnerTexts()).join(' | ');
await page.locator('[role=menuitem]').filter({ hasText: /Delete/ }).first().click(); await sleep(2000);
const dlg = page.locator('[role=dialog], [role=alertdialog]').last(); o.dialog = (await dlg.innerText().catch(() => '')).replace(/\n+/g, ' / ').slice(0, 300);
await shot('BP/dk-delete-dialog');
await dlg.getByRole('button', { name: /^Delete/ }).last().click(); await sleep(2000);
o.msg = (await text()).split(String.fromCharCode(10)).filter(l => /cannot|in progress|Revoke|could not|failed|error|deleted/i.test(l)).slice(0, 5);
await shot('BP/dk-after-delete'); await sleep(2000);
o.stillListed = await page.getByText(N, { exact: true }).count(); o.reqs = reqs;
return o;
