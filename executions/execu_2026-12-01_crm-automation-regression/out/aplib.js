var LEADS = '841043e1-c078-41f9-8d6e-dfd61bee45c3', DEALS = 'f42cbafd-ab4e-4a6b-a40c-02c1d0ecb430', TASKS = 'a9d87b62-b704-4c2e-b2d5-1b745d7c2065';
var SA = JSON.parse(fs.readFileSync(RUN + '/out/state-AP.json', 'utf8')); function saveSA() { fs.writeFileSync(RUN + '/out/state-AP.json', JSON.stringify(SA, null, 1)); }
var STS = JSON.parse(fs.readFileSync(RUN + '/out/state.json', 'utf8')); var UID = STS.users;
var U = as('Mahmoud Samy'), A = as('Mahmoud Mohamed'), S = as('mahmoud.mahamed1515');
function sv(s) { return { kind: 'string', stringValue: s }; }
async function getP(id) { return (await api('GET', '/workflow/approval-processes/' + id)).j.data; }
async function putP(id, fn) { const d = await getP(id); const b = { name: d.name, description: d.description, moduleId: d.moduleId, executeOnCreate: d.executeOnCreate, executeOnEdit: d.executeOnEdit, followsPreviousStage: d.followsPreviousStage, isActive: d.isActive, admins: d.admins, rules: d.rules }; fn(b); const r = await api('PATCH', '/workflow/approval-processes/' + id, b); if (r.s >= 300) throw new Error('putP ' + E(r)); return r.s; }
async function mkRec(who, mod, v, tag, layout) { const r = await who('POST', `/modules/${mod}/records`, { ...(layout ? { layout_id: layout } : {}), data: vals(v) }); const id = r.j?.data?.id; if (!id) throw new Error('mkRec ' + E(r)); ledger('AP 2dec ' + tag + ' ' + id); SA.records['2dec_' + tag] = id; saveSA(); return id; }
async function st(mod, id) { return (await api('GET', `/workflow/approvals/records/${mod}/${id}`)).j?.data || {}; }
async function waitInst(mod, id, sec = 90) { return await waitFor(async () => { const s = await st(mod, id); return s.instanceId ? s : null; }, sec, 3000); }
async function rec(mod, id) { return flat((await api('GET', `/modules/${mod}/records/${id}`)).j?.data?.data); }
async function act(who, inst, verb, body) { return who('POST', `/workflow/approvals/${inst}/${verb}`, body || {}); }
