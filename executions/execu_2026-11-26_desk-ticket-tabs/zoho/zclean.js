eval(require('fs').readFileSync(require('path').join(process.cwd(), 'zlib.js'), 'utf8'));
const z = JSON.parse(require('fs').readFileSync('zticket.json', 'utf8'));
await page.goto('https://desk.zoho.com/agent/techegysolutions/tech/tickets/list/all-cases', { waitUntil: 'domcontentloaded', timeout: 120000 }).catch(() => {}); await sleep(10000);
const st = await api('POST', B + 'tickets/' + z.id + '/timer?action=STOP'); out.stop = st.s + ' ' + st.t.slice(0, 150);
out.timer = (await api('GET', B + 'tickets/' + z.id + '/timer')).t.slice(0, 120);
const te = JSON.parse((await api('GET', B + 'tickets/' + z.id + '/timeEntry')).t || '{}').data || []; out.entries = te.length;
const tr = await api('POST', B + 'tickets/moveToTrash', { ticketIds: [z.id] }); out.trash = tr.s + ' ' + tr.t.slice(0, 150);
const rb = await api('GET', B + 'recycleBin?limit=50'); const items = (JSON.parse(rb.t || '{}').data || []); out.rbStatus = rb.s + ' ' + rb.t.slice(0, 200);
const mine = items.filter(i => i.entityId === z.id || i.id === z.id || /QA TT Zoho/.test(i.name || i.subject || ''));
out.rbMine = mine.map(i => i.id + ':' + (i.name || i.subject));
for (const i of mine) { for (const [m, p, b] of [['POST', 'recycleBin/deletePermanently', { ids: [i.id] }], ['DELETE', 'recycleBin/' + i.id]]) { const r = await api(m, B + p, b); out['purge ' + m + ' ' + p.split('/')[1]] = r.s + ' ' + r.t.slice(0, 120); if (r.s < 300) break; } }
const after = JSON.parse((await api('GET', B + 'recycleBin?limit=50')).t || '{}').data || []; out.stillInBin = after.filter(i => i.entityId === z.id || i.id === z.id || /QA TT Zoho/.test(i.name || i.subject || '')).length;
const tk = await api('GET', B + 'tickets/' + z.id); out.ticketGet = tk.s;
