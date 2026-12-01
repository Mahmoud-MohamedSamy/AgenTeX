eval(require('fs').readFileSync(require('path').join(process.cwd(), 'zlib.js'), 'utf8'));
const reqs = new Set(); page.on('request', r => { const u = r.url(); if (/supportapi/.test(u)) reqs.add(r.method() + ' ' + u.replace(/^https:\/\/[^/]+\/supportapi\/zd\/techegysolutions/, '').replace(/\d{16,}/g, '{id}').slice(0, 150)); });
await page.goto('https://desk.zoho.com/agent/techegysolutions/tech/tickets/details/1499272000000521106', { waitUntil: 'domcontentloaded', timeout: 120000 }).catch(() => {}); await sleep(18000); await notNow();
await shot('zp3-ticket');
const more = page.locator('[data-title="More Actions"], [aria-label*="More"], [data-id*="more" i]'); out.more = await more.count();
out.text = (await body()).slice(0, 1200);
out.reqs = [...reqs].filter(x => /ticket|parent|child|setting/i.test(x)).slice(0, 40);
