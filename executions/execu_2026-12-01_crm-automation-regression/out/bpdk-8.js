eval(fs.readFileSync(RUN + '/out/bp-h.js', 'utf8'));
const D = { 'x-app-key': 'desk' }; const T = '88e8ea44-1658-4df3-9930-d0902b91073d'; const dept = SB.dk.dept; const o = {}; const tag = '7';
const da = (m, p, b) => api(m, p, b, D);
const STs = () => [{ id: 'Open', name: 'Open', position: { x: 0, y: 0 }, slaClock: 'calendar' }, { id: 'Escalated', name: 'Escalated', position: { x: 260, y: 0 }, slaClock: 'calendar' }, { id: 'Closed', name: 'Closed', position: { x: 520, y: 0 }, slaClock: 'calendar', isTerminal: true }];
const TRs = [{ id: 'go', name: 'QA REG DK7 go', fromStateId: 'Open', toStateId: 'Escalated', before: {}, during: {}, after: { actions: [] } }, { id: 'end', name: 'QA REG DK7 end', fromStateId: 'Escalated', toStateId: 'Closed', before: {}, during: {}, after: { actions: [] } }];
const b = await da('POST', `/modules/${T}/blueprints`, { isActive: true, definition: { name: 'QA REG DK ' + tag, description: 'CRM regression rerun', moduleKey: 'desk_tickets', targetField: 'status', departmentId: dept, entryCriteria: { op: 'contains', field: 'subject', value: 'QA REG DK ' + tag + ' ' }, states: STs(), transitions: TRs } });
const bid = b.j?.data?.id; o.bp = E(b); if (bid) { SB.dk.bps.push(bid); saveSB(); ledger('Desk blueprint QA REG DK 7 ' + bid); }
const w = await da('POST', '/workflow/rules', { moduleId: T, appKey: 'desk', name: 'QA REG DK 7 WF priority', description: 'rerun', isActive: true, mode: 'Recurring', trigger: { kind: 'RecordUpdated' }, criteria: { kind: 'StringMatch', field: 'subject', operator: 'StartsWith', stringValue: 'QA REG DK 7 ', caseInsensitive: false }, actions: [{ order: 0, delaySeconds: 0, type: 'FieldUpdate', fieldUpdates: { priority: { kind: 'string', stringValue: 'urgent' } } }], departmentIds: [dept] });
const wid = w.j?.data?.id; o.wf = E(w); if (wid) { SB.dk.rules.push(wid); saveSB(); ledger('Desk workflow rule QA REG DK 7 WF priority ' + wid); }
const mkT = async s => { const subj = 'QA REG DK 7 ' + s; const r = await da('POST', `/modules/${T}/records`, { data: vals({ subject: subj, name: subj, status: 'Open', department: dept, priority: 'low' }) }); const id = r.j?.data?.id; if (id) { SB.dk.tickets.push(id); saveSB(); ledger('Desk ticket ' + subj + ' ' + id); } return id; };
const bst = async id => arr((await da('GET', `/modules/${T}/records/${id}/blueprint-state`)).j?.data?.states)[0] || null;
const runT = (id, tid, from) => da('POST', `/desk/tickets/${id}/blueprint-transitions/${tid}`, { run_id: crypto.randomUUID(), expected_state_id: from, fields: {} });
const prio = async id => flat((await da('GET', `/modules/${T}/records/${id}`)).j?.data?.data).priority;
const t = await mkT('transition'), c = await mkT('control');
for (let i = 0; i < 10 && !(await bst(t)); i++) await sleep(3000);
o.run = E(await runT(t, 'go', 'Open')); let p; for (let i = 0; i < 8; i++) { await sleep(3000); p = await prio(t); if (p === 'urgent') break; } o.afterTransition = p;
o.ctrl = E(await da('PATCH', `/modules/${T}/records/${c}`, { data: vals({ external_ref: 'QA REG DK7 ctrl' }) })); for (let i = 0; i < 8; i++) { await sleep(3000); p = await prio(c); if (p === 'urgent') break; } o.afterControlEdit = p;
o.wfOff = E(await da('POST', '/workflow/rules/' + wid + '/deactivate')); const g = (await da('GET', `/modules/${T}/blueprints/${bid}`)).j?.data; o.bpOff = E(await da('PUT', `/modules/${T}/blueprints/${bid}`, { isActive: false, definition: g.definition, revision: g.revision }));
SB.dk.t7 = t; SB.dk.t7c = c; saveSB();
return o;
