var MOD = { leads: '841043e1-c078-41f9-8d6e-dfd61bee45c3', deals: 'f42cbafd-ab4e-4a6b-a40c-02c1d0ecb430', tasks: 'a9d87b62-b704-4c2e-b2d5-1b745d7c2065', custom: ST.CUSTOM };
var LAY = { leads: 'bf971461-cfc0-0000-0000-000000000000' };
var WSF = RUN + "/out/state-WF.json"; var WS = JSON.parse(fs.readFileSync(WSF, "utf8")); var saveWS = () => fs.writeFileSync(WSF, JSON.stringify(WS, null, 1));
var sv = s => ({ kind: 'string', stringValue: String(s) });
var nv = n => ({ kind: 'double', doubleValue: n });
var SM = (field, operator, v) => ({ kind: 'StringMatch', field, operator, stringValue: v });
var CMP = (field, operator, value) => ({ kind: 'Comparison', field, operator, value });
var AND = (...ops) => ({ kind: 'Logical', operator: 'And', operands: ops });
var OR = (...ops) => ({ kind: 'Logical', operator: 'Or', operands: ops });
var GUARD = { leads: 'first_name', deals: 'deal_name', tasks: 'subject', custom: 'name' };
var G = (mod, tag) => SM(GUARD[mod], 'StartsWith', 'QA REG WF ' + tag);
var FU = (o, extra) => ({ type: 'FieldUpdate', fieldUpdates: Object.fromEntries(Object.entries(o).map(([k, v]) => [k, typeof v === 'object' && v && v.kind ? v : typeof v === 'number' ? nv(v) : sv(v)])), ...(extra || {}) });
async function mkRule(key, mod, body) {
  if (WS.rules[key]) return { s: 'reuse', id: WS.rules[key] };
  const b = { moduleId: MOD[mod], appKey: 'crm', mode: 'Recurring', isActive: true, name: 'QA REG WF ' + key, ...body };
  b.trigger = { kind: 'RecordCreated', fieldName: null, fieldNames: null, fieldMatch: null, dateFieldName: null, offsetSeconds: null, offsetMode: null, ...(body.trigger || {}) };
  b.actions = (body.actions || []).map((a, i) => ({ type: a.type, order: i, delaySeconds: 0, ...a }));
  const r = await api('POST', '/workflow/rules', b); const id = r.j?.data?.id;
  if (id) { WS.rules[key] = id; saveWS(); ledger(`WF rule QA REG WF ${key} ${id}`); }
  return { s: r.s, id, err: errOf(r) };
}
async function setActive(key, on) { const id = WS.rules[key]; return (await api('POST', `/workflow/rules/${id}/${on ? 'activate' : 'deactivate'}`)).s; }
var NAMEF = { leads: 'first_name', deals: 'deal_name', tasks: 'subject', custom: 'name' };
async function mk(mod, tag, extra, layout, who) {
  const a = who ? as(who) : api;
  const base = { [NAMEF[mod]]: 'QA REG WF ' + tag };
  if (mod === 'leads') { base.last_name = 'Reg'; base.single_line_3_9 = 'x'; }
  if (mod === 'deals') { base.name = 'QA REG WF ' + tag; base.amount = 100; base.type = 'existing_business'; }
  if (mod === 'tasks') base.name = 'QA REG WF ' + tag;
  const lay = layout || (mod === 'deals' ? ST.layouts.deals_RP : undefined);
  const r = await a('POST', `/modules/${MOD[mod]}/records`, { data: vals({ ...base, ...(extra || {}) }), ...(lay ? { layout_id: lay } : {}) });
  const id = r.j?.data?.id; if (id) { WS.recs[mod + ':' + tag] = id; saveWS(); ledger(`WF record ${mod} QA REG WF ${tag} ${id}`); }
  return { s: r.s, id, err: errOf(r) };
}
async function get(mod, id) { const r = await api('GET', `/modules/${MOD[mod]}/records/${id}`); const o = flat(r.j?.data?.data); o._s = r.s; o._raw = r.j?.data; return o; }
async function upd(mod, id, v, who) { const a = who ? as(who) : api; const r = await a('PATCH', `/modules/${MOD[mod]}/records/${id}`, { data: vals(v) }); return r.s >= 300 ? E(r) : r.s; }
async function execs(recId, ruleKey) { const r = await api('GET', `/workflow/executions?recordId=${recId}&limit=100`); let it = arr(r.j?.data); if (ruleKey) it = it.filter(x => x.ruleId === WS.rules[ruleKey]); return it; }
var ex1 = e => ({ rule: e.ruleId?.slice(0, 8), trig: e.triggerKind, out: e.outcome, at: e.evaluatedAt?.slice(11, 19), err: e.error || e.errorMessage });
var TASK = (title, extra) => ({ type: 'Task', taskTitle: title, taskDueOffsetDays: 1, taskStatus: 'Not Started', taskPriority: 'normal', taskNotifyAssignee: false, ...(extra || {}) });
async function tasksFor(recId, marker) { const out = []; for (let p = 1; p <= 3; p++) { const r = await api('GET', `/modules/${MOD.tasks}/records?page=${p}&per_page=100`); const it = arr(r.j?.data); for (const x of it) { const f = flat(x.data); if ((!marker || String(f.subject || '').includes(marker)) && (!recId || JSON.stringify(x.data).includes(recId))) out.push({ id: x.id, subject: f.subject, owner: f.owner, status: f.status }); } if (it.length < 100) break; } return out; }
async function findRecs(mod, prefix) { const out = []; for (let p = 1; p <= 3; p++) { const r = await api('GET', `/modules/${MOD[mod]}/records?page=${p}&per_page=100`); const it = arr(r.j?.data); for (const x of it) { const f = flat(x.data); if (String(f[NAMEF[mod]] || f.name || '').startsWith(prefix)) out.push({ id: x.id, f }); } if (it.length < 100) break; } return out; }
