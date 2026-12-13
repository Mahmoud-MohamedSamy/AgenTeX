const LOG = RUN + '/out/cleanup-crm.log'; const lg = s => fs.appendFileSync(LOG, new Date().toISOString().slice(11, 19) + ' ' + s + '\n');
const LEADS = '841043e1-c078-41f9-8d6e-dfd61bee45c3'; const f = JSON.parse(fs.readFileSync(RUN + '/out/cl-failed.json', 'utf8'));
const todo = f.filter(x => /QA REG AP 04 10pm|19 rejall/.test(x.raw.name)); const o = {};
for (const x of todo) { const id = x.raw.record_id;
  if (/approval/.test(x.raw.reason)) { const d = (await api('GET', `/workflow/approvals/records/${LEADS}/${id}`)).j?.data; o[x.raw.name] = { state: d?.state, inst: d?.instanceId?.slice(0, 8) };
    if (d?.instanceId) { o[x.raw.name].takeover = E(await api('POST', `/workflow/approvals/${d.instanceId}/takeover/approve`, { comment: 'QA REG cleanup' })).slice(0, 120); if (/^4/.test(o[x.raw.name].takeover)) o[x.raw.name].approve = E(await api('POST', `/workflow/approvals/${d.instanceId}/approve`, { comment: 'QA REG cleanup' })).slice(0, 120); } }
  else { const h = (await api('GET', `/workflow/reviews/records/${LEADS}/${id}/history`)).j?.data; const c = (h?.cycles || []).slice(-1)[0];
    const rs = await as('Mahmoud Samy')('POST', `/workflow/reviews/${c.requestId}/resubmit`, {}); await sleep(4000); const h2 = (await api('GET', `/workflow/reviews/records/${LEADS}/${id}/history`)).j?.data; const c2 = (h2?.cycles || []).slice(-1)[0];
    const ap = await api('POST', `/workflow/reviews/${c2.requestId}/approve`, {}); o[x.raw.name] = { resubmit: E(rs).slice(0, 80), after: c2?.status, approve: E(ap).slice(0, 100) }; } }
await sleep(4000); const ids = todo.map(x => x.raw.record_id); const r = await api('POST', `/modules/${LEADS}/records/mass-delete`, { record_ids: ids });
o.del = short({ deleted: r.j?.data?.deleted, errors: (r.j?.data?.errors || []).map(e => e.name + ': ' + e.reason) }, 800); lg('last locked: ' + o.del);
return o;
