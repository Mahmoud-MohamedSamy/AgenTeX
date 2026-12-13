const res = {}; const LEADS = '841043e1-c078-41f9-8d6e-dfd61bee45c3'; const id = 'f8017866-5181-4938-a890-025bfba77985';
await go('/workqueue'); const t0 = Date.now();
await page.waitForFunction(() => !/Loading your work queue/.test(document.body.innerText), null, { timeout: 120000 }).catch(() => res.stillLoading = true); res.loadSec = (Date.now() - t0) / 1000;
await sleep(3000); let t = await text(); res.err = /Couldn't load the work queue/.test(t);
res.sections = [...new Set(t.match(/[^\n]*(Approval|Review|Tasks?|Pending)[^\n]*/g) || [])].slice(0, 10);
const i = t.indexOf('QA REG AP 04 screen 2dec'); res.row = i >= 0 ? t.slice(i - 100, i + 200) : null;
if (res.row) { await page.getByText('QA REG AP 04 screen 2dec').first().scrollIntoViewIfNeeded(); }
await shot('../plane/retest-NDC-3388-workqueue', { fullPage: true });
await go(`/modules/${LEADS}/records/${id}`); await page.waitForSelector('text=QA REG AP 04 screen 2dec', { timeout: 120000 }); await sleep(5000);
res.recBtns = (await page.locator('button').allInnerTexts()).map(x => x.trim()).filter(x => /approv|reject|delegate/i.test(x));
res.recText = (await text()).match(/[^\n]*(Pending approval|Level 1|awaiting your|approver)[^\n]*/gi)?.slice(0, 6);
await shot('../plane/retest-NDC-3388-record-approver', { fullPage: true });
return res;
