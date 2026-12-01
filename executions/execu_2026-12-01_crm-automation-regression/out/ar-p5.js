eval(fs.readFileSync(RUN + '/out/ar-h.js', 'utf8'));
const o = {};
for (const [k, fu] of Object.entries({ a: { type: 'Task', taskTitle: 'QA REG AR follow up', taskDueOffsetDays: 1, taskStatus: 'Not Started', taskPriority: 'low' }, b: { title: 'QA REG AR follow up', dueOffsetDays: 1, status: 'Not Started', priority: 'low' }, c: { kind: 'Task', title: 'QA REG AR follow up' } })) {
  const r = await api('POST', '/workflow/assignment-rules', ruleBody(L, 'QA REG AR shape fu2 ' + k, ['Import'], [entry(sw('first_name', 'QA REG AR FU'), [U.U], { followUpTask: fu })]));
  o[k] = r.s + ' ' + (r.s >= 300 ? errOf(r).slice(0, 200) : short(r.j?.data?.entries?.[0]?.followUpTask, 400)); if (r.j?.data?.id) await api('DELETE', '/workflow/assignment-rules/' + r.j.data.id);
}
return o;
