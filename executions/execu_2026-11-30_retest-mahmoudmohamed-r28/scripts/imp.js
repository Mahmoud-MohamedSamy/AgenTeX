// 3276: import with Lookup column matched by account name (Anyware Software + QA RT28 Acc)
const M = made.mod, LID = made.layout; const res = {};
const accR = L((await api('GET', `/modules/${made.acc_mod}/records?limit=50&search=Anyware`)).j?.data).map(x => ({ id: x.id, n: flat(x.data).account_name })); res.anyware = accR.filter(a => a.n === 'Anyware Software');
const NL = String.fromCharCode(10); const fd = new FormData();
fd.append('file', new Blob(['Name,QA Account' + NL + 'QA RT28 imp anyware,Anyware Software' + NL + 'QA RT28 imp qa acc,QA RT28 Acc' + NL + 'QA RT28 imp nomatch,QA RT28 No Such Acc' + NL], { type: 'text/csv' }), 'qa-rt28-imp.csv');
const up = await api('POST', `/modules/${M}/import`, fd, { form: true }); const sid = up.j?.data?.session_id; res.upload = E(up).slice(0, 200); led('CRM QA RT28 FX import session ' + sid);
const opts = { skip_empty: true, replace_empty: null, notify_email: false, assign_to_user_id: null, trigger_automation: false, assignment_rule_id: null, manual_approval: false, default_tag_ids: [], duplicate_check_module_ids: [] };
res.map = E(await api('PUT', `/modules/${M}/import/${sid}/mapping`, { mode: 'add', match_field_key: null, layout_id: LID, mapping: [{ header: 'Name', field: 'name' }, { header: 'QA Account', field: 'qa_account' }], options: opts })).slice(0, 300);
const v = await api('POST', `/modules/${M}/import/${sid}/validate`); res.validate = E(v).slice(0, 200) + ' ' + JSON.stringify(v.j?.data).slice(0, 600);
res.exec = E(await api('POST', `/modules/${M}/import/${sid}/execute`)).slice(0, 200);
let s; for (let i = 0; i < 30; i++) { await sleep(3000); s = await api('GET', `/modules/${M}/import/${sid}`); if (/completed|failed/.test(s.j?.data?.status || '')) break; }
res.status = s.j?.data?.status; res.created = s.j?.data?.created_count; res.errors = s.j?.data?.errors;
const recs = L((await api('GET', `/modules/${M}/records?limit=100`)).j?.data).map(x => ({ id: x.id, ...flat(x.data) })).filter(r => /QA RT28 imp/.test(r.name || ''));
res.records = recs.map(r => ({ name: r.name, qa_account: r.qa_account, fx_lookup: r.fx_lookup })); for (const r of recs) if (!(made.recs || []).includes(r.id)) { made.recs.push(r.id); keep(); }
fs.writeFileSync(RUN + '/out/imp.json', JSON.stringify(res, null, 1)); log(JSON.stringify(res, null, 1));
