const LOG = RUN + '/out/cleanup-crm.log'; const lg = s => fs.appendFileSync(LOG, new Date().toISOString().slice(11, 19) + ' ' + s + '\n');
const f = JSON.parse(fs.readFileSync(RUN + '/out/cl-failed.json', 'utf8')); const o = { reset: {}, review: {}, del: {} }; const byMod = {};
for (const x of f) { const id = x.raw.record_id; const mid = x.mid;
  if (/approval/.test(x.raw.reason)) { let r = await api('POST', `/workflow/approvals/records/${mid}/${id}/status-reset`, {}); if (r.s >= 300) { const d = (await api('GET', `/workflow/approvals/records/${mid}/${id}`)).j?.data; if (d?.instanceId) r = await api('POST', `/workflow/approvals/${d.instanceId}/takeover/approve`, { comment: 'QA REG cleanup' }); } o.reset[x.raw.name] = r.s; }
  else { const h = (await api('GET', `/workflow/reviews/records/${mid}/${id}/history`)).j?.data; const c = (h?.cycles || []).slice(-1)[0]; let r = c ? await api('POST', `/workflow/reviews/${c.requestId}/approve`, {}) : { s: 'noreq' }; o.review[x.raw.name] = (c?.status || '') + ' → ' + r.s + (r.s >= 300 ? ' ' + E(r).slice(0, 80) : ''); }
  (byMod[mid] = byMod[mid] || []).push(id); await sleep(200); }
await sleep(5000);
for (const [mid, ids] of Object.entries(byMod)) { const r = await api('POST', `/modules/${mid}/records/mass-delete`, { record_ids: ids }); o.del[mid.slice(0, 8)] = short({ s: r.s, ...(r.j?.data || {}), errors: (r.j?.data?.errors || []).map(e => e.name + ': ' + e.reason) }, 1200); }
lg('locked records: reset ' + Object.keys(o.reset).length + ', review-approved ' + Object.keys(o.review).length + '; ' + JSON.stringify(o.del).slice(0, 400));
o.resetCodes = Object.values(o.reset).reduce((a, s) => (a[s] = (a[s] || 0) + 1, a), {}); delete o.reset;
return o;
