var SD = fs.existsSync(RUN + '/out/state-OR-dt.json') ? JSON.parse(fs.readFileSync(RUN + '/out/state-OR-dt.json', 'utf8')) : {};
var saveSD = () => fs.writeFileSync(RUN + '/out/state-OR-dt.json', JSON.stringify(SD, null, 1));
var STR = JSON.parse(fs.readFileSync(RUN + '/out/state.json', 'utf8')); var U = STR.users;
var DEALS = 'f42cbafd-ab4e-4a6b-a40c-02c1d0ecb430', TASKS = 'a9d87b62-b704-4c2e-b2d5-1b745d7c2065';
var D_LAY = '11c36b40-5510-439b-a07b-921241cd56f6', D_PIPE = 'd7c21180-a7ac-40a5-94bf-80a635efa268', T_LAY = 'e75960e2-3941-419b-83e8-ca555065fc2b';
var T0 = kind => ({ kind, fieldName: null, fieldNames: null, fieldMatch: null, dateFieldName: null, offsetSeconds: null, offsetMode: null });
var SM = (field, v) => ({ kind: 'StringMatch', field, operator: 'StartsWith', stringValue: v, caseInsensitive: false, negate: null });
var acc = m => ({ mode: m, fields: [], resetFields: [] });
var st = (id, i, term) => ({ id, name: id, position: { x: 80 + 260 * i, y: 80 }, isTerminal: !!term });
var tr = (id, name, from, to, after) => ({ id, name, fromStateId: from, toStateId: to, color: '#2563eb', before: { allowedUserIds: [], allowOwner: true, allowedRoles: [] }, during: {}, after: { actions: after || [] } });
async function mkRec(M, label, v, layout) { const r = await api('POST', `/modules/${M}/records`, { data: vals(v), ...(layout ? { layout_id: layout } : {}) }); const id = r.j?.data?.id; if (id) { ledger(`record ${label} ${id} (module ${M})`); SD.recs = SD.recs || {}; SD.recs[label] = { id, M }; saveSD(); } return { id, err: errOf(r) }; }
async function recF(M, id) { const r = await api('GET', `/modules/${M}/records/${id}`); const d = r.j?.data || {}; const o = flat(d.data); o._s = r.s; return o; }
async function bpState(M, id) { const r = await api('GET', `/modules/${M}/records/${id}/blueprint-state`); return arr(r.j?.data?.states).map(s => s.blueprintName + ':' + s.activeStates); }
async function apState(M, id) { const r = await api('GET', `/workflow/approvals/records/${M}/${id}`); return r.s + ' ' + (r.j?.data?.state || '') + (r.j?.data?.instanceId ? ' inst' : ' no-inst'); }
async function rvState(M, id) { const r = await api('GET', `/workflow/reviews/records/${M}/${id}/history`); const c = arr(r.j?.data?.cycles); return r.s + ' cycles=' + c.length + (c[0] ? ' ' + c[0].status : ''); }
