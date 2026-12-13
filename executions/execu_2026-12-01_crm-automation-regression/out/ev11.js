const q = arr((await api('GET', '/workflow/approvals/queue?limit=100')).j?.data).filter(x => x.submittedAt > '2026-11-28T19:40');
const mods = { 'f42cbafd-ab4e-4a6b-a40c-02c1d0ecb430': 'Deals', '841043e1-c078-41f9-8d6e-dfd61bee45c3': 'Leads', 'a9d87b62-b704-4c2e-b2d5-1b745d7c2065': 'Tasks' };
const out = [];
for (const x of q.sort((a, b) => a.submittedAt < b.submittedAt ? -1 : 1)) {
  const r = await api('GET', `/modules/${x.moduleId}/records/${x.recordId}`);
  const d = r.j?.data || {}; const f = flat(d.values || d.fields || []);
  out.push([mods[x.moduleId] || x.moduleId.slice(0, 8), (f.full_name || f.first_name || f.deal_name || f.subject || d.name || '').toString().slice(0, 40), x.recordId.slice(0, 8), (d.createdAt || d.created_at || '').slice(0, 19), x.submittedAt.slice(0, 19), x.instanceId.slice(0, 8)].join(' | '));
}
return out;
