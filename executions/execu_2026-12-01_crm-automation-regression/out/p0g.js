const B = JSON.parse(fs.readFileSync(RUN + '/out/baseline-crm.json', 'utf8'));
const id = k => B.modules.find(m => m.key === k).id;
const STD = { leads: 'bf971461-', deals: 'fcba0068-', tasks: '40c084f2-' };
ST.layouts = ST.layouts || {};
const want = [['leads', 'RP'], ['leads', 'OR'], ['deals', 'RP'], ['deals', 'OR'], ['tasks', 'OR']];
const o = [];
for (const [k, tag] of want) {
  const key = k + '_' + tag; if (ST.layouts[key]) { o.push(key + ' exists'); continue; }
  const ls = arr((await api('GET', `/modules/${id(k)}/layouts`)).j?.data);
  const std = ls.find(l => l.id.startsWith(STD[k]));
  const full = (await api('GET', `/modules/${id(k)}/layouts/${std.id}`)).j?.data || std;
  const r = await api('POST', `/modules/${id(k)}/layouts`, { name: `QA REG Layout ${tag}`, views: full.views, assignedProfiles: [], accessMode: 'all_users', status: 'active' });
  const lid = r.j?.data?.id; o.push(key + ' ' + E(r) + ' ' + (lid || ''));
  if (lid) { ST.layouts[key] = lid; ledger(`layout QA REG Layout ${tag} on ${k} ${lid}`); }
}
saveState();
if (ST.layouts.deals_RP || ST.layouts.deals_OR) for (const t of ['deals_RP', 'deals_OR']) { const p = await api('GET', `/modules/${id('deals')}/pipelines?layout_id=${ST.layouts[t]}`); o.push(t + ' pipelines ' + p.s + ' ' + short(arr(p.j?.data).map(x => x.id + ' ' + x.name), 200)); }
const q = await api('GET', '/workflow/approvals/queue?limit=5');
o.push('approval queue newest: ' + short(arr(q.j?.data).slice(0, 3).map(x => x.submittedAt || x.submitted_at || x.createdAt), 200));
return o;
