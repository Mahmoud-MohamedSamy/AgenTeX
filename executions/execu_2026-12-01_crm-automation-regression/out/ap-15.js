const LEADS = '841043e1-c078-41f9-8d6e-dfd61bee45c3'; const SA = JSON.parse(fs.readFileSync(RUN + '/out/state-AP.json', 'utf8'));
const id = 'c13b57af-56b5-4e8a-987a-6fe43a794300'; SA.records.ap04_screen_10pm = id; ledger('AP lane 10PM lead QA REG AP 04 screen 10pm ' + id);
const f = flat((await api('GET', `/modules/${LEADS}/records/${id}`)).j?.data?.data); const st = (await api('GET', `/workflow/approvals/records/${LEADS}/${id}`)).j?.data?.state;
const ig = f.__approval_instance_id__ ? E(await api('GET', '/workflow/approvals/' + f.__approval_instance_id__)) : 'no id';
const me = arr((await as('Mahmoud Mohamed')('GET', '/workflow/approvals/me?limit=50')).j?.data).some(x => JSON.stringify(x).includes(id));
const q = arr((await api('GET', '/workflow/approvals/queue?limit=3')).j?.data).map(x => x.submittedAt || x.submitted_at || x.createdAt)[0];
result('AP-04', 'FAIL', `10 PM retest: NDC-3388 still. Screen lead (${id.slice(0, 8)}) and API lead (${SA.records.ap04_10pm.slice(0, 8)}) both show Pending approval; instance ${String(f.__approval_instance_id__).slice(0, 8)} → ${ig}; state ${st}; not in approver My Approvals (${me}); newest queue item ${q}`, { evidence: 'evidence/ui/AP/ap-04-record-10pm.png' });
for (const c of ['AP-05', 'AP-06', 'AP-07', 'AP-08', 'AP-09', 'AP-12', 'AP-14', 'AP-15', 'AP-16', 'AP-17', 'AP-18', 'AP-19', 'AP-20', 'AP-21', 'AP-22', 'AP-25', 'AP-26', 'AP-27', 'AP-28', 'AP-29', 'AP-30', 'AP-31', 'AP-32', 'AP-34'])
  result(c, 'BLOCKED', '10 PM retest: NDC-3388 still, no approval request');
const act = {}; for (const k of ['L1', 'DEALS', 'TASKS']) act[k] = (await api('GET', '/workflow/approval-processes/' + SA[k])).j.data.isActive;
const all = arr((await api('GET', '/workflow/approval-processes?limit=200')).j?.data).filter(x => /^QA REG AP/.test(x.name)).map(x => x.name + ':' + x.isActive);
fs.writeFileSync(RUN + '/out/state-AP.json', JSON.stringify(SA, null, 1));
return { status: f.approval_status, ig, st, me, q, act, all };
