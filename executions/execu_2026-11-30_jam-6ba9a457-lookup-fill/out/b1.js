const out = {}; const T = ST.TGT; const nm = { [ST.S1]: 'S1', [ST.S2]: 'S2', [ST.S3]: 'S3' };
const pick = o => 'lk_a=' + (nm[o.lk_a] || o.lk_a || '-') + ' t_name=' + (o.t_name ?? '-') + ' t_city=' + (o.t_city ?? '-') + ' t_code=' + (o.t_code ?? '-');
const FU = { kind: 'setField', field: 'lk_a', value: ST.S1 };
// ---------- Blueprint
const have = new Set(arr((await api('GET', `/modules/${T}/fields`)).j?.data).map(f => f.fieldName));
if (!have.has('t_stage')) out.stageField = E(await api('POST', `/modules/${T}/fields`, { fields: [fdef('t_stage', 'T Stage', 'pick_list', { allowed_values: ['New', 'Done'] })] }));
const st = id => ({ id, name: id, position: { x: 0, y: 0 }, slaClock: 'calendar' });
const def = { name: 'QA LF BP set lookup', description: 'lookup fill test 30 Nov', moduleKey: 'qa_lf_tgt', targetField: 't_stage', entryCriteria: { op: 'contains', field: 'name', value: 'QA LF BP' },
  states: [st('New'), { ...st('Done'), isTerminal: true }], transitions: [{ id: 'go', name: 'QA LF go', fromStateId: 'New', toStateId: 'Done', before: {}, during: {}, after: { actions: [FU] } }] };
if (!ST.BP) { const r = await api('POST', `/modules/${T}/blueprints`, { definition: def, isActive: true }); out.bpCreate = E(r).slice(0, 400); if (r.j?.data?.id) { ST.BP = r.j.data.id; saveState(); ledger('CRM blueprint QA LF BP set lookup ' + ST.BP); } }
if (ST.BP) { const rec = await mkRec(T, 'QA LF BP record', { name: 'QA LF BP record', t_stage: 'New' }); ST.BPREC = rec.id; saveState(); await sleep(4000);
  const bs = await api('GET', `/modules/${T}/records/${rec.id}/blueprint-state`); out.bpState = E(bs) + ' ' + short(bs.j?.data, 500);
  const trs = arr(bs.j?.data?.transitions || bs.j?.data?.availableTransitions || bs.j?.data); const tr = trs[0]; const trId = tr?.id || tr?.transitionId || 'go';
  const go = await api('POST', `/modules/${T}/records/${rec.id}/blueprint-transitions/${trId}`, {}); out.bpGo = E(go).slice(0, 300);
  let v; for (let i = 0; i < 8; i++) { await sleep(3000); v = await getRec(T, rec.id); if (v.lk_a) break; } out['BP-01 after transition'] = 't_stage=' + v.t_stage + ' ' + pick(v); }
return out;
