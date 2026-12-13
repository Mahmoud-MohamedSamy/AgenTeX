eval(fs.readFileSync(RUN + '/out/or-h.js', 'utf8'));
const o = {}; const G = sm('first_name', 'QA REG OR');
if (!OS.ar) { const t = JSON.parse(fs.readFileSync(RUN + '/out/or-tpl-ar.json', 'utf8'));
  const b = { moduleId: LEADS, layoutId: LOR, name: 'QA REG OR AR', description: 'regression 2 Dec', priority: t.priority, allowedChannels: ['Api', 'Import', 'WebForm'], fallback: { kind: 'LeaveUnassigned', userId: null, poolCriteria: null },
    entries: [{ condition: G, target: { kind: 'Category', members: [{ userId: U.U, order: 0, kind: 'User' }], poolCriteria: null, fieldApiName: null }, availability: { requireOnline: false, requireOnShift: false }, followUpTask: null }], isActive: false };
  const r = await api('POST', '/workflow/assignment-rules', b); o.ar = E(r).slice(0, 250); OS.ar = r.j?.data?.id; }
if (!OS.rp) { const b = { moduleId: LEADS, layoutId: LOR, name: 'QA REG OR RP', description: 'regression 2 Dec', criteria: G, channels: ['web_form', 'api', 'manual', 'excel_import', 'workflow'], isActive: false,
    fields: [{ fieldApiName: 'email', datatypeKey: 'email', subformFieldPath: null, label: 'Email' }],
    rules: [{ name: 'Rule 1', criteria: null, reviewers: [{ kind: 'users', values: [U.A] }], strategy: 'broadcast', isFallback: true }],
    notifications: { onSubmission: false, onReviewCompletion: false, onRejection: false }, sla: null, retentionDays: 90, notifyOnAutoDelete: false, adminUserIds: [], allowAdminEdit: false, webhookUrl: null };
  const r = await api('POST', '/workflow/review-processes', b); o.rp = E(r).slice(0, 250); OS.rp = r.j?.data?.id; }
if (!OS.wf) { const b = { moduleId: LEADS, appKey: 'crm', layoutId: null, departmentIds: [], name: 'QA REG OR WF marker', description: 'regression 2 Dec', mode: 'Recurring', isActive: false,
    trigger: { kind: 'RecordCreated', fieldName: null, fieldNames: null, fieldMatch: null, dateFieldName: null, offsetSeconds: null, offsetMode: null }, criteria: G,
    actions: [{ type: 'FieldUpdate', order: 0, delaySeconds: 0, fieldUpdates: { description: { kind: 'string', stringValue: 'WF marker' } } }] };
  const r = await api('POST', '/workflow/rules', b); o.wf = E(r).slice(0, 250); OS.wf = r.j?.data?.id; }
if (!OS.ap) { const t = JSON.parse(fs.readFileSync(RUN + '/out/or-tpl-ap.json', 'utf8')); const r0 = t.rules[0];
  const b = { moduleId: LEADS, name: 'QA REG OR AP', description: 'regression 2 Dec', executeOnCreate: true, executeOnEdit: false, followsPreviousStage: false, isActive: false, admins: t.admins,
    rules: [{ criteria: G, levels: [{ approver: { kind: 'users', values: [U.A], mode: null }, waitingFieldAccess: { mode: 'all', fields: [], resetFields: [] }, afterStageUpdateFields: null, assignTask: null, assignToSubmitterManager: false, distribution: 'broadcast', assigneeField: null, decisionFields: [] }], finalActions: [], rejectionActions: [], rejectedFieldAccess: r0.rejectedFieldAccess, approvedFieldAccess: r0.approvedFieldAccess }] };
  const r = await api('POST', '/workflow/approval-processes', b); o.ap = E(r).slice(0, 300); OS.ap = r.j?.data?.id; }
if (!OS.bp) { const def = { name: 'QA REG OR BP', layoutId: LOR, moduleKey: 'leads', continuous: false, description: 'regression 2 Dec', targetField: 'lead_source',
    states: [{ id: 'chat', name: 'chat', position: { x: 80, y: 80 }, isTerminal: false }, { id: 'web', name: 'web', position: { x: 340, y: 80 }, isTerminal: true }],
    transitions: [{ id: 't_or_go', name: 'QA REG OR go', color: '#2563eb', fromStateId: 'chat', toStateId: 'web', before: { visibilityCriteria: null }, during: { tags: [], checklist: [], requireNote: false, requiredFields: [], fieldValidations: [], requireAttachment: false, instructionalMessage: '' }, after: { actions: [] } }],
    entryCriteria: { op: 'startsWith', field: 'first_name', value: 'QA REG OR' } };
  const r = await api('POST', `/modules/${LEADS}/blueprints`, { definition: def, isActive: false }); o.bp = E(r).slice(0, 300); OS.bp = r.j?.data?.id; }
saveOS(); for (const k of ['ar', 'rp', 'wf', 'ap', 'bp']) if (OS[k]) ledger(`OR item ${k} ${OS[k]}`);
o.ids = OS; return o;
