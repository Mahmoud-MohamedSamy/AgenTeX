const out = {}; const T = ST.TGT; const id = ST.APREC; const nm = { [ST.S1]: 'S1' };
let a = null;
for (const p of [`/workflow/approvals/records/${id}`, `/workflow/approvals/queue`, `/workflow/approvals/me`]) {
  const r = await api('GET', p); const s = JSON.stringify(r.j?.data || ''); out[p.replace(T, 'M').replace(id, 'R')] = r.s + ' has=' + s.includes(id);
  if (r.s === 200 && s.includes(id)) { const items = arr(r.j?.data); a = items.find(x => JSON.stringify(x).includes(id)); if (a) { out.approvalKeys = Object.keys(a).join(','); break; } } }
if (a) { const aid = a.approval_id || a.approvalId || a.id; const r = await api('POST', `/workflow/approvals/${aid}/approve`, { comment: 'QA LF approve' }); out.approve = E(r).slice(0, 250);
  let v; for (let i = 0; i < 8; i++) { await sleep(3000); v = await getRec(T, id); if (v.lk_a) break; } out['AP-01 after approval'] = 'approval=' + v.approval_status + ' lk_a=' + (nm[v.lk_a] || v.lk_a || '-') + ' t_name=' + (v.t_name ?? '-') + ' t_city=' + (v.t_city ?? '-') + ' t_code=' + (v.t_code ?? '-'); }
return out;
