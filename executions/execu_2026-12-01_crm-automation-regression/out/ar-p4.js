eval(fs.readFileSync(RUN + '/out/ar-h.js', 'utf8'));
const o = {};
for (const [k, fu] of Object.entries({ a: { subject: 'QA REG AR follow up' }, b: { subject: 'QA REG AR follow up', dueInDays: 1, priority: 'High', status: 'Not Started' }, c: 'x' })) {
  const r = await api('POST', '/workflow/assignment-rules', ruleBody(L, 'QA REG AR shape fu ' + k, ['Import'], [entry(G0 = sw('first_name', 'QA REG AR FU'), [U.U], { followUpTask: fu })]));
  o[k] = r.s + ' ' + (r.s >= 300 ? errOf(r).slice(0, 300) : short(r.j?.data?.entries?.[0]?.followUpTask, 300)); if (r.j?.data?.id) await api('DELETE', '/workflow/assignment-rules/' + r.j.data.id);
}
const acts = arr((await api('GET', '/workflow/actions?limit=50')).j?.data).filter(a => /task/i.test(a.type || a.kind || a.actionType || a.name)).slice(0, 2);
o.taskAction = short(acts, 900);
return o;
