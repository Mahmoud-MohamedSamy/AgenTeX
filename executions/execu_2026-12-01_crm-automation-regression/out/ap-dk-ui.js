const res = {};
await page.goto('https://staging-desk.taviportal.com/approvals', { waitUntil: 'domcontentloaded' }); await page.waitForSelector('text=QA REG DK approval', { timeout: 120000 }).catch(() => res.notFound = true); await sleep(3000);
await shot('AP/dk-desk-approvals-page', { fullPage: true });
const t = await text(); const i = t.indexOf('QA REG DK'); res.row = i >= 0 ? t.slice(i - 100, i + 200) : t.slice(0, 400);
const s = await page.evaluate(() => [...document.querySelectorAll('script[src]')].map(x => x.src)); res.scripts = s.slice(0, 5);
return res;
