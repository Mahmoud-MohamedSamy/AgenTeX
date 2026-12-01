eval(require('fs').readFileSync(require('path').join(process.cwd(), 'zlib.js'), 'utf8'));
const z = JSON.parse(require('fs').readFileSync('zticket.json', 'utf8'));
await page.goto('https://desk.zoho.com/agent/techegysolutions/tech/tickets/list/all-cases', { waitUntil: 'domcontentloaded', timeout: 120000 }).catch(() => {}); await sleep(10000);
const rb = await api('GET', B + 'recycleBin?limit=50&module=tickets');
let items = []; try { items = JSON.parse(rb.t).data || []; } catch (e) {}
out.status = rb.s; out.count = items.length;
const mine = items.filter(i => JSON.stringify(i).includes(z.id) || JSON.stringify(i).includes('QA TT Zoho'));
out.keys = items[0] ? Object.keys(items[0]) : [];
out.mine = mine.map(i => ({ id: i.id, entityId: i.entityId, module: i.module || i.moduleName, name: (i.name || i.subject || '').slice(0, 60) }));
