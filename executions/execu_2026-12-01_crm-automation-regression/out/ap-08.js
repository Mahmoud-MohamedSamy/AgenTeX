const LEADS = '841043e1-c078-41f9-8d6e-dfd61bee45c3'; const SA = JSON.parse(fs.readFileSync(RUN + '/out/state-AP.json', 'utf8')); const L1 = SA.L1;
const U = as('Mahmoud Samy'); const o = {};
const mk = async (who, name) => { const r = await who('POST', `/modules/${LEADS}/records`, { data: vals({ first_name: name }) }); const id = r.j?.data?.id; if (id) ledger('AP lane lead ' + name + ' ' + id); return id; };
const ap = async id => flat((await api('GET', `/modules/${LEADS}/records/${id}`)).j?.data?.data).approval_status;
const patch = async fn => { const d = (await api('GET', '/workflow/approval-processes/' + L1)).j.data; const b = { name: d.name, description: d.description, moduleId: d.moduleId, executeOnCreate: d.executeOnCreate, executeOnEdit: d.executeOnEdit, followsPreviousStage: d.followsPreviousStage, isActive: d.isActive, admins: d.admins, rules: d.rules }; fn(b); return E(await api('PATCH', '/workflow/approval-processes/' + L1, b)); };
o.setEdit = await patch(b => { b.executeOnCreate = false; b.executeOnEdit = true; });
const a = await mk(U, 'QA REG AP 13 edit-only b'); await sleep(4000); o.editOnly_create = await ap(a);
await U('PATCH', `/modules/${LEADS}/records/${a}`, { data: vals({ description: 'edit 1' }) }); await sleep(4000); o.editOnly_afterEdit = await ap(a);
o.setCreate = await patch(b => { b.executeOnCreate = true; b.executeOnEdit = false; });
const b2 = await mk(U, 'QA REGX 13 create-only b'); await sleep(3000);
await U('PATCH', `/modules/${LEADS}/records/${b2}`, { data: vals({ first_name: 'QA REG AP 13 create-only b' }) }); await sleep(4000); o.createOnly_afterEdit = await ap(b2);
const c = await mk(U, 'QA REG AP 13 create-only new b'); await sleep(4000); o.createOnly_create = await ap(c);
// AP-10: no field editable while waiting
o.setNone = await patch(b => { b.executeOnCreate = true; b.executeOnEdit = true; b.rules[0].levels[0].waitingFieldAccess = { mode: 'none', fields: [], resetFields: [] }; });
const p10 = await mk(U, 'QA REG AP 10 locked'); await sleep(4000); o.p10_status = await ap(p10);
o.ap10_editU = E(await U('PATCH', `/modules/${LEADS}/records/${p10}`, { data: vals({ description: 'try edit while pending' }) }));
// AP-11: only Description editable
o.setSpecific = await patch(b => { b.rules[0].levels[0].waitingFieldAccess = { mode: 'specific', fields: ['description'], resetFields: [] }; });
const p11 = await mk(U, 'QA REG AP 11 specific'); await sleep(4000); o.p11_status = await ap(p11);
o.ap11_desc = E(await U('PATCH', `/modules/${LEADS}/records/${p11}`, { data: vals({ description: 'allowed field' }) }));
o.ap11_phone = E(await U('PATCH', `/modules/${LEADS}/records/${p11}`, { data: vals({ phone: '+201000000011' }) }));
o.after11 = short((await api('GET', '/workflow/approval-processes/' + L1)).j.data.rules[0].levels[0].waitingFieldAccess, 200);
Object.assign(SA.records, { ap13_editonly_b: a, ap13_createonly_edit_b: b2, ap13_createonly_new_b: c, ap10: p10, ap11: p11 });
fs.writeFileSync(RUN + '/out/state-AP.json', JSON.stringify(SA, null, 1));
return o;
