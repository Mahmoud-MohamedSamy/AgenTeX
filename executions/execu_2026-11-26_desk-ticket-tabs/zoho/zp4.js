eval(require('fs').readFileSync(require('path').join(process.cwd(), 'zlib.js'), 'utf8'));
await page.goto('https://desk.zoho.com/agent/techegysolutions/tech/tickets/list/all-cases', { waitUntil: 'domcontentloaded', timeout: 120000 }).catch(() => {}); await sleep(10000);
const fp = await api('GET', B + 'tickets/featurePermissions?departmentId=' + D); out.fp = fp.s + ' ' + fp.t.slice(0, 1500);
const org = await api('GET', B + 'organizations/946801013'); const o = JSON.parse(org.t || '{}'); out.org = org.s + ' edition=' + o.edition + ' plan=' + (o.planName || o.subscriptionPlan || '') ;
const rl = await api('GET', B + 'relatedListItems?module=tickets'); out.related = rl.s + ' ' + rl.t.slice(0, 600);
