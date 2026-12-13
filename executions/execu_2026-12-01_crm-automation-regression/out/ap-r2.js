const list = arr((await api('GET', '/workflow/approval-processes?limit=200')).j?.data); const o = { fa: [], ra: [], kinds: new Set(), stage: [], assignTask: [] };
for (const x of list) { const d = (await api('GET', '/workflow/approval-processes/' + x.id)).j?.data; for (const r of d?.rules || []) {
  if (r.finalActions?.length && o.fa.length < 4) o.fa.push(short(r.finalActions, 700)); if (r.rejectionActions?.length && o.ra.length < 2) o.ra.push(short(r.rejectionActions, 500));
  for (const l of r.levels || []) { o.kinds.add(l.approver?.kind + '/' + (l.approver?.mode || '') + (l.assignToSubmitterManager ? '/mgr' : '')); if (l.afterStageUpdateFields && o.stage.length < 1) o.stage.push(short(l.afterStageUpdateFields, 300)); if (l.assignTask && o.assignTask.length < 1) o.assignTask.push(short(l.assignTask, 300)); if (l.approver?.kind !== 'users' && o.kinds.size < 12) o['ex_' + l.approver?.kind] = short(l.approver, 200); } } }
o.kinds = [...o.kinds]; return o;
