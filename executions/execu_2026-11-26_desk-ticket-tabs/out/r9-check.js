const out = {};
for (const k of ['a', 'b']) {
  const d = (await api.O('GET', TK(ST.RN[k]))).j?.data || {};
  const flat = JSON.stringify(d);
  out[k + ' num'] = d.ticket_number || d.ticket?.ticket_number;
  out[k + ' rc'] = (flat.match(/"[a-z_]*(confirm|resolution_status|feedback|declin|accept)[a-z_]*":[^,]{0,80}/gi) || []).slice(0, 10);
  const r = await api.O('GET', TK(ST.RN[k]) + '/resolution'); out[k + ' resolution'] = E(r) + ' ' + short(r.j?.data, 400);
}
return out;
