const resp = []; page.on('response', async r => { if (['PATCH', 'PUT', 'POST'].includes(r.request().method()) && /records/.test(r.url())) { let b = ''; try { b = (await r.text()).slice(0, 500); } catch (e) { } resp.push(r.request().method() + ' ' + r.url().replace(/.*api\/v1/, '') + ' ' + r.status() + ' ' + b); } });
await go('/modules/a9d87b62-b704-4c2e-b2d5-1b745d7c2065/records'); await sleep(5000);
const row = page.locator('tbody tr', { hasText: 'mahmoud.mahamed1515' }).first();
await row.locator('input[type=checkbox], [role=checkbox]').first().click(); await sleep(1200);
await page.locator('button:has(svg.lucide-ellipsis), button[aria-label*="More"]').first().click(); await sleep(1200); await shot('u9-more');
const items = (await page.locator('[role=menuitem]:visible').allInnerTexts()).map(x => x.trim()); log('more menu ' + JSON.stringify(items));
const mu = page.locator('[role=menuitem]:visible', { hasText: /Mass Update|Update|Bulk/i }).first();
if (await mu.count()) { await mu.click(); await sleep(2000); await shot('u9-mass-update'); log('dialog ' + (await page.locator('[role=dialog]:visible').allInnerTexts()).join(' | ').slice(0, 600)); }
return resp;
