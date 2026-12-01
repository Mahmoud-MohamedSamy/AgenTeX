const out = {};
for (const k of ['a', 'b']) {
  const t = await getTicket(ST.RN[k]);
  const h = await api.O('GET', TK(ST.RN[k]) + '/history');
  const items = Array.isArray(h.j?.data?.items) ? h.j.data.items : (Array.isArray(h.j?.data) ? h.j.data : []);
  out[k + ' status'] = t.status;
  out[k + ' history'] = items.slice(-8).map(x => x.occurred_at.slice(5, 19) + ' ' + x.action + (x.new_value ? '=' + String(JSON.stringify(x.new_value)).slice(0, 40) : '') + ' by ' + (x.actor?.label || x.actor?.kind)).join(' | ');
}
return out;
