eval(fs.readFileSync(RUN + '/out/bp-h.js', 'utf8'));
const P = 'QA REG BP 05';
const task = { kind: 'createTask', targetModuleKey: 'tasks', fields: { name: 'QA REG BP 05 after task', subject: 'QA REG BP 05 after task', status: 'Not Started', priority: 'normal' }, assigneeMode: 'owner', assigneeUserId: null };
const mail = { kind: 'sendEmail', to: [], userIds: [U.A], subject: 'QA REG BP 05 after email', bodyHtml: '<p>QA REG BP 05 blueprint after email</p>' };
const hook = { kind: 'webhook', url: 'https://example.com/qa-reg-bp05', verb: 'POST' };
const notif = { kind: 'sendNotification', title: 'QA REG BP 05 after notification', body: 'QA REG BP 05', notifyOwner: true, recipientMode: 'owner' };
const def = { name: 'QA REG BP 05 Leads runtime', description: 'regression 1 Dec', moduleKey: 'leads', layoutId: L_STD, targetField: 'lead_source', continuous: false,
  entryCriteria: { op: 'startsWith', field: 'first_name', value: P },
  states: [st('chat', 0), st('web', 1), st('referral', 2, true), st('other', 3)],
  transitions: [
    tr('t0', 'QA REG 05 go web', 'chat', 'web', [setF('description', 'QA REG BP05 after'), task, mail, hook, notif], { allowedUserIds: [U.A], allowOwner: false, allowedRoles: [] }, { requiredFields: [{ name: 'email', datatype: { key: 'email' }, required: true }] }),
    tr('t1', 'QA REG 05 go referral', 'web', 'referral', [setF('title', 'QA REG BP05 referral')], { allowedUserIds: [], allowOwner: true, allowedRoles: [] }),
    tr('t2', 'QA REG 05 hidden', 'web', 'other', [], { allowedUserIds: [], allowOwner: true, allowedRoles: [], visibilityCriteria: { op: 'eq', field: 'company', value: 'ZZZ-never' } }),
    tr('tc', 'QA REG 05 common', null, 'other', [setF('description', 'QA REG BP05 common')], { allowedUserIds: [U.A], allowOwner: true, allowedRoles: [] }, {}, { isCommon: true })
  ] };
const c = await bpCreate(LEADS, def, true);
return c;
