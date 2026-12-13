const D = { 'x-app-key': 'desk' }; const dapi = (m, p, b) => api(m, p, b, D);
const led = fs.readFileSync(RUN + '/ledger.md', 'utf8'); const ids = [...led.matchAll(/Desk tag QA REG DK tag ([0-9a-f-]{36})/g)].map(m => m[1]);
const o = { ids };
for (const id of ids) { const g = await dapi('GET', `/desk/tags/${id}`); o['get ' + id.slice(0, 8)] = g.s + ' ' + (g.j?.data?.name || ''); if (g.s === 200) { const x = await dapi('DELETE', `/desk/tags/${id}?confirm=true`); o['del ' + id.slice(0, 8)] = x.s; fs.appendFileSync(RUN + '/out/cleanup-desk.log', new Date().toISOString().slice(0, 19) + ' tag delete QA REG DK tag ' + id + ' ' + x.s + '\n'); } }
const r = await dapi('GET', '/desk/tags?take=500&department_id=bc53682c-7271-4fe0-8c32-99eff3a10bb1'); o.rt19Tags = r.s + ' ' + arr(r.j?.data).map(t => t.name).slice(0, 20).join(', ');
const bin = await dapi('GET', '/audit/recycle-bin/items?app_key=desk&limit=200'); const it = arr(bin.j?.data); o.bin = it.length; o.binQa = it.filter(x => /QA REG DK/.test(JSON.stringify(x))).length;
return o;
