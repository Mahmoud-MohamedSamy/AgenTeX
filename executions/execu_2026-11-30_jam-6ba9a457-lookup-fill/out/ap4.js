const out = {}; const T = ST.TGT, id = ST.APREC; const nm = { [ST.S1]: 'S1' };
for (const [m, p, b] of [['POST', `/workflow/approvals/records/${T}/${id}/submit`, {}], ['POST', `/workflow/approvals/submit`, { moduleId: T, recordId: id }], ['POST', `/workflow/approvals`, { moduleId: T, recordId: id }]]) {
  const r = await api(m, p, b); out[p.replace(T, 'M').replace(id, 'R')] = E(r).slice(0, 200); if (r.s < 300) break; }
await sleep(4000);
const st = (await api('GET', `/workflow/approvals/records/${T}/${id}`)).j?.data; out.state = st?.state + ' inst=' + (st?.instanceId ? 'yes' : 'no') + ' canApprove=' + st?.canApprove;
if (st?.instanceId) { const r = await api('POST', `/workflow/approvals/${st.instanceId}/approve`, { comment: 'QA LF approve' }); out.approve = E(r).slice(0, 250);
  let v; for (let i = 0; i < 8; i++) { await sleep(3000); v = await getRec(T, id); if (v.lk_a) break; } out['AP-01 after approval'] = 'approval=' + v.approval_status + ' lk_a=' + (nm[v.lk_a] || v.lk_a || '-') + ' t_name=' + (v.t_name ?? '-') + ' t_city=' + (v.t_city ?? '-'); }
return out;
