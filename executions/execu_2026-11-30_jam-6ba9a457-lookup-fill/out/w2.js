const out = {}; const T = ST.TGT; const T0 = kind => ({ kind, fieldName: null, fieldNames: null, fieldMatch: null, dateFieldName: null, offsetSeconds: null, offsetMode: null });
if (!ST.WF) { for (const fu of [{ lk_a: { kind: 'string', stringValue: ST.S1 } }, { lk_a: { kind: 'lookup', stringValue: ST.S1 } }, { lk_a: { kind: 'uuid', stringValue: ST.S1 } }]) {
  const r = await api('POST', '/workflow/rules', { moduleId: T, appKey: 'crm', layoutId: null, departmentIds: [], name: 'QA LF WF set lookup', description: 'lookup fill test 30 Nov', mode: 'Recurring', isActive: true, trigger: T0('RecordCreated'),
    criteria: { kind: 'StringMatch', field: 'name', operator: 'StartsWith', stringValue: 'QA LF WF', caseInsensitive: false }, actions: [{ type: 'FieldUpdate', order: 0, delaySeconds: 0, fieldUpdates: fu }] });
  out['rule ' + Object.values(fu)[0].kind] = E(r).slice(0, 220); if (r.j?.data?.id) { ST.WF = r.j.data.id; saveState(); ledger('CRM workflow rule QA LF WF set lookup ' + ST.WF); break; } } }
if (ST.WF) { const m = await mkRec(T, 'QA LF WF record', { name: 'QA LF WF record' }); let v; for (let i = 0; i < 12; i++) { await sleep(3000); v = await getRec(T, m.id); if (v.lk_a) break; }
  out['W-03 after workflow'] = 'lk_a=' + (v.lk_a === ST.S1 ? 'S1' : v.lk_a || '-') + ' t_name=' + (v.t_name ?? '-') + ' t_city=' + (v.t_city ?? '-') + ' t_code=' + (v.t_code ?? '-');
  const cur = (await api('GET', `/workflow/rules/${ST.WF}`)).j?.data; if (cur?.isActive) out.wfOff = E(await api('PATCH', `/workflow/rules/${ST.WF}`, { ...cur, isActive: false })).slice(0, 120); }
return out;
