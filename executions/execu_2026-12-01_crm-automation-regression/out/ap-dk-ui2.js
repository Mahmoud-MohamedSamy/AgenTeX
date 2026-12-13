const res = {};
await page.goto('https://staging-desk.taviportal.com/approvals', { waitUntil: 'domcontentloaded' }); await page.waitForSelector('text=Requested by me', { timeout: 120000 }); await sleep(2000);
await page.getByText('Requested by me', { exact: true }).first().click(); await page.waitForSelector('text=QA REG DK approval', { timeout: 60000 }).catch(() => res.notFound = true); await sleep(2000);
await shot('AP/dk-desk-approvals-requested', { fullPage: true });
const t = await text(); const i = t.indexOf('QA REG DK'); res.row = i >= 0 ? t.slice(i - 50, i + 250) : 'not shown';
return res;
