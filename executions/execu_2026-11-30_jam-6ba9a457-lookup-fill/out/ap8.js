const out = {}; const list = arr((await api('GET', '/workflow/approval-processes?app_key=crm')).j?.data); const p = list.find(x => x.name === 'QA LF AP screen-built');
if (!p) return 'not found'; ST.AP2 = p.id; saveState(); ledger('CRM approval process QA LF AP screen-built ' + p.id);
const d = (await api('GET', `/workflow/approval-processes/${p.id}`)).j?.data; out.active = d.isActive; out.criteria = JSON.stringify(d.rules[0].criteria).slice(0, 300); out.level = JSON.stringify(d.rules[0].levels[0].approver) + ' stageFU=' + JSON.stringify(d.rules[0].levels[0].afterStageUpdateFields).slice(0, 250); out.admins = JSON.stringify(d.admins).slice(0, 200);
const old = (await api('GET', `/workflow/approval-processes/${ST.AP}`)).j?.data; out.oldCriteria = JSON.stringify(old.rules[0].criteria).slice(0, 300);
return out;
