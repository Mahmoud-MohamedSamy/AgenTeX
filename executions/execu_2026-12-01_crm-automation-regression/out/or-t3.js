eval(fs.readFileSync(RUN + '/out/or-h.js', 'utf8'));
const o = {};
o.exec = arr((await api('GET', '/workflow/executions?take=8')).j?.data).map(x => `${x.evaluatedAt} ${x.triggerKind} ${x.outcome} ${x.originName || ''} ${x.assignmentRuleId ? 'AR' : ''} rec ${String(x.recordId).slice(0, 8)}`);
for (const k of ['ar', 'wf', 'ap']) o['ex ' + k] = arr((await api('GET', `/workflow/executions?recordId=${OS.recs['ctl_' + k]}`)).j?.data).map(x => `${x.evaluatedAt} ${x.outcome} ${x.assignmentRuleId ? 'AR ' : ''}${x.errorMessage || ''}`);
const apd = (await api('GET', `/workflow/approval-processes/${OS.ap}`)).j?.data; o.ap = { on: apd.isActive, create: apd.executeOnCreate, crit: short(apd.rules?.[0]?.criteria, 200), guard: short(apd.entryGuard, 200) };
o.arDef = short((await api('GET', `/workflow/assignment-rules/${OS.ar}`)).j?.data, 500);
o.rpReq = await rv(OS.recs.ctl_rp);
return o;
