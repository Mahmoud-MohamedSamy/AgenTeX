const AP = process.env.AP; await page.goto(H + '/settings/process-management/approval-processes/' + AP, { waitUntil: 'domcontentloaded' }); await sleep(10000); await shot('u10-ap-settings', { fullPage: true });
const t = await text(); return t.slice(t.indexOf("Rule Criteria"), t.indexOf("Rule Criteria") + 1800);
