const M = made.mod, LID = made.layout, isDesk = !!process.env.DESK; const res = {};
const fl = async () => L((await api('GET', `/modules/${M}/fields`)).j?.data);
const mk = async (name, v) => { const r = await api('POST', `/modules/${M}/records`, { layout_id: LID, data: data({ name, ...v }) }); if (r.j?.data?.id) { (made.recs ||= []).push(r.j.data.id); keep(); } return { s: r.s, id: r.j?.data?.id, err: r.s >= 300 ? E(r).slice(0, 300) : '' }; };
// 3218 delete a field used by a formula
{ const kf = (await fl()).find(f => f.fieldName === 'qa_k4');
  if (kf) { const usage = await api('GET', `/modules/${M}/fields/${kf.id}/usage`); res.k4_usage = E(usage) + ' ' + JSON.stringify(usage.j?.data).slice(0, 900);
    const del = await api('DELETE', `/modules/${M}/fields/${kf.id}`); res.k4_delete = E(del).slice(0, 600);
    const after = await fl(); res.k4_inputAfter = after.find(f => f.fieldName === 'qa_k4') ? 'still there ' + JSON.stringify(after.find(f => f.fieldName === 'qa_k4').status || '') : 'gone';
    const fk = after.find(f => f.fieldName === 'fx_k4'); res.k4_formulaAfter = fk ? JSON.stringify({ o: fk.datatypeOptions, st: fk.status, broken: fk.broken ?? fk.is_broken ?? fk.invalid }) : 'gone';
    if (del.s < 300) { led('deleted field qa_k4 (test 3218)'); const n = await mk('QA RT28 after k4 delete', { qa_num: 1 }); res.k4_newRec = n.s + ' ' + n.err + ' fx_k4=' + (n.id ? JSON.stringify((await getRec(M, n.id)).fx_k4) : '');
      if (fk) { const p = await api('PUT', `/modules/${M}/fields/${fk.id}`, { ...fk, labels: { en: 'QA RT28 fx_k4 relabel' } }); res.k4_saveFormula = E(p).slice(0, 400); } } } }
// 3219 change expression, add new formula
{ const f = (await fl()).find(x => x.fieldName === 'fx_dbl'); const before = (await getRec(M, made.r.full)).fx_dbl;
  const p = await api('PUT', `/modules/${M}/fields/${f.id}`, { ...f, datatypeOptions: { ...f.datatypeOptions, expression: 'qa_num * 3' } }); res.k1_put = E(p).slice(0, 300); res.k1_before = before; res.k1_t0 = new Date().toISOString();
  const a = await api('POST', `/modules/${M}/fields`, { fields: [fdef('fx_x5', 'QA RT28 fx_x5', 'formula', { expression: 'qa_num * 5', return_kind: 'number' })] }); res.h15_add = E(a).slice(0, 300);
  for (const w of [20, 60]) { await sleep(w === 20 ? 20000 : 40000); const v = await getRec(M, made.r.full); res['k1_after' + w + 's'] = { fx_dbl: v.fx_dbl, fx_x5: v.fx_x5 }; } }
// 3227 rename pick-list option used in a formula
{ const pf = (await fl()).find(x => x.fieldName === 'qa_pick'); res.pick_before = pf.datatypeOptions;
  const p = await api('PUT', `/modules/${M}/fields/${pf.id}`, { ...pf, datatypeOptions: { ...pf.datatypeOptions, allowed_values: ['Red', 'Green', 'Navy'] } }); res.pick_put = E(p).slice(0, 500);
  const fb = (await fl()).find(x => x.fieldName === 'fx_blue'); res.fx_blue_after = fb.datatypeOptions;
  const n = await mk('QA RT28 navy', { qa_pick: 'Navy' }); res.navy_rec = n.s + ' ' + n.err + ' fx_blue=' + (n.id ? JSON.stringify((await getRec(M, n.id)).fx_blue) : ''); }
fs.writeFileSync(RUN + '/out/b2-' + (isDesk ? 'desk' : 'crm') + '.json', JSON.stringify(res, null, 1)); log(JSON.stringify(res, null, 1));
