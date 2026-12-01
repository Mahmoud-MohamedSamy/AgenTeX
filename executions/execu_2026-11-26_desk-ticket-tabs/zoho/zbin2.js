eval(require('fs').readFileSync(require('path').join(process.cwd(), 'zlib.js'), 'utf8'));
const z = JSON.parse(require('fs').readFileSync('zticket.json', 'utf8'));
await page.goto('https://desk.zoho.com/agent/techegysolutions/tech/tickets/list/all-cases', { waitUntil: 'domcontentloaded', timeout: 120000 }).catch(() => {}); await sleep(10000);
const find = async () => { const r = await api('GET', B + 'recycleBin?limit=50&module=tickets'); return (JSON.parse(r.t || '{}').data || []).filter(i => i.id === z.id); };
const it = (await find())[0]; out.item = it ? { id: it.id, displayName: (it.displayName || '').slice(0, 60), type: it.type } : null;
if (!it || !/QA TT/.test(it.displayName || '')) { out.stop = 'not our ticket, nothing deleted'; return; }
const tries = [['DELETE', 'recycleBin?ids=' + z.id], ['POST', 'recycleBin/delete', { ids: [z.id] }], ['POST', 'recycleBin/deleteItems', { ids: [z.id] }], ['DELETE', 'recycleBin/tickets/' + z.id]];
for (const [m, p, b] of tries) { const r = await api(m, B + p, b); out[m + ' ' + p.replace(z.id, '{id}')] = r.s + ' ' + (r.t || '').slice(0, 120); if (r.s < 300) break; }
out.stillInBin = (await find()).length;
