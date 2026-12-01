eval(require('fs').readFileSync(require('path').join(process.cwd(), 'zlib.js'), 'utf8'));
await page.goto('https://desk.zoho.com/agent/techegysolutions/tech/setup', { waitUntil: 'domcontentloaded', timeout: 120000 }).catch(() => {});
for (let k = 0; k < 60; k++) { await sleep(2000); const f = F(); if (f && /Workflows|Customization/.test(await body(f))) break; }
await notNow(); await sleep(2000);
out.frames = page.frames().map(f => f.url().slice(0, 90));
const f = F(); out.txt = f ? (await body(f)).slice(0, 2500) : 'no frame';
await shot('zp2-setup');
