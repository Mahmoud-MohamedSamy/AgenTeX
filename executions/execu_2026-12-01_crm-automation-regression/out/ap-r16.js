eval(fs.readFileSync(RUN + '/out/aplib.js', 'utf8')); const o = {};
o.on = E(await api('PATCH', `/workflow/approval-processes/${SA.TASKS}/active`, { isActive: true })); o.active = (await getP(SA.TASKS)).isActive;
const t = await mkRec(U, TASKS, { subject: 'QA REG AP 26 task b' }, 'ap26b'); const s = await waitInst(TASKS, t, 150); o.inst = s ? s.instanceId.slice(0, 8) : 'none';
if (s) { const d = await api('DELETE', '/workflow/approval-processes/' + SA.TASKS); o.delete = E(d) + ' ' + short(d.j?.data || d.j?.message || '', 200); await sleep(5000);
  const s2 = await st(TASKS, t); o.after = { status: (await rec(TASKS, t)).approval_status, state: s2.state, approvers: s2.currentApprovers, processName: s2.processName, canApproveA: (await A('GET', `/workflow/approvals/records/${TASKS}/${t}`)).j?.data?.canApprove };
  o.editU = E(await U('PATCH', `/modules/${TASKS}/records/${t}`, { data: vals({ description: 'edit after process delete' }) }));
  o.approve = E(await act(A, s.instanceId, 'approve', { comment: 'after process delete' })); o.final = (await rec(TASKS, t)).approval_status;
  o.procGet = (await api('GET', '/workflow/approval-processes/' + SA.TASKS)).s; if (o.procGet === 404) { ledger('AP 2dec deleted process QA REG AP TASKS ' + SA.TASKS); SA.TASKS_deleted = SA.TASKS; } }
else { o.off = E(await api('PATCH', `/workflow/approval-processes/${SA.TASKS}/active`, { isActive: false })); }
saveSA(); return o;
