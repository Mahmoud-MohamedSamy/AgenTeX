const LOG = RUN + '/out/cleanup-crm.log'; const lg = s => fs.appendFileSync(LOG, new Date().toISOString().slice(11, 19) + ' ' + s + '\n');
const inv = fs.readFileSync(RUN + '/out/cl-inv.jsonl', 'utf8').trim().split('\n').map(l => JSON.parse(l)); const L = inv.find(x => x.key === 'leads');
const pick = L.items.filter(x => /OR CTL|QA REG XP 06/.test(x.n)).slice(0, 2); const ids = pick.map(x => x.id); const o = { pick };
for (const [m, p, b] of [['POST', 'mass-delete', { record_ids: ids }], ['POST', 'bulk-delete', { record_ids: ids }], ['DELETE', '', { record_ids: ids }]]) {
  const r = await api(m, `/modules/${L.moduleId}/records${p ? '/' + p : ''}`, b); o[m + ' ' + p] = E(r).slice(0, 200) + ' ' + short(r.j?.data, 200); if (r.s < 300) { lg('bulk delete endpoint ' + m + ' ' + p + ' → ' + r.s + ' for ' + ids.join(',')); break; } }
o.after = []; for (const id of ids) o.after.push((await api('GET', `/modules/${L.moduleId}/records/${id}`)).s);
return o;
