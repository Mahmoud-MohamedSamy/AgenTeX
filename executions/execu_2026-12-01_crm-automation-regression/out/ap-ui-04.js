const LEADS = '841043e1-c078-41f9-8d6e-dfd61bee45c3'; const res = {};
await go(`/modules/${LEADS}/records/new`);
await page.waitForSelector('text=Create Lead', { timeout: 120000 }); await sleep(3000);
res.fields = await page.locator('[data-rule-field]').evaluateAll(els => els.map(e => e.getAttribute('data-rule-field')).slice(0, 15));
const nm = page.locator('input[placeholder="Full Name"]').first();
await nm.fill('QA REG AP 04 screen 2dec'); await sleep(500);
await page.locator('button').filter({ hasText: /^Save$/ }).first().click();
await page.waitForURL(u => /\/records\/[0-9a-f-]{36}/.test(u.href), { timeout: 60000 }).catch(() => {});
const m = page.url().match(/records\/([0-9a-f-]{36})/); res.id = m && m[1];
if (!res.id) { await shot('AP/ap-04-save-fail', { fullPage: true }); res.err = (await text()).match(/[^\n]*(required|error|invalid)[^\n]{0,150}/gi); return res; }
res.savedAt = new Date().toISOString(); await sleep(2000); await shot('AP/ap-04-record', { fullPage: true });
const t = await text();
res.badge = t.match(/(Pending approval|Not submitted|Approved|Rejected|Locked while awaiting approval)/g);
res.buttons = (await page.locator('button').allInnerTexts()).filter(x => /approv|reject|respond|delegate|withdraw|recall/i.test(x));
return res;
