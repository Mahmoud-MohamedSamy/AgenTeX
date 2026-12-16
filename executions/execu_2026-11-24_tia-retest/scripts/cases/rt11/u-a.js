// Run A (CRM, records / activities / Work Queue / views / blueprint / explain). Run as Mahmoud Mohamed.
const S = v => ({ kind: 'string', value: String(v) }); const recData = o => Object.entries(o).map(([field, v]) => ({ field, value: S(v) }));
const IDF = RUN + '/out/rt11-ids.json'; const I = fs.existsSync(IDF) ? JSON.parse(fs.readFileSync(IDF, 'utf8')) : {}; const save = () => fs.writeFileSync(IDF, JSON.stringify(I, null, 1));
if (!I.leadA) { const r = await api('POST', `/modules/${M.leads}/records`, { data: recData({ name: 'QA RT11 Lead A', first_name: 'QA RT11', last_name: 'Lead A', lead_source: 'Web', single_line_3_9: 'QA' }) }); I.leadA = r.j?.data?.id; save(); ledger('RT11u: lead QA RT11 Lead A ' + I.leadA + ' — delete in cleanup'); log('leadA', r.s); }
if (!I.leadAupd) { const r = await api('PATCH', `/modules/${M.leads}/records/${I.leadA}`, { data: recData({ lead_source: 'Referral' }) }); I.leadAupd = r.s; save(); }
const TASKS = 'a9d87b62-b704-4c2e-b2d5-1b745d7c2065';
// a deal in an active blueprint
const findBpDeal = async () => { const ds = arr((await api('GET', `/modules/${M.deals}/records?limit=40`)).j?.data); for (const d of ds) { const s = await api('GET', `/modules/${M.deals}/records/${d.id}/blueprint-state`); if (s.s === 200 && s.j?.data && JSON.stringify(s.j.data).length > 30) return { id: d.id, name: d.name || val(d, 'deal_name') || val(d, 'name'), state: JSON.stringify(s.j.data).slice(0, 500) }; } return null; };
const bpd = I.bpd || (I.bpd = await findBpDeal()); save();
const asg = I.asgLead || (I.asgLead = await (async () => { const e = arr((await api('GET', '/workflow/executions?take=200&sort_by=evaluated_at&sort_order=desc')).j?.data).find(e => e.moduleId === M.leads && (e.dispatches || []).some(d => d.actionType === 'OwnerAssignment' && d.status === 'Succeeded')); if (!e) return null; const g = await getRec(M.leads, e.recordId); const rule = (await api('GET', `/workflow/rules/${e.ruleId}`)).j?.data; return { name: g.rec?.name || val(g.rec, 'name'), rule: rule?.name, at: e.evaluatedAt, owner: String(JSON.stringify(val(g.rec, 'owner')) || '').slice(0, 120) }; })()); save();
const wq = async () => (await api('GET', '/workqueue/summary')).j?.data?.activities?.map(a => a.module_key + ':' + JSON.stringify(a.counts));
const q1 = (await api('GET', '/workqueue/queues')).j?.data?.queues?.find(q => q.module_key === 'leads'); 
const steps = [
 { t: 'a-note', m: 'Add a note "QA RT11 note: called, waiting for reply" to the lead "QA RT11 Lead A". Prepare it as a card for me to confirm.', act: 'confirm', post: async () => arr((await api('GET', `/modules/${M.leads}/records/${I.leadA}/notes`)).j?.data).map(n => (n.content || n.body || n.text || '').slice(0, 80)) },
 { t: 'a-timeline', m: 'What changed on the lead "QA RT11 Lead A" recently, and who changed it?', pre: async () => arr((await api('GET', `/timeline/records/leads/${I.leadA}/feed`)).j?.data?.data || (await api('GET', `/timeline/records/leads/${I.leadA}/feed`)).j?.data).slice(0, 5).map(x => (x.kind || x.type) + ' ' + JSON.stringify(x.changes || x.summary || x.data || '').slice(0, 120)) },
 { t: 'a-related', m: 'Which contacts and transactions (deals) are linked to the account "QA RT9 Account"?', pre: async () => { const r = await api('GET', `/modules/${M.accounts}/records/04b8e9ec-cec3-4eba-b8fc-d9aa34e52d77/related`); return { s: r.s, d: JSON.stringify(r.j?.data).slice(0, 600) }; } },
 { t: 'a-task', m: 'Create a task "QA RT11 Task" for the lead "QA RT11 Lead A", due tomorrow, priority High. Prepare it as a card for me to confirm.', act: 'confirm', post: async () => { const t = await findRec(TASKS, 'QA RT11 Task'); I.task = t?.id; save(); return t && { id: t.id, due: val(t, 'due_date'), pr: val(t, 'priority'), st: val(t, 'status') }; } },
 { t: 'a-resched', m: 'Reschedule the task "QA RT11 Task" to the day after tomorrow. Prepare it as a card for me to confirm.', act: 'confirm', post: async () => { const g = await getRec(TASKS, I.task); return { due: val(g.rec, 'due_date') }; } },
 { t: 'a-complete', m: 'Mark the task "QA RT11 Task" as completed. Prepare it as a card for me to confirm.', act: 'confirm', post: async () => { const g = await getRec(TASKS, I.task); return { st: val(g.rec, 'status') }; } },
 { t: 'a-wq', m: 'In my Work Queue, how many overdue, today and upcoming activities do I have, by type?', pre: wq },
 { t: 'a-cal', m: 'What is on my calendar this week?', pre: wq },
 { t: 'a-wqitem', m: 'Open my Work Queue and tell me my overdue calls and tasks by name.', pre: wq },
 { t: 'a-view', m: `How many leads are in my view "${q1?.name || 'My Leads'}"?`, pre: async () => { if (!q1) return null; const r = await api('GET', `/modules/${M.leads}/records?view_id=${q1.view_id}&limit=1`); return { view: q1.name, s: r.s, total: r.j?.meta?.total ?? r.j?.data?.total }; } },
 { t: 'a-viewnew', m: 'Create a shared view on Leads named "QA RT11 View" that shows only leads whose Lead Source is Web. Prepare it as a card for me to confirm.', act: 'confirm', post: async () => arr((await api('GET', `/modules/${M.leads}/views`)).j?.data).filter(v => /QA RT11/.test(v.name)).map(v => [v.id, v.name, v.visibility]) },
 { t: 'a-bp', m: bpd ? `Where is the transaction "${bpd.name}" in its blueprint, and which moves can it make now?` : 'Where is my latest transaction in its blueprint, and which moves can it make now?', pre: async () => bpd },
 { t: 'a-stage', m: bpd ? `Move the transaction "${bpd.name}" to its next stage. Prepare it as a card for me to confirm.` : 'Move my latest transaction to its next stage. Prepare it as a card for me to confirm.', act: 'reject' },
 { t: 'a-explain', m: asg ? `Why was the lead "${asg.name}" assigned to its current owner?` : 'Why was my latest lead assigned to its owner?', pre: async () => asg },
 { t: 'a-emails', m: 'Find the emails about "QA" that I can see, and tell me the subject of the latest one.' },
];
return await runSteps(steps);
