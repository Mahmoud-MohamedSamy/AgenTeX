const T = ST.TGT, id = 'd86c1d2f-93bb-44f1-ad1a-254d94798255'; ledger('record QA LF AP2 screen ' + id);
const s = (await api('GET', `/workflow/approvals/records/${T}/${id}`)).j?.data; const v = await getRec(T, id);
const me = arr((await api('GET', '/workflow/approvals/me')).j?.data); const q = arr((await api('GET', '/workflow/approvals/queue')).j?.data);
return { approval: v.approval_status, state: s?.state, instance: !!s?.instanceId, canApprove: s?.canApprove, inMine: me.some(x => x.recordId === id), inQueue: q.some(x => x.recordId === id), newestQueue: q.map(x => x.submittedAt).sort().slice(-1)[0] };
