eval(require('fs').readFileSync(require('path').join(process.cwd(), 'zlib.js'), 'utf8'));
await page.goto('https://desk.zoho.com/agent/techegysolutions/tech/tickets/list/all-cases', { waitUntil: 'domcontentloaded', timeout: 120000 }).catch(() => {}); await sleep(10000);
out.signedIn = !/accounts\.zoho/.test(page.url());
const deps = await api('GET', B + 'departments?limit=20'); out.depts = deps.s + ' ' + (JSON.parse(deps.t || '{}').data || []).map(d => d.name + ':' + d.id + (d.isEnabled === false ? '(off)' : '')).join(', ');
const t = await api('GET', B + 'tickets?limit=3&departmentId=' + D); const tl = JSON.parse(t.t || '{}').data || []; out.tickets = tl.map(x => x.ticketNumber + ':' + x.id + ':' + x.status).join(', ');
const id = tl[0] && tl[0].id;
for (const p of ['tickets/' + id + '/childTickets', 'tickets/' + id + '/children', 'tickets/' + id + '/parentChildTickets', 'tickets/' + id + '?include=isChildTicket', 'parentChildTicketSettings', 'ticketSettings', 'settings/parentChildTicket', 'ticketSettings?departmentId=' + D, 'myinfo']) {
  const r = await api('GET', B + p); out[p.replace(id, '{id}')] = r.s + ' ' + r.t.slice(0, 300); }
