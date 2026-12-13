eval(fs.readFileSync(RUN + '/out/wf-lib.js', 'utf8'));
const id = 'a419d94d-80c4-461a-aba4-136cb6f04199';
const v = await get('leads', id);
const rid = WS.rules['R1 recheck'];
const ex = arr((await api('GET', `/workflow/executions?ruleId=${rid}&take=10`)).j?.data).map(e => e.evaluatedAt + ' ' + e.recordId?.slice(0,8) + ' ' + e.outcome + ' ' + (e.dispatches || []).map(d => d.actionType + ':' + d.status).join(','));
return { at: new Date().toISOString(), control: v.wf_3 || null, ownerA: v.owner === ST.users.A, custom: (await findRecs('custom', 'QA REG WF R1')).length, tasks: (await tasksFor(id, 'QA REG WF')).length, ruleExecs: ex };
