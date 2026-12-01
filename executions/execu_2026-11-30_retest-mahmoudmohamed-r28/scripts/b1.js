const M = made.mod, LID = made.layout, isDesk = !!process.env.DESK;
const me = (await api('GET', '/iam/me')).j?.data || (await api('GET', '/users/me')).j?.data; const OWNER = process.env.OWNER_ID || me?.id || me?.user?.id; log('me', OWNER, me?.name || me?.display_name);
if (!made.acc) { const r = await api('POST', `/modules/${made.acc_mod}/records`, { data: data(isDesk ? { account_name: 'QA RT28 Acc' } : { account_name: 'QA RT28 Acc' }) }); log('acc', E(r)); if (r.j?.data?.id) { made.acc = r.j.data.id; keep(); led('account QA RT28 Acc ' + made.acc); } }
const FX = {
 '3220': [['fx_lookup', 'concat(qa_account)', 'string'], ['fx_user', 'concat(qa_user)', 'string']],
 '3221': [['fx_msel', 'concat(qa_msel)', 'string'], ['fx_msel_len', 'len(qa_msel)', 'number'], ['fx_accs', 'concat(qa_accs)', 'string'], ['fx_addr', 'concat(qa_address)', 'string'], ['fx_loc', 'concat(qa_loc)', 'string']],
 '3222': [['fx_num_text', 'upper(qa_text)', 'number'], ['fx_date_num', 'qa_num + 1', 'date']],
 '3223': [['fx_cat', 'text(created_at)', 'string'], ['fx_cby', 'concat(created_by)', 'string'], ['fx_name', 'concat(name)', 'string']],
 '3224': [['fx_dt_text', 'text(qa_dt)', 'string'], ['fx_d_text', 'text(qa_date)', 'string']],
 '3225': [['fx_min', 'min(qa_num, qa_num2)', 'number'], ['fx_avg', 'avg(qa_num, qa_dec, qa_num2)', 'number'], ['fx_max', 'max(qa_num, qa_num2)', 'number']],
 '3273': [['fx_add_pick', 'qa_pick + 1', 'number'], ['fx_add_date', 'qa_date + 1', 'number'], ['fx_add_dt', 'qa_dt + 1', 'number'], ['fx_add_auto', 'qa_auto + 1', 'number'], ['fx_add_email', 'qa_email + 1', 'number'], ['fx_add_text', 'qa_text + 1', 'number'], ['fx_add_num', 'qa_num + 1', 'number']],
 '3274': [['fx_u_if', 'if(isblank(qa_user), "empty", "set")', 'string'], ['fx_u_blank', 'isblank(qa_user)', 'boolean'], ['fx_u_len', 'len(qa_user)', 'number']],
 '3218': [['fx_k4', 'qa_k4 + 1', 'number']],
 '3219': [['fx_dbl', 'qa_num * 2', 'number']],
 '3227': [['fx_blue', 'qa_pick = "Blue"', 'boolean']],
 '3217': [['fx_wf', 'qa_num * 2', 'number']],
};
const have = new Set(L((await api('GET', `/modules/${M}/fields`)).j?.data).map(f => f.fieldName)); const res = { fields: {} };
for (const [t, list] of Object.entries(FX)) for (const [n, e, k] of list) {
  if (have.has(n)) { res.fields[n] = { t, e, k, s: 'exists' }; continue; }
  const r = await api('POST', `/modules/${M}/fields`, { fields: [fdef(n, 'QA RT28 ' + n, 'formula', { expression: e, return_kind: k })] });
  res.fields[n] = { t, e, k, s: r.s, err: r.s >= 300 ? E(r).slice(0, 400) : '' };
}
const mk = async (name, v) => { const r = await api('POST', `/modules/${M}/records`, { layout_id: LID, data: data({ name, ...v }) }); if (r.j?.data?.id) { (made.recs ||= []).push(r.j.data.id); keep(); } return { s: r.s, id: r.j?.data?.id, err: r.s >= 300 ? E(r).slice(0, 300) : '' }; };
const full = { qa_text: 'ab', qa_email: 'qa.rt28@example.com', qa_num: 4, qa_dec: 2, qa_pick: 'Green', qa_msel: ['A', 'C'], qa_date: '2026-11-30', qa_dt: '2026-11-30T21:30:00Z', qa_account: made.acc, qa_user: OWNER, qa_accs: [made.acc], qa_address: { street: '1 Nile St', city: 'Cairo', country: 'Egypt' }, qa_loc: { lat: 30.04, lng: 31.23 }, qa_k4: 5 };
const r1 = await mk('QA RT28 full2', full); res.full = r1;
const r2 = made.r?.defuser ? { id: made.r.defuser } : await mk('QA RT28 default user', { qa_num: 1 }); res.defuser = r2;   // qa_user not sent -> default
const r3 = await mk('QA RT28 picked user2', { qa_num: 1, qa_user: OWNER }); res.picked = r3;
made.r = { full: r1.id, defuser: r2.id, picked: r3.id }; keep();
await sleep(4000);
for (const k of ['full', 'defuser', 'picked']) if (made.r[k]) res[k].v = Object.fromEntries(Object.entries(await getRec(M, made.r[k])).filter(([n]) => /^(fx_|qa_user|created_)/.test(n)));
fs.writeFileSync(RUN + '/out/b1-' + (isDesk ? 'desk' : 'crm') + '.json', JSON.stringify(res, null, 1));
log(Object.entries(res.fields).map(([n, f]) => n + ' ' + f.s + (f.err ? ' ' + f.err : '')).join('\n'));
log('full', res.full.s, res.full.err, res.full.v); log('defuser', res.defuser.s, res.defuser.v); log('picked', res.picked.s, res.picked.v);
