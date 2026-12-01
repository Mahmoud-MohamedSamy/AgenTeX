eval(require('fs').readFileSync(require('path').join(process.cwd(), 'zlib.js'), 'utf8'));
const z = JSON.parse(require('fs').readFileSync('zticket.json', 'utf8'));
await page.goto('https://desk.zoho.com/agent/techegysolutions/tech/tickets/details/' + z.id, { waitUntil: 'domcontentloaded', timeout: 120000 }).catch(() => {}); await sleep(18000); await notNow();
const tm = await api('GET', B + 'tickets/' + z.id + '/timer'); out.timerApi = tm.s + ' ' + tm.t.slice(0, 200);
out.timerEls = await page.locator('[data-id*="imer" i], [data-title*="imer" i], [aria-label*="imer" i], [class*="imer" i]').evaluateAll(es => es.slice(0, 15).map(e => (e.getAttribute('data-id') || '') + '|' + (e.getAttribute('data-title') || e.getAttribute('aria-label') || '') + '|' + e.className.toString().slice(0, 40) + '|' + e.innerText.slice(0, 30)));
await shot('zf4-ticket');
