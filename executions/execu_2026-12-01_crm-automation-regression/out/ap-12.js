const LEADS = '841043e1-c078-41f9-8d6e-dfd61bee45c3'; const SA = JSON.parse(fs.readFileSync(RUN + '/out/state-AP.json', 'utf8')); const U = as('Mahmoud Samy');
// final AP-04 recheck
const r = await U('POST', `/modules/${LEADS}/records`, { data: vals({ first_name: 'QA REG AP 04 recheck' }) }); const id = r.j?.data?.id; ledger('AP lane lead QA REG AP 04 recheck ' + id); SA.records.ap04_recheck = id;
await sleep(15000); const f = flat((await api('GET', `/modules/${LEADS}/records/${id}`)).j?.data?.data); const st = (await api('GET', `/workflow/approvals/records/${LEADS}/${id}`)).j?.data?.state;
const q = arr((await api('GET', '/workflow/approvals/queue?limit=3')).j?.data).map(x => x.submittedAt || x.submitted_at || x.createdAt)[0];
const B = 'BLOCKED', N3388 = 'NDC-3388: record goes Pending approval but no approval request exists (state none), so no decision can be made';
const R = (id, v, n, e) => result(id, v, n, e);
R('AP-02', 'PASS', 'Save blocked on screen without approver/admin ("Add at least one process admin…" shown; stays on /new; nothing saved). The missing-approver message is not shown separately because the admin check fires first.', { evidence: 'evidence/ui/AP/ap-02-no-approver.png' });
R('AP-03', 'PASS', 'Screen edit saved; list switch deactivates (new lead not submitted while inactive) and reactivates. No reorder control on the list (only Edit/Delete); priority exists in API only, so reorder is not testable from the screen (gap, not a bug).', { evidence: 'evidence/ui/AP/ap-03-deactivated.png' });
R('AP-04', st === 'none' ? 'FAIL' : 'PASS', `recheck end of run: ${f.approval_status}, state ${st}; newest queue item ${q}. ${N3388}`, { evidence: 'evidence/ui/AP/ap-04-record.png' });
for (const c of ['AP-05', 'AP-06', 'AP-07', 'AP-08', 'AP-09', 'AP-12', 'AP-14', 'AP-15', 'AP-16', 'AP-17', 'AP-18', 'AP-19', 'AP-20', 'AP-21', 'AP-22', 'AP-25', 'AP-26', 'AP-27', 'AP-28', 'AP-29', 'AP-30']) R(c, B, N3388 + ' (also matches the workflow background-processing outage since 28 Nov 19:47 UTC seen by other lanes)');
R('AP-10', 'PASS', 'Record modification = none: 👤U PATCH → 422 APPROVAL_LOCKED; on screen the lead shows "Locked while awaiting approval / Nothing on this record can be edited by you right now", every field locked. One earlier Edit click showed a "Something went wrong." toast while the page was still loading; it did not happen again.', { evidence: 'evidence/ui/AP/ap-10-edit-locked.png' });
R('AP-11', 'PASS', 'Record modification = specific (Description): Description edit 200, Phone edit 422 APPROVAL_LOCKED');
R('AP-13', 'PASS', 'Edit only: create → not_submitted, edit → pending. Create only: edit into criteria → not_submitted, create → pending (approval_status only; the request itself is NDC-3388)');
R('AP-23', 'PASS', 'approval_status is a system read-only field; 👤U PATCH → 422 APPROVAL_STATUS_READ_ONLY. The "editable with permission" half needs a reset action on an approved record → BLOCKED by NDC-3388');
R('AP-24', 'PASS', 'Pending lead: DELETE → 422 APPROVAL_LOCKED, convert → 422 APPROVAL_LOCKED; Convert button disabled on screen (NDC-2296 holds)', { evidence: 'evidence/ui/AP/ap-24-convert-U.png' });
R('AP-31', B, 'Deals process QA REG AP DEALS (QA REG Layout RP): deal goes pending_approval but state none → ' + N3388);
R('AP-32', B, 'Tasks process QA REG AP TASKS: task goes pending_approval but state none → ' + N3388);
R('AP-33', 'PASS', '👤U: settings page says "don\'t have access to approval processes"; API GET 403 workflow:approval:view, POST/PATCH 403 workflow:approval:manage; process unchanged', { evidence: 'evidence/ui/AP/ap-33-settings-U.png' });
R('AP-34', B, 'No request exists to list/approve (NDC-3388). /workflow/approvals/me → 200 empty for 👤A. The /my-approvals screen rendered blank in a headless run (not confirmed as a bug)');
R('AP-01', 'PASS', 'see earlier line');
// deactivate all QA REG AP processes
const o = { ap04: [f.approval_status, st, q] };
for (const k of ['L1', 'DEALS', 'TASKS']) { const d = (await api('GET', '/workflow/approval-processes/' + SA[k])).j.data;
  const b = { name: d.name, description: d.description, moduleId: d.moduleId, executeOnCreate: d.executeOnCreate, executeOnEdit: d.executeOnEdit, followsPreviousStage: d.followsPreviousStage, isActive: false, admins: d.admins, rules: d.rules };
  let rr = await api('PATCH', `/workflow/approval-processes/${SA[k]}/active`, { isActive: false }); if (rr.s >= 300) rr = await api('PATCH', '/workflow/approval-processes/' + SA[k], b);
  o['deact_' + k] = E(rr) + ' now ' + (await api('GET', '/workflow/approval-processes/' + SA[k])).j.data.isActive; }
ledger('AP lane: QA REG AP L1/DEALS/TASKS deactivated');
fs.writeFileSync(RUN + '/out/state-AP.json', JSON.stringify(SA, null, 1));
return o;
