eval(fs.readFileSync(RUN + '/out/aplib.js', 'utf8'));
const o = {};
o.cfg = await putP(SA.L1, b => { b.isActive = true; b.executeOnCreate = true; b.executeOnEdit = true; const r = b.rules[0];
  r.levels = [{ ...r.levels[0], approver: { kind: 'users', values: [UID.A], mode: null }, waitingFieldAccess: { mode: 'specific', fields: ['description'], resetFields: [] }, afterStageUpdateFields: null }];
  r.finalActions = [{ type: 'FieldUpdate', order: 0, delaySeconds: 0, fieldUpdates: { description: sv('QA REG AP approved marker') } },
    { type: 'Task', order: 1, delaySeconds: 0, taskTitle: 'QA REG AP 17 final task', taskDescription: '${recordId}', taskAssigneeUserId: UID.U, taskDueOffsetDays: 2, taskStatus: 'Not Started', taskPriority: 'low' }];
  r.rejectionActions = [{ type: 'FieldUpdate', order: 0, delaySeconds: 0, fieldUpdates: { description: sv('QA REG AP rejected marker') } }]; });
const d = await getP(SA.L1); o.saved = { fa: d.rules[0].finalActions.map(x => x.type), ra: d.rules[0].rejectionActions.map(x => x.type) };
// records for AP-05 (screen approve), AP-06 reject, AP-09 self, AP-12
o.r05 = await mkRec(U, LEADS, { first_name: 'QA REG AP 05 approve' }, 'ap05');
o.r06 = await mkRec(U, LEADS, { first_name: 'QA REG AP 06 reject' }, 'ap06');
o.r09 = await mkRec(A, LEADS, { first_name: 'QA REG AP 09 self' }, 'ap09');
for (const k of ['r05', 'r06', 'r09']) { const s = await waitInst(LEADS, o[k]); o[k + 'inst'] = s ? s.instanceId.slice(0, 8) + ' ' + s.state + ' approvers ' + JSON.stringify((s.currentApprovers || []).map(x => x.name || x.displayName || x.userId || x)).slice(0, 80) : 'NO INSTANCE'; }
return o;
