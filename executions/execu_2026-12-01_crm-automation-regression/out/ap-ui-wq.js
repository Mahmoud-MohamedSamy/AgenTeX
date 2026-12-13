const res = { api: [] };
page.on('response', r => { if (/workqueue|work-queue|approvals/.test(r.url())) res.api.push(r.status() + ' ' + r.url().replace(/^https:\/\/[^/]+/, '').slice(0, 110) + ' ' + Math.round((Date.now() - t0) / 1000) + 's'); });
const t0 = Date.now(); await go('/workqueue');
const ok = await page.waitForSelector('text=QA REG AP 04 screen 2dec', { timeout: 180000 }).then(() => true).catch(() => false);
res.found = ok; res.sec = Math.round((Date.now() - t0) / 1000);
const t = await text(); res.err = /Couldn't load the work queue/.test(t); res.heads = [...new Set(t.match(/^[A-Z][A-Za-z ]{3,30}\(?\d*\)?$/gm) || [])].slice(0, 15);
if (ok) { const i = t.indexOf('QA REG AP 04 screen 2dec'); res.row = t.slice(i - 150, i + 150); await page.getByText('QA REG AP 04 screen 2dec').first().scrollIntoViewIfNeeded(); }
await shot('../plane/retest-NDC-3388-my-approvals');
return res;
