eval(require('fs').readFileSync(require('path').join(process.cwd(), 'zlib.js'), 'utf8'));
await page.goto('https://desk.zoho.com/agent/techegysolutions/tech/tickets/list/all-cases', { waitUntil: 'domcontentloaded', timeout: 120000 }).catch(() => {}); await sleep(12000); await notNow();
await page.mouse.click(1461, 24); await sleep(8000); await notNow();
out.url = page.url();
const s = page.locator('input[placeholder*="earch"]:visible'); out.searchBoxes = await s.count();
if (out.searchBoxes) { await s.first().fill('parent'); await sleep(4000); }
await shot('zp5-setup'); out.txt = (await body()).slice(0, 2000);
