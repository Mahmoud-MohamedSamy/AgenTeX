const W = JSON.parse(fs.readFileSync(RUN + '/out/state-WF.json', 'utf8'));
const ids = new Set(); const walk = v => { if (typeof v === 'string' && /^[0-9a-f]{8}-[0-9a-f]{4}-/.test(v)) ids.add(v); else if (v && typeof v === 'object') Object.values(v).forEach(walk); }; walk(W.rules || W);
const o = { checked: 0, off: [], alreadyOff: 0, notRule: 0 };
for (const id of ids) { const r = await api('GET', '/workflow/rules/' + id); if (r.s !== 200) { o.notRule++; continue; } const x = r.j.data; o.checked++;
  if (!/^QA REG /.test(x.name)) continue;
  if (x.isActive ?? x.status === 'Active') { const d = await api('POST', `/workflow/rules/${id}/deactivate`); o.off.push(x.name.slice(0, 28) + ' ' + d.s); } else o.alreadyOff++; }
// also the RP lane's workflow rule
const S = JSON.parse(fs.readFileSync(RUN + '/out/state-RP.json', 'utf8')); const rpIds = new Set(); const w2 = v => { if (typeof v === 'string' && /^[0-9a-f]{8}-/.test(v)) rpIds.add(v); else if (v && typeof v === 'object') Object.values(v).forEach(w2); }; w2(S);
for (const id of rpIds) { const r = await api('GET', '/workflow/rules/' + id); if (r.s === 200 && /^QA REG /.test(r.j.data.name) && (r.j.data.isActive ?? r.j.data.status === 'Active')) { const d = await api('POST', `/workflow/rules/${id}/deactivate`); o.off.push(r.j.data.name.slice(0, 28) + ' ' + d.s); } }
if (o.off.length) ledger('deactivated ' + o.off.length + ' more QA REG workflow rules (beyond the first 50 of the list)');
return o;
