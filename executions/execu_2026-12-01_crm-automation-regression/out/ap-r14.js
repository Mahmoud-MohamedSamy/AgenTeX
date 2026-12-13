eval(fs.readFileSync(RUN + '/out/aplib.js', 'utf8')); const o = {};
// AP-26 delete process with a pending record (QA REG AP TASKS)
await putP(SA.TASKS, b => { b.isActive = true; });
const t = await mkRec(U, TASKS, { subject: 'QA REG AP 26 task' }, 'ap26'); const s = await waitInst(TASKS, t, 120); o.ap26_inst = s ? s.instanceId.slice(0, 8) : 'none';
if (s) { const d = await api('DELETE', '/workflow/approval-processes/' + SA.TASKS); o.ap26_delete = E(d) + ' ' + short(d.j?.data || '', 200); await sleep(5000);
  const s2 = await st(TASKS, t); o.ap26_after = { status: (await rec(TASKS, t)).approval_status, state: s2.state, approvers: s2.currentApprovers, canApproveA: (await A('GET', `/workflow/approvals/records/${TASKS}/${t}`)).j?.data?.canApprove };
  o.ap26_editU = E(await U('PATCH', `/modules/${TASKS}/records/${t}`, { data: vals({ description: 'edit after process delete' }) }));
  o.ap26_approve = E(await act(A, s.instanceId, 'approve', { comment: 'after process delete' })); o.ap26_final = (await rec(TASKS, t)).approval_status;
  o.procGone = (await api('GET', '/workflow/approval-processes/' + SA.TASKS)).s; }
// AP-30 import with trigger automation on
const NL = String.fromCharCode(10); const fd = new FormData();
fd.append('file', new Blob([['Full Name', 'Phone'].join(',') + NL + 'QA REG AP 30 imp 1,+201000003001' + NL + 'QA REG AP 30 imp 2,+201000003002' + NL], { type: 'text/csv' }), 'qa-reg-ap-30.csv');
const up = await api('POST', `/modules/${LEADS}/import`, fd); const sid = up.j?.data?.session_id; o.ap30_upload = E(up);
if (sid) { const opts = { skip_empty: true, replace_empty: null, notify_email: false, assign_to_user_id: null, trigger_automation: true, assignment_rule_id: null, manual_approval: false, default_tag_ids: [], duplicate_check_module_ids: [] };
  const mp = await api('PUT', `/modules/${LEADS}/import/${sid}/mapping`, { mode: 'add', match_field_key: null, layout_id: null, mapping: [{ header: 'Full Name', field: 'first_name' }, { header: 'Phone', field: 'phone' }], options: opts }); o.ap30_map = E(mp);
  const v = await api('POST', `/modules/${LEADS}/import/${sid}/validate`); o.ap30_valid = short(v.j?.data?.valid ?? v.j?.data, 120); o.ap30_exec = E(await api('POST', `/modules/${LEADS}/import/${sid}/execute`));
  let ss; for (let i = 0; i < 40; i++) { await sleep(3000); ss = await api('GET', `/modules/${LEADS}/import/${sid}`); if (/complete|fail|error|done|finished/i.test(ss.j?.data?.status || '')) break; } o.ap30_status = ss.j?.data?.status; ledger('AP 2dec import ap30 session ' + sid); }
await sleep(20000);
const recs = arr((await api('GET', `/modules/${LEADS}/records?limit=50&sort_by=created_at&sort_dir=desc`)).j?.data).filter(x => /QA REG AP 30 imp/.test(flat(x.data).first_name || ''));
o.ap30 = []; for (const x of recs) { const id = x.id; SA.records['2dec_ap30_' + id.slice(0, 4)] = id; const ss2 = await waitInst(LEADS, id, 60); o.ap30.push(flat(x.data).first_name + ' ' + (await rec(LEADS, id)).approval_status + ' inst ' + (ss2 ? ss2.instanceId.slice(0, 8) : 'none')); }
saveSA(); return o;
