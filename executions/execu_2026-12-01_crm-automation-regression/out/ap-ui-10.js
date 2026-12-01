const LEADS = '841043e1-c078-41f9-8d6e-dfd61bee45c3'; const res = {}; const P = process.env.P10;
await go(`/modules/${LEADS}/records/${P}`); await page.waitForSelector('text=QA REG AP 10 locked', { timeout: 120000 }).catch(() => res.slow = true); await sleep(5000); await shot('AP/ap-10-record-U', { fullPage: true });
const t = await text(); res.lock = t.match(/(Pending approval|Locked while awaiting approval|awaiting approval)[^\n]*/g)?.slice(0, 4);
res.btns = (await page.locator('button').allInnerTexts()).map(x => x.trim()).filter(x => x && x.length < 25).slice(0, 40);
return res;
