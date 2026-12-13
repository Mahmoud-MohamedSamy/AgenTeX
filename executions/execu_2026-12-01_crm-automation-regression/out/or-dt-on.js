eval(fs.readFileSync(RUN + '/out/or-dt-h.js', 'utf8'));
const I = SD.items; const want = (process.env.ORON || '').split(','); const on = process.env.ORSTATE !== 'off'; const o = {};
for (const k of want.filter(Boolean)) { const it = I[k]; if (!it) { o[k] = 'missing'; continue; }
  if (it.kind === 'workflow') o[k] = E(await api('POST', `/workflow/rules/${it.id}/${on ? 'activate' : 'deactivate'}`));
  else if (it.kind === 'approval') o[k] = E(await api('PATCH', `/workflow/approval-processes/${it.id}/active`, { isActive: on }));
  else if (it.kind === 'review') o[k] = E(await api('PATCH', `/workflow/review-processes/${it.id}/active`, on ? { isActive: true } : { isActive: false, pendingAction: 'reject_all' }));
  else if (it.kind.startsWith('blueprint')) { const M = it.kind.split(':')[1]; const g = (await api('GET', `/modules/${M}/blueprints/${it.id}`)).j?.data; o[k] = E(await api('PUT', `/modules/${M}/blueprints/${it.id}`, { isActive: on, definition: g.definition, revision: g.revision })); } }
return o;
