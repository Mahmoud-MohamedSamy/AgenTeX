eval(fs.readFileSync(RUN + '/out/or-dt-h.js', 'utf8'));
const o = {}; SD.items = SD.items || {};
const keep = (k, id, kind) => { SD.items[k] = { id, kind }; saveSD(); ledger(`${kind} ${k} ${id}`); };
// review process (Deals, OR layout)
if (!SD.items['QA REG OR Deals RP']) { const r = await api('POST', '/workflow/review-processes', { moduleId: DEALS, layoutId: D_LAY, name: 'QA REG OR Deals RP', description: null, criteria: SM('deal_name', 'QA REG OR'), channels: ['manual', 'api'], isActive: false,
  fields: [{ fieldApiName: 'deal_name', datatypeKey: 'single_line', subformFieldPath: null, label: 'deal_name' }],
  rules: [{ name: 'Rule 1', criteria: null, reviewers: [{ kind: 'users', values: [U.A] }], strategy: 'broadcast', isFallback: false }, { name: 'Others', criteria: null, reviewers: [{ kind: 'users', values: [U.O] }], strategy: 'broadcast', isFallback: true }],
  notifications: { onSubmission: false, onReviewCompletion: false, onRejection: false }, sla: null, retentionDays: 90, notifyOnAutoDelete: false, adminUserIds: [], allowAdminEdit: false, webhookUrl: null });
  o.rp = E(r).slice(0, 250); if (r.j?.data?.id) keep('QA REG OR Deals RP', r.j.data.id, 'review'); }
// workflow rules
const wf = async (name, M, p, fu) => { if (SD.items[name]) return 'exists'; const r = await api('POST', '/workflow/rules', { moduleId: M, appKey: 'crm', layoutId: null, departmentIds: [], name, description: 'OR regression 2 Dec', mode: 'Recurring', isActive: false, trigger: T0('RecordCreated'), criteria: SM(M === DEALS ? 'deal_name' : 'subject', p), actions: [{ type: 'FieldUpdate', order: 0, delaySeconds: 0, fieldUpdates: fu }] }); if (r.j?.data?.id) keep(name, r.j.data.id, 'workflow'); return E(r).slice(0, 200); };
o.wfD = await wf('QA REG OR Deals WF marker', DEALS, 'QA REG OR', { description: { kind: 'string', stringValue: 'WF OR qualified' } });
o.wfT12 = await wf('QA REG OR Tasks WF 12', TASKS, 'QA REG OR 12', { description: { kind: 'string', stringValue: 'WF OR12' } });
o.wfT20 = await wf('QA REG OR Tasks WF 20', TASKS, 'QA REG OR 20', { description: { kind: 'string', stringValue: 'WF OR20' } });
// approval processes
const ap = async (name, M, crit) => { if (SD.items[name]) return 'exists'; const r = await api('POST', '/workflow/approval-processes', { moduleId: M, name, description: null, executeOnCreate: true, executeOnEdit: true, isActive: false, priority: 10,
  admins: { adminUserIds: [U.O], adminRoleIds: [], allowEdit: false, editScope: 'all_fields', notifyOriginalApproversEmail: false, notifyOriginalApproversInApp: false },
  rules: [{ criteria: crit, levels: [{ approver: { kind: 'users', values: [U.A] }, waitingFieldAccess: acc('none'), afterStageUpdateFields: null, assignTask: null, assignToSubmitterManager: false }], finalActions: [], rejectionActions: [], rejectedFieldAccess: acc('none'), approvedFieldAccess: acc('none') }] });
  if (r.j?.data?.id) keep(name, r.j.data.id, 'approval'); return E(r).slice(0, 250); };
o.apD = await ap('QA REG OR Deals AP', DEALS, SM('description', 'WF OR qualified'));
o.apT = await ap('QA REG OR Tasks AP', TASKS, SM('description', 'WF OR20'));
// blueprints
const bp = async (M, def) => { if (SD.items[def.name]) return 'exists'; const r = await api('POST', `/modules/${M}/blueprints`, { isActive: false, definition: def }); if (r.j?.data?.id) keep(def.name, r.j.data.id, 'blueprint:' + M); return E(r).slice(0, 250); };
o.bpD = await bp(DEALS, { name: 'QA REG OR Deals BP', description: 'OR regression', moduleKey: 'deals', layoutId: D_LAY, pipelineId: D_PIPE, targetField: 'stage', continuous: false, entryCriteria: { op: 'startsWith', field: 'deal_name', value: 'QA REG OR' }, states: [st('qualification', 0), st('needs_analysis', 1), st('closed_won', 2, true)], transitions: [tr('t0', 'QA REG OR analyse', 'qualification', 'needs_analysis'), tr('t1', 'QA REG OR win', 'needs_analysis', 'closed_won')] });
o.bpT12 = await bp(TASKS, { name: 'QA REG OR Tasks BP 12', description: 'OR regression', moduleKey: 'tasks', layoutId: T_LAY, targetField: 'priority', continuous: false, entryCriteria: { op: 'startsWith', field: 'description', value: 'WF OR12' }, states: [st('low', 0), st('normal', 1), st('high', 2, true)], transitions: [tr('t0', 'QA REG OR12 raise', 'low', 'normal'), tr('t1', 'QA REG OR12 high', 'normal', 'high')] });
o.bpT20 = await bp(TASKS, { name: 'QA REG OR Tasks BP 20', description: 'OR regression', moduleKey: 'tasks', layoutId: T_LAY, targetField: 'priority', continuous: false, entryCriteria: { op: 'startsWith', field: 'subject', value: 'QA REG OR 20' }, states: [st('low', 0), st('normal', 1), st('high', 2, true)], transitions: [tr('t0', 'QA REG OR20 raise', 'low', 'normal'), tr('t1', 'QA REG OR20 high', 'normal', 'high')] });
return o;
