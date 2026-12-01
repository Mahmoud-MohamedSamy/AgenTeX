const out = {}; const T = ST.TGT; const nm = { [ST.S1]: 'S1', [ST.S2]: 'S2', [ST.S3]: 'S3' };
const pick = o => 'approval=' + o.approval_status + ' lk_a=' + (nm[o.lk_a] || o.lk_a || '-') + ' t_name=' + (o.t_name ?? '-') + ' t_city=' + (o.t_city ?? '-') + ' t_code=' + (o.t_code ?? '-');
const rr = (await api('GET', `/modules/${T}/records/${ST.BPREC}`)).j?.data; const me0 = await api('GET', '/iam/users/me'); const me = me0.j?.data?.id || me0.j?.data?.user_id || me0.j?.data?.userId || rr?.created_by || rr?.createdBy || rr?.owner_id; out.ownerId = me ? 'found' : 'missing ' + me0.s + ' ' + Object.keys(rr || {}).join(',');
const ex = (await api('GET', `/workflow/approval-processes/${(arr((await api('GET', '/workflow/approval-processes?app_key=crm')).j?.data)[0] || {}).id}`)).j?.data;
const level = { ...ex.rules[0].levels[0], approver: { kind: 'users', values: [me], mode: null } };
const crit = { kind: 'StringMatch', field: 'name', operator: 'StartsWith', negate: null, caseInsensitive: null, stringValue: 'QA LF AP', value: null, values: null, operands: null };
const shapes = [[{ type: 'FieldUpdate', order: 0, delaySeconds: 0, fieldUpdates: { lk_a: { kind: 'string', stringValue: ST.S1 } } }], [{ kind: 'setField', field: 'lk_a', value: ST.S1 }]];
if (!ST.AP) for (const fa of shapes) { const body = { moduleId: T, name: 'QA LF AP set lookup', description: 'lookup fill test 30 Nov', executeOnCreate: true, executeOnEdit: false, followsPreviousStage: false, isActive: true, priority: 1, admins: { ...ex.admins, adminUserIds: [me], adminRoleIds: [] },
    rules: [{ ...ex.rules[0], criteria: crit, levels: [level], finalActions: fa, rejectionActions: [] }], entryGuard: ex.entryGuard };
  const r = await api('POST', '/workflow/approval-processes', body); out['create ' + (fa[0].type || fa[0].kind)] = E(r).slice(0, 350); if (r.j?.data?.id) { ST.AP = r.j.data.id; saveState(); ledger('CRM approval process QA LF AP set lookup ' + ST.AP); break; } }
if (ST.AP) { const rec = await mkRec(T, 'QA LF AP record', { name: 'QA LF AP record' }); ST.APREC = rec.id; saveState(); await sleep(5000);
  out.afterCreate = pick(await getRec(T, rec.id));
  const pa = await api('GET', `/workflow/approvals?record_id=${rec.id}`); const items = arr(pa.j?.data); out.approvals = E(pa) + ' n=' + items.length;
  const a = items.find(x => JSON.stringify(x).includes(rec.id)) || items[0];
  if (a) { const r = await api('POST', `/workflow/approvals/${a.id}/approve`, { comment: 'QA LF approve' }); out.approve = E(r).slice(0, 250); }
  let v; for (let i = 0; i < 8; i++) { await sleep(3000); v = await getRec(T, rec.id); if (v.lk_a) break; } out['AP-01 after approval'] = pick(v); }
return out;
