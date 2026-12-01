const out = {}; const T = ST.TGT; const nm = { [ST.S1]: 'S1', [ST.S2]: 'S2' };
for (const [k, id] of [['WF', '2917e016-dff8-4405-ad29-4bba828ec91d'], ['BP', 'aec64fb2-22fd-40fb-9b33-994466dacf6d'], ['AP', 'f8538d15-b7ae-4ac6-9ddf-8149cd0614c6']]) { const v = await getRec(T, id);
  out[k] = 'stage=' + (v.t_stage ?? '-') + ' approval=' + v.approval_status + ' lk_a=' + (nm[v.lk_a] || v.lk_a || '-') + ' t_name=' + (v.t_name ?? '-') + ' t_city=' + (v.t_city ?? '-') + ' t_code=' + (v.t_code ?? '-'); }
const a = (await api('GET', `/workflow/approvals/records/${T}/f8538d15-b7ae-4ac6-9ddf-8149cd0614c6`)).j?.data; out.APstate = a?.state + ' canApprove=' + a?.canApprove;
return out;
