var AR = fs.existsSync(RUN + '/out/state-AR.json') ? JSON.parse(fs.readFileSync(RUN + '/out/state-AR.json', 'utf8')) : {};
var saveAR = () => fs.writeFileSync(RUN + '/out/state-AR.json', JSON.stringify(AR, null, 1));
var L = '841043e1-c078-41f9-8d6e-dfd61bee45c3', D = 'f42cbafd-ab4e-4a6b-a40c-02c1d0ecb430', T = 'a9d87b62-b704-4c2e-b2d5-1b745d7c2065', C = ST.CUSTOM;
var U = ST.users; var NM = { [U.O]: 'O', [U.A]: 'A', [U.U]: 'U', [U.S]: 'S', [U.T1]: 'T1' };
var who = id => NM[id] || (id ? String(id).slice(0, 8) : null);
var sw = (f, v) => ({ kind: 'StringMatch', field: f, operator: 'StartsWith', negate: null, caseInsensitive: null, stringValue: v, value: null, values: null, operands: null });
var sm = (f, op, v) => ({ kind: 'StringMatch', field: f, operator: op, negate: null, caseInsensitive: null, stringValue: v, value: null, values: null, operands: null });
var cmp = (f, op, v) => ({ kind: 'Comparison', field: f, operator: op, negate: null, caseInsensitive: null, stringValue: null, value: typeof v === 'number' ? { kind: 'double', doubleValue: v } : { kind: 'string', stringValue: v }, values: null, operands: null });
var and = (...o) => ({ kind: 'Logical', field: null, operator: 'And', negate: null, caseInsensitive: null, stringValue: null, value: null, values: null, operands: o });
var nameF = m => m === L ? 'first_name' : m === D ? 'deal_name' : m === T ? 'subject' : 'name';
var entry = (cond, users, extra = {}) => ({ condition: cond, target: { kind: 'Category', members: users.map((u, i) => ({ userId: u, order: i, kind: 'User' })), poolCriteria: null, fieldApiName: null }, availability: { requireOnline: false, requireOnShift: false }, followUpTask: null, ...extra });
var ruleBody = (m, name, ch, entries, fb = { kind: 'LeaveUnassigned', userId: null, poolCriteria: null }) => ({ moduleId: m, layoutId: null, name, description: 'QA REG AR regression 1 Dec 2026', priority: 10, allowedChannels: ch, fallback: fb, entries, isActive: false });
async function getRule(id) { return (await api('GET', '/workflow/assignment-rules/' + id)).j?.data; }
async function setActive(id, on) { const x = await getRule(id); const r = await api('PATCH', '/workflow/assignment-rules/' + id, { ...x, isActive: on }); return E(r); }
async function mkRule(b, active = true) { const r = await api('POST', '/workflow/assignment-rules', b); const id = r.j?.data?.id; let act; if (id) { ledger(`assignment rule ${b.name} ${id}`); if (active) act = await setActive(id, true); } return { s: r.s, id, err: errOf(r), act }; }
var DPIPE = '770eb094-a988-44b2-99be-a058f96bc335';
function phoneOf(name) { let h = 7; for (const c of name) h = (h * 31 + c.charCodeAt(0)) % 100000000; return '010' + String(h).padStart(8, '0'); }
function minimal(m, name, extra = {}) {
  if (m === L) return { first_name: name, phone: phoneOf(name), single_line_3_9: 'QA REG', ...extra };
  if (m === D) return { name, deal_name: name, pipeline: DPIPE, stage: 'qualification', amount: 100, ...extra };
  if (m === T) return { name, subject: name, status: 'Not Started', ...extra };
  return { name, ...extra };
}
var layoutOf = m => m === D ? ST.layouts.deals_RP : undefined;
async function apiCreate(m, name, extra = {}, asLabel = 'ndc-staging-owner', source = 'api') {
  const a = as(asLabel); const body = { data: vals(minimal(m, name, extra)), ...(layoutOf(m) ? { layout_id: layoutOf(m) } : {}), ...(source ? { source } : {}) };
  const r = await a('POST', `/modules/${m}/records`, body); const id = r.j?.data?.id; if (id) ledger(`record ${name} ${id} (module ${m})`); return { s: r.s, id, err: errOf(r) };
}
async function rec(m, id) { const r = await api('GET', `/modules/${m}/records/${id}`); return { s: r.s, src: r.j?.data?.source, ...flat(r.j?.data?.data) }; }
async function exRows(id) { const r = await api('GET', `/workflow/executions?recordId=${id}&limit=50`); return arr(r.j?.data).filter(x => x.recordId === id).map(x => ({ ar: x.assignmentRuleId ? x.assignmentRuleId.slice(0, 8) : null, rule: x.ruleId ? x.ruleId.slice(0, 8) : null, name: x.originName, out: x.outcome, k: x.triggerKind })); }
var NL = String.fromCharCode(10); var csvq = s => /[",\n]/.test(String(s)) ? '"' + String(s).replace(/"/g, '""') + '"' : String(s);
async function imp(M, hdr, keys, rows, tag, o = {}) {
  const fd = new FormData(); fd.append('file', new Blob([[hdr, ...rows].map(r => r.map(csvq).join(',')).join(NL) + NL], { type: 'text/csv' }), tag + '.csv');
  const a = as(o.as || 'ndc-staging-owner');
  const up = await a('POST', `/modules/${M}/import`, fd); const sid = up.j?.data?.session_id; if (!sid) return { up: E(up) };
  const opts = { skip_empty: true, replace_empty: null, notify_email: false, assign_to_user_id: null, trigger_automation: !!o.trig, assignment_rule_id: o.rule ?? null, manual_approval: false, default_tag_ids: [], duplicate_check_module_ids: [] };
  const mp = await a('PUT', `/modules/${M}/import/${sid}/mapping`, { mode: o.mode || 'add', match_field_key: o.match || null, layout_id: o.layout || null, mapping: hdr.map((h, i) => ({ header: h, field: keys[i] })), options: opts });
  if (mp.s >= 300) return { mapping: E(mp) };
  const v = await a('POST', `/modules/${M}/import/${sid}/validate`); const ex = await a('POST', `/modules/${M}/import/${sid}/execute`);
  let s; for (let i = 0; i < 200; i++) { await sleep(3000); s = await a('GET', `/modules/${M}/import/${sid}`); if (/complete|fail|error|done|finished/i.test(s.j?.data?.status || '')) break; }
  ledger(`import ${tag} session ${sid} (module ${M})`);
  return { sid, valid: v.j?.data?.valid, execute: E(ex), status: s.j?.data?.status, sum: short(Object.fromEntries(Object.entries(s.j?.data || {}).filter(([k]) => /count|rows|created|updated|skipped|failed|error/i.test(k))), 300) };
}
async function findByName(M, name, pages = 3) { const out = []; for (let p = 1; p <= pages; p++) { const r = await api('GET', `/modules/${M}/records?page=${p}`); const it = arr(r.j?.data); for (const x of it) { const f = flat(x.data); if (f[nameF(M)] === name || f.name === name) out.push({ id: x.id, ...f }); } if (it.length < 100) break; } return out; }
var leadImp = (names, extra = {}) => { const keys = ['first_name', 'phone', 'single_line_3_9', ...Object.keys(extra)]; return { hdr: keys.map(k => 'H_' + k), keys, rows: names.map(n => [n, phoneOf(n), 'QA REG', ...Object.values(extra)]) }; };
