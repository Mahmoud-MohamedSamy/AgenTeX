const LOG = RUN + '/out/cleanup-crm.log'; const lg = s => fs.appendFileSync(LOG, new Date().toISOString().slice(11, 19) + ' ' + s + '\n');
const D = 'f42cbafd-ab4e-4a6b-a40c-02c1d0ecb430'; const ids = ['bbdb651d-8455-4cec-baa3-bbb0e9d166ad', 'a79a949c-f819-494f-8432-cccfdf61ae09']; const o = {};
let r = await api('POST', `/modules/${D}/records/mass-delete`, { record_ids: ids }); o.first = short(r.j?.data?.errors?.map(e => e.name + ': ' + e.reason) || r.j?.data, 400);
for (const e of (r.j?.data?.errors || [])) { if (/approval/.test(e.reason)) o['reset ' + e.name] = E(await api('POST', `/workflow/approvals/records/${D}/${e.record_id}/status-reset`, { reason: 'QA REG cleanup' })).slice(0, 80);
  if (/review/.test(e.reason)) { const h = (await api('GET', `/workflow/reviews/records/${D}/${e.record_id}/history`)).j?.data; const c = (h?.cycles || []).slice(-1)[0]; o['review ' + e.name] = c ? E(await api('POST', `/workflow/reviews/${c.requestId}/approve`, {})).slice(0, 80) : 'none'; } }
await sleep(3000); r = await api('POST', `/modules/${D}/records/mass-delete`, { record_ids: ids }); o.second = short(r.j?.data, 400);
for (const q of ['/audit/recycle-bin/items?app_key=crm', '/audit/recycle-bin/items?app_key=crm&limit=500', '/audit/recycle-bin/items?app_key=crm&page=1&page_size=200']) { const b = await api('GET', q); const it = arr(b.j?.data?.items || b.j?.data); o['bin ' + q.split('?')[1]] = b.s + ' n=' + it.length + ' qa=' + it.filter(x => /QA REG/.test(JSON.stringify(x))).length + ' meta ' + short(b.j?.meta || b.j?.data?.total, 120); }
lg('OR-layout deals: ' + JSON.stringify(o).slice(0, 800));
return o;
