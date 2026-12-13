const LOG = RUN + '/out/cleanup-crm.log'; const lg = s => fs.appendFileSync(LOG, new Date().toISOString().slice(11, 19) + ' ' + s + '\n');
const C = JSON.parse(fs.readFileSync(RUN + '/out/cl-config.json', 'utf8')); const o = {};
// recycle bin count with paging
let total = 0, qa = 0, seen = new Set(); for (let p = 1; p <= 40; p++) { const b = await api('GET', `/audit/recycle-bin/items?app_key=crm&limit=100&page=${p}`); const it = arr(b.j?.data?.items || b.j?.data); const fresh = it.filter(x => !seen.has(x.id)); if (!fresh.length) break; fresh.forEach(x => seen.add(x.id)); total += fresh.length; qa += fresh.filter(x => /QA REG/.test(JSON.stringify(x))).length; }
o.bin = { total, qaReg: qa };
for (const l of C.qa.layouts.filter(l => /OR/.test(l.n) && ['leads', 'deals'].includes(l.key))) o['layout ' + l.key] = E(await api('DELETE', `/modules/${l.mod}/layouts/${l.id}`)).slice(0, 160);
const M = C.custom[0].id; o.mod = E(await api('DELETE', `/modules/${M}?cascade=true`)).slice(0, 200); o.modNow = (await api('GET', `/modules/${M}`)).s;
const lay = arr((await api('GET', '/modules?limit=200')).j?.data).filter(m => /qa_reg/.test(m.key || m.moduleKey || '')).map(m => m.key); o.modsLeft = lay;
lg('bin/layouts/module: ' + JSON.stringify(o));
return o;
