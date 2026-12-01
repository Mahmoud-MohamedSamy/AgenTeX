const out = {}; const T = ST.TGT, id = ST.APREC;
for (const p of ['/workflow/approvals/queue', '/workflow/approvals/me', `/workflow/approvals/records/${T}/${id}`, `/workflow/approvals/records/qa_lf_tgt/${id}`]) { const r = await api('GET', p); const d = r.j?.data; out[p.replace(T, 'M').replace(id, 'R')] = r.s + ' ' + short(Array.isArray(d) ? { n: d.length, first: d[0] } : d, 500); }
return out;
