const ar = arr((await api('GET', '/workflow/assignment-rules?limit=200')).j?.data); const o = [];
for (const x of ar.filter(x => /^QA REG /.test(x.name) && x.isActive)) { const d = (await api('GET', '/workflow/assignment-rules/' + x.id)).j?.data || x; const r = await api('PATCH', '/workflow/assignment-rules/' + x.id, { ...d, isActive: false }); o.push(x.name + ' ' + r.s); }
if (o.length) ledger('switched off QA REG AR leftovers: ' + o.join(', ')); return o;
