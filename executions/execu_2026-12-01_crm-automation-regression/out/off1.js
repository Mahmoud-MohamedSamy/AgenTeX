const o = { wf: [], ar: [], rp: [] };
let all = [];
for (let p = 1; p <= 10; p++) { const r = await api('GET', `/workflow/rules?limit=50&page=${p}`); const it = arr(r.j?.data); all = all.concat(it); if (it.length < 50) break; }
const seen = new Set(); all = all.filter(x => !seen.has(x.id) && seen.add(x.id));
o.wfTotal = all.length;
for (const x of all.filter(x => /^QA REG /.test(x.name) && (x.isActive ?? x.status === 'Active'))) { const r = await api('POST', `/workflow/rules/${x.id}/deactivate`); o.wf.push(x.name.slice(0, 30) + ' ' + r.s); }
const ar = arr((await api('GET', '/workflow/assignment-rules?limit=200')).j?.data);
for (const x of ar.filter(x => /^QA REG /.test(x.name) && x.isActive)) { const d = (await api('GET', '/workflow/assignment-rules/' + x.id)).j?.data || x; const r = await api('PATCH', '/workflow/assignment-rules/' + x.id, { ...d, isActive: false }); o.ar.push(x.name + ' ' + r.s); }
const rp = arr((await api('GET', '/workflow/review-processes?limit=200')).j?.data);
for (const x of rp.filter(x => /^QA REG /.test(x.name) && x.isActive)) { let r = await api('PATCH', `/workflow/review-processes/${x.id}/active`, { isActive: false }); o.rp.push(x.name + ' ' + E(r)); }
const ap = arr((await api('GET', '/workflow/approval-processes?limit=200')).j?.data); o.apActive = ap.filter(x => /^QA REG /.test(x.name) && x.isActive).map(x => x.name);
o.wfStillActive = (await (async () => { let a = []; for (let p = 1; p <= 10; p++) { const it = arr((await api('GET', `/workflow/rules?limit=50&page=${p}`)).j?.data); a = a.concat(it); if (it.length < 50) break; } return a.filter(x => /^QA REG /.test(x.name) && (x.isActive ?? x.status === 'Active')).length; })());
ledger('deactivated leftover QA REG rules after outage: wf ' + o.wf.length + ', ar ' + o.ar.length + ', rp ' + o.rp.length);
return o;
