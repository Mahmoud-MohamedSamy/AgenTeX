const o = {}; const del = async (mod, id) => (await api('DELETE', `/modules/${mod}/records/${id}`)).s;
const find = async (mod, fld) => arr((await api('GET', `/modules/${mod}/records?page=1&per_page=50&filters=${encodeURIComponent(JSON.stringify([{ field: fld, operator: 'contains', value: 'QA RT9' }]))}`)).j?.data).map(x => x.id);
const crm = arr((await api('GET', '/modules?app_key=crm&limit=200')).j?.data); const cc = (crm.find(m => /^contacts$/i.test(m.apiName) && (m.appKey || 'crm') === 'crm') || {}).id;
const lids = [...new Set([...(await find(M.leads, 'first_name')), ...(await find(M.leads, 'name'))])]; o.leads = []; for (const id of lids) o.leads.push(await del(M.leads, id));
o.crmContacts = []; for (const id of await find(cc, 'last_name')) o.crmContacts.push(await del(cc, id));
for (const [k, mod, fld] of [['tickets', '88e8ea44-1658-4df3-9930-d0902b91073d', 'subject'], ['deskContacts', '43004ce2-577f-4eda-b00a-0750fe40c3d4', 'last_name'], ['deskAccounts', '784400e1-4a2a-42c2-b4f3-7ca56e79828a', 'account_name']]) { o[k] = []; for (const id of await find(mod, fld)) o[k].push(await del(mod, id)); }
const F = arr((await api('GET', `/modules/${M.leads}/fields`)).j?.data); const qf = F.filter(f => /qa.?rt9/i.test(JSON.stringify([f.label, f.name, f.apiName, f.displayName, f.fieldLabel]))); o.fields = qf.map(f => f.apiName); o.fieldKeys = Object.keys(F[0] || {}).slice(0, 12).join(',');
for (const f of qf) o['fdel_' + f.apiName] = (await api('DELETE', `/modules/${M.leads}/fields/${f.id}`)).s;
// verify
o.left = { leads: (await find(M.leads, 'first_name')).length, crmContacts: (await find(cc, 'last_name')).length, tickets: (await find('88e8ea44-1658-4df3-9930-d0902b91073d', 'subject')).length, deskContacts: (await find('43004ce2-577f-4eda-b00a-0750fe40c3d4', 'last_name')).length, deskAccounts: (await find('784400e1-4a2a-42c2-b4f3-7ca56e79828a', 'account_name')).length, fields: arr((await api('GET', `/modules/${M.leads}/fields`)).j?.data).filter(f => /qa.?rt9/i.test(JSON.stringify([f.label, f.name, f.apiName]))).length };
ledger('RT9 cleanup records ' + JSON.stringify(o).slice(0, 600)); return o;
