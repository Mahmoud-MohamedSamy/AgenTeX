const L = '841043e1-c078-41f9-8d6e-dfd61bee45c3';
const out = {};
for (const [k, id] of [['ap14', '24e92b52'], ['or03', 'fe0e2cab-8fa2-44b9-9742-8e40f77f254b']]) {
  let rid = id;
  if (id.length < 30) { const s = JSON.parse(fs.readFileSync(RUN + '/out/state-AP.json', 'utf8')); const hit = JSON.stringify(s).match(new RegExp('24e92b52-[0-9a-f-]{27}')); rid = hit && hit[0]; }
  const a = await api('GET', `/workflow/approvals/records/${L}/${rid}`);
  const rec = await api('GET', `/modules/${L}/records/${rid}`); const d = rec.j?.data || {};
  out[k] = { rid, recOwner: d.ownerId || d.owner_id || d.owner, created: d.createdAt, approval: short(a.j?.data || a.j, 1500) };
}
out.users = ST.users;
return out;
