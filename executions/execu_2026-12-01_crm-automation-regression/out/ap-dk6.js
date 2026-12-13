const LEADS = '841043e1-c078-41f9-8d6e-dfd61bee45c3'; const o = {};
const recs = arr((await api('GET', `/modules/${LEADS}/records?limit=100&sort_by=created_at&sort_dir=desc`)).j?.data).filter(x => /^QA REG RP/.test(flat(x.data).first_name || '')).slice(0, 6);
for (const x of recs) { const h = await api('GET', `/workflow/reviews/records/${LEADS}/${x.id}/history`); o[flat(x.data).first_name + ' ' + x.id.slice(0, 8)] = h.s + ' cycles ' + arr(h.j?.data?.cycles || h.j?.data).length; }
const q = await api('GET', '/workflow/reviews/queue?limit=5'); o.reviewQueue = arr(q.j?.data).map(x => (x.submittedAt || x.createdAt || x.created_at)).slice(0, 5);
const ex = await api('GET', '/workflow/executions?limit=5&sort=-evaluatedAt'); o.execNewest = arr(ex.j?.data).map(x => (x.evaluatedAt || x.evaluated_at) + ' ' + x.triggerKind).slice(0, 5);
return o;
