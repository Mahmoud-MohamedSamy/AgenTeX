eval(fs.readFileSync(RUN + '/out/aplib.js', 'utf8'));
const D = { 'x-app-key': 'desk' }; const T = '88e8ea44-1658-4df3-9930-d0902b91073d', LAY = '1b55c25d-eb27-4046-afd1-b292398b435b'; const da = (m, p, b) => api(m, p, b, D);
const dr = (await da('GET', '/desk/departments?limit=200')).j?.data; const dept = arr(dr?.departments || dr).find(d => d.name === 'QA PA Dept 1').id; const o = {};
// F-AP1: can the approver act? can admin decide on behalf?
const tid = SA.dk2.bpTicket; const aid = '810c5cf5-1cdb-443b-a8d6-9ac417b3edfe';
o.samyDecide = E(await U('POST', `/desk/tickets/${tid}/approvals/${aid}/approve`, { comment: 'not an agent' }, D));
const item = (await da('GET', `/desk/approvals/${aid}`)).j?.data?.item; o.ownerView = short({ status: item?.status, can_decide: item?.can_decide }, 120);
o.ownerOnBehalf = E(await da('POST', `/desk/tickets/${tid}/approvals/${aid}/approve`, { comment: 'admin on behalf', on_behalf_reason: 'QA REG DK approver is not an agent', on_behalf_of_user_id: UID.U }));
o.after = (await da('GET', `/desk/approvals/${aid}`)).j?.data?.item?.status;
// F-WF-6 Desk
const w = await da('POST', '/workflow/rules', { moduleId: T, appKey: 'desk', name: 'QA REG DK F6 task', description: 'F-WF-6 desk check', isActive: true, mode: 'Recurring', trigger: { kind: 'RecordCreated' }, criteria: { kind: 'StringMatch', field: 'subject', operator: 'StartsWith', stringValue: 'QA REG DK F6 ', caseInsensitive: false }, actions: [{ order: 0, delaySeconds: 0, type: 'Task', taskTitle: 'QA REG DK F6 task', taskDueOffsetDays: 1, taskStatus: 'Not Started', taskPriority: 'normal', taskNotifyAssignee: false }], departmentIds: [dept] });
o.deskRule = E(w); SA.dk2.wfDesk = w.j?.data?.id; saveSA(); if (SA.dk2.wfDesk) ledger('AP dk2 desk rule QA REG DK F6 task ' + SA.dk2.wfDesk);
const r = await da('POST', `/modules/${T}/records`, { layout_id: LAY, data: vals({ subject: 'QA REG DK F6 ticket', status: 'Open', department: dept, email: 'mahmoud.mmohamedsamy+qareg@gmail.com', channel: 'web', priority: 'medium' }) }); const t6 = r.j?.data?.id; SA.dk2.f6ticket = t6; saveSA(); ledger('AP dk2 ticket QA REG DK F6 ticket ' + t6);
const ex = await waitFor(async () => { const e = arr((await da('GET', '/workflow/executions?limit=20&app_key=desk')).j?.data).find(x => x.recordId === t6 || JSON.stringify(x).includes(t6)); return e || null; }, 120, 5000);
o.deskExec = ex ? short({ outcome: ex.outcome, at: ex.evaluatedAt, actions: ex.actions || ex.dispatches }, 300) : 'no execution in 120s';
await sleep(5000);
const act6 = await da('GET', `/desk/tickets/${t6}/activity`); const acts = arr(act6.j?.data?.items || act6.j?.data?.activities || act6.j?.data);
o.deskActivity = { s: act6.s, n: acts.length, tasks: acts.filter(x => /task/i.test(JSON.stringify(x))).slice(0, 3).map(x => short(x, 160)) };
const DT = arr((await da('GET', '/modules?limit=200')).j?.data).find(m => /activit|task/i.test(m.key || '') && /task/i.test(JSON.stringify(m.labels || m.name)));
o.deskTaskModule = DT ? DT.key + ' ' + DT.id.slice(0, 8) : 'none';
if (DT) { const tl = arr((await da('GET', `/modules/${DT.id}/records?limit=30&sort_by=created_at&sort_dir=desc`)).j?.data).filter(x => /QA REG DK F6 task/.test(JSON.stringify(x.data))); o.deskTask = tl.map(x => { const v = flat(x.data); return { id: x.id.slice(0, 8), related_to: v.related_to, related_record_id: v.related_record_id, ticket: v.ticket || v.ticket_id }; }); }
o.deskRuleOff = E(await da('PATCH', `/workflow/rules/${SA.dk2.wfDesk}/deactivate`, {})) ;
saveSA(); return o;
