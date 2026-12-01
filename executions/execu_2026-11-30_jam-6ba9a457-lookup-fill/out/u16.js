await page.goto(H + '/settings/process-management/approval-processes/new', { waitUntil: 'domcontentloaded' }); await sleep(10000); await shot('u16-new', { fullPage: true });
const t = await text(); return t.slice(t.indexOf('STORAGE') + 60, t.indexOf('STORAGE') + 2500);
