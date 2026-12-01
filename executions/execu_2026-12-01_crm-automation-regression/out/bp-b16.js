eval(fs.readFileSync(RUN + '/out/bp-h.js', 'utf8'));
const o = {}; const U_ = 'Mahmoud Samy';
const fl = arr((await api('GET', `/modules/${CUSTOM}/fields?limit=200`)).j?.data);
if (!fl.find(f => f.fieldName === 'reg_fx')) o.fx = E(await api('POST', `/modules/${CUSTOM}/fields`, { fields: [{ fieldName: 'reg_fx', labels: { en: 'Reg FX' }, datatypeKey: 'formula', required: false, unique: false, datatypeOptions: { expression: 'reg_amount * 2', return_kind: 'number' } }] })).slice(0, 200);
if (!SB.vr12) { const v = await api('POST', `/modules/${CUSTOM}/validation-rules`, { name: 'QA REG BP 12 VR amount', condition: { op: 'gt', field: 'reg_amount', value: 1000 }, errorMessage: { en: 'QA REG amount must be 1000 or less' } }); o.vr = E(v).slice(0, 200); if (v.j?.data?.id) { SB.vr12 = v.j.data.id; saveSB(); ledger('validation rule QA REG BP 12 VR amount ' + v.j.data.id + ' (QA REG Custom)'); } }
const own = { allowedUserIds: [], allowOwner: true, allowedRoles: [] };
const def = { name: 'QA REG BP 12 custom validation', description: 'regression 1 Dec', moduleKey: 'qa_reg_custom', layoutId: '76f8e845-1d36-41a2-ae6c-c103c2b75d8b', targetField: 'reg_stage', continuous: false, entryCriteria: { op: 'startsWith', field: 'name', value: 'QA REG BP 12' },
  states: [st('New', 0), st('Working', 1), st('Done', 2, true)], transitions: [tr('t0', 'QA REG 12 work', 'New', 'Working', [], own, { requiredFields: [{ name: 'reg_amount', datatype: { key: 'number' }, required: true }] }), tr('t1', 'QA REG 12 done', 'Working', 'Done', [setF('reg_amount', 50)], own)] };
if (!SB.bps['QA REG BP 12 custom validation']) { const c = await bpCreate(CUSTOM, def, true); o.bp = c.id ? 'ok ' + c.on : c.err; }
const id = (await mk(CUSTOM, 'QA REG BP 12 rec', { name: 'QA REG BP 12 rec', reg_stage: 'New' }, null, U_)).id; SB.c12 = id; saveSB(); await sleep(3000);
o.ctrlEditVR = await upd(CUSTOM, id, { reg_amount: 5000 }, U_);
o.bad = await run(CUSTOM, id, 't0', { reg_amount: 5000 }, U_);
const r1 = await rec(CUSTOM, id); o.afterBad = { stage: r1.reg_stage, amt: r1.reg_amount };
o.good = await run(CUSTOM, id, 't0', { reg_amount: 300 }, U_); await sleep(2000);
const r2 = await rec(CUSTOM, id); o.afterGood = { stage: r2.reg_stage, amt: r2.reg_amount, fx: r2.reg_fx };
o.t1 = await run(CUSTOM, id, 't1', {}, U_); await sleep(3000);
const r3 = await rec(CUSTOM, id); o.afterT1 = { stage: r3.reg_stage, amt: r3.reg_amount, fx: r3.reg_fx };
return o;
