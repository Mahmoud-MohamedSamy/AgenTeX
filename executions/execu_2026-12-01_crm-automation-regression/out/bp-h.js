var SB = fs.existsSync(RUN + '/out/state-BP.json') ? JSON.parse(fs.readFileSync(RUN + '/out/state-BP.json', 'utf8')) : {};
var saveSB = () => fs.writeFileSync(RUN + '/out/state-BP.json', JSON.stringify(SB, null, 1));
var STR = JSON.parse(fs.readFileSync(RUN + '/out/state.json', 'utf8'));
var LEADS = '841043e1-c078-41f9-8d6e-dfd61bee45c3', DEALS = 'f42cbafd-ab4e-4a6b-a40c-02c1d0ecb430', TASKS = 'a9d87b62-b704-4c2e-b2d5-1b745d7c2065', CUSTOM = STR.CUSTOM;
var L_STD = 'bf971461-2edc-45f2-b6e4-6e180aa64288', T_STD = '40c084f2';
var D_LAY = STR.layouts.deals_RP, D_PIPE = '770eb094-a988-44b2-99be-a058f96bc335';
var U = { O: STR.users.O, A: STR.users.A, U: STR.users.U, S: STR.users.S };
var st = (id, i, term, x) => ({ id, name: id, position: { x: 80 + 260 * i, y: 80 }, isTerminal: !!term, ...(x || {}) });
var tr = (id, name, from, to, after, before, during, x) => ({ id, name, fromStateId: from, toStateId: to, color: '#2563eb', before: before || {}, during: during || {}, after: { actions: after || [] }, ...(x || {}) });
var setF = (field, value) => ({ kind: 'setField', field, value });
async function bpCreate(M, def, active = true) { const r = await api('POST', `/modules/${M}/blueprints`, { isActive: false, definition: def }); const id = r.j?.data?.id; if (!id) return { err: E(r) };
  ledger(`blueprint ${def.name} ${id} (module ${M})`); SB.bps = SB.bps || {}; SB.bps[def.name] = { id, M }; saveSB();
  let on = null; if (active) on = await bpActive(M, id, true); return { id, on }; }
async function bpActive(M, id, on) { const cur = (await api('GET', `/modules/${M}/blueprints/${id}`)).j?.data; const r = await api('PUT', `/modules/${M}/blueprints/${id}`, { isActive: on, definition: cur.definition, revision: cur.revision }); return E(r); }
async function mk(M, label, v, layout, who) { const a = who ? as(who) : api; const r = await a('POST', `/modules/${M}/records`, { data: vals(v), ...(layout ? { layout_id: layout } : {}) }); const id = r.j?.data?.id; if (id) { ledger(`record ${label} ${id} (module ${M})`); SB.recs = SB.recs || {}; SB.recs[label] = { id, M }; saveSB(); } return { id, err: errOf(r), s: r.s }; }
async function rec(M, id, who) { const a = who ? as(who) : api; const r = await a('GET', `/modules/${M}/records/${id}`); const o = flat(r.j?.data?.data); o._s = r.s; return o; }
async function bps(M, id, who) { const a = who ? as(who) : api; const r = await a('GET', `/modules/${M}/records/${id}/blueprint-state`); return { s: r.s, d: r.j?.data }; }
async function run(M, id, tid, body, who) { const a = who ? as(who) : api; const r = await a('POST', `/modules/${M}/records/${id}/blueprint-transitions/${tid}`, body || {}); return { s: r.s, e: errOf(r) }; }
async function upd(M, id, v, who) { const a = who ? as(who) : api; const r = await a('PATCH', `/modules/${M}/records/${id}`, { data: vals(v) }); return { s: r.s, e: errOf(r) }; }
var offered = d => (d?.availableTransitions || d?.transitions || d?.available || []).map(t => t.id || t.transitionId);
