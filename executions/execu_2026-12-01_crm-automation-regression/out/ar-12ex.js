eval(fs.readFileSync(RUN + '/out/ar-h.js', 'utf8'));
const r = await api('GET', `/workflow/executions?assignmentRuleId=${AR.UI01b}&take=5`);
return arr(r.j?.data).map(x => `${x.evaluatedAt?.slice(5, 19)} ${x.outcome} ${x.recordId?.slice(0, 8)} ${x.triggerKind}`);
