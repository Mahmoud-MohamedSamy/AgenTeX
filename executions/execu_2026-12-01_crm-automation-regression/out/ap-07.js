const LEADS = '841043e1-c078-41f9-8d6e-dfd61bee45c3'; const SA = JSON.parse(fs.readFileSync(RUN + '/out/state-AP.json', 'utf8')); const L1 = SA.L1;
const U = as('Mahmoud Samy'); const o = {};
o.reqSaved = arr((await api('GET', '/workflow/approval-processes?limit=200')).j?.data).filter(x => /QA REG AP REQ/.test(x.name)).length;
const mk = async (who, name) => { const r = await who('POST', `/modules/${LEADS}/records`, { data: vals({ first_name: name }) }); const id = r.j?.data?.id; if (id) ledger('AP lane lead ' + name + ' ' + id); return id; };
const ap = async id => flat((await api('GET', `/modules/${LEADS}/records/${id}`)).j?.data?.data).approval_status;
const setOn = async (c, e) => E(await api('PATCH', '/workflow/approval-processes/' + L1, { executeOnCreate: c, executeOnEdit: e }));
// AP-13a Edit only: create → not submitted; edit → submitted
o.setEdit = await setOn(false, true);
const a = await mk(U, 'QA REG AP 13 edit-only'); await sleep(4000); o.editOnly_create = await ap(a);
o.editOnly_editRes = E(await U('PATCH', `/modules/${LEADS}/records/${a}`, { data: vals({ description: 'edit 1' }) })); await sleep(4000); o.editOnly_afterEdit = await ap(a);
// AP-13b Create only: create a non-matching lead, then edit into criteria → not submitted
o.setCreate = await setOn(true, false);
const b = await mk(U, 'QA REGX 13 create-only'); await sleep(3000);
o.createOnly_editRes = E(await U('PATCH', `/modules/${LEADS}/records/${b}`, { data: vals({ first_name: 'QA REG AP 13 create-only' }) })); await sleep(4000); o.createOnly_afterEdit = await ap(b);
const c = await mk(U, 'QA REG AP 13 create-only new'); await sleep(4000); o.createOnly_create = await ap(c);
o.restore = await setOn(true, true);
SA.records.ap13_editonly = a; SA.records.ap13_createonly_edit = b; SA.records.ap13_createonly_new = c;
// AP-10 edit a pending lead as U, AP-24 delete/convert pending lead
const P = SA.records.ap04_screen_b;
const e10 = await U('PATCH', `/modules/${LEADS}/records/${P}`, { data: vals({ description: 'try edit while pending' }) }); o.ap10_edit = E(e10);
const d24 = await U('DELETE', `/modules/${LEADS}/records/${P}`); o.ap24_delete = E(d24);
const cv = await U('POST', `/modules/${LEADS}/records/${P}/convert`, {}); o.ap24_convert = E(cv);
o.ap24_still = await ap(P);
// AP-23 approval_status edit by U on a not-submitted lead, and by owner
const n = SA.records.ap04_notsubmitted_lastname;
o.ap23_U = E(await U('PATCH', `/modules/${LEADS}/records/${n}`, { data: vals({ approval_status: 'approved' }) })); o.ap23_U_after = await ap(n);
const fdefs = arr((await api('GET', `/modules/${LEADS}/fields`)).j?.data); const asf = fdefs.find(f => f.fieldName === 'approval_status');
o.ap23_field = short({ sys: asf?.isSystemField, ro: asf?.readOnly ?? asf?.isReadOnly, opts: asf?.datatypeOptions }, 300);
// AP-33 U setup access
o.ap33_get = E(await U('GET', '/workflow/approval-processes?limit=1'));
o.ap33_post = E(await U('POST', '/workflow/approval-processes', { name: 'QA REG AP U attempt', moduleId: LEADS, executeOnCreate: true, executeOnEdit: false, rules: [] }));
o.ap33_patch = E(await U('PATCH', '/workflow/approval-processes/' + L1, { name: 'QA REG AP L1 hacked' }));
const chk = (await api('GET', '/workflow/approval-processes/' + L1)).j?.data; o.ap33_nameNow = chk.name;
fs.writeFileSync(RUN + '/out/state-AP.json', JSON.stringify(SA, null, 1));
return o;
