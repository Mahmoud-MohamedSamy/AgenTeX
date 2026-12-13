var OSF = RUN + '/out/state-OR-leads.json';
var OS = fs.existsSync(OSF) ? JSON.parse(fs.readFileSync(OSF, 'utf8')) : {};
var saveOS = () => fs.writeFileSync(OSF, JSON.stringify(OS, null, 1));
var LEADS = '841043e1-c078-41f9-8d6e-dfd61bee45c3', LOR = '912edf70-d2f3-4dc8-b304-c101f1fe46fa';
var U = ST.users;
var sm = (f, v) => ({ kind: 'StringMatch', field: f, operator: 'StartsWith', negate: null, caseInsensitive: null, stringValue: v, value: null, values: null, operands: null });
var phoneOf = n => '010' + String(Math.abs([...n].reduce((a, c) => (a * 31 + c.charCodeAt(0)) | 0, 7)) % 100000000).padStart(8, '0');
async function mkLead(who, name, extra = {}, body = {}) {
  const r = await as(who)('POST', `/modules/${LEADS}/records`, { layout_id: LOR, data: vals({ first_name: name, phone: phoneOf(name), single_line_3_9: 'QA REG', email: name.toLowerCase().replace(/[^a-z0-9]+/g, '.') + '@qa.test', lead_source: 'chat', ...extra }), ...body });
  const id = r.j?.data?.id; if (id) ledger(`OR lead ${name} ${id} by ${who}`); return { s: r.s, id, err: errOf(r), d: r.j?.data };
}
async function rec(id) { const r = await api('GET', `/modules/${LEADS}/records/${id}`); const f = flat(r.j?.data?.data); return { s: r.s, owner: f.owner || f.lead_owner || f.owner_id, desc: f.description, src: f.lead_source, created: r.j?.data?.created_at, raw: f }; }
async function rv(id) { const h = (await api('GET', `/workflow/reviews/records/${LEADS}/${id}/history`)).j?.data; const c = (h?.cycles || [])[0]; return c ? c.status : 'none'; }
async function apv(id) { const d = (await api('GET', `/workflow/approvals/records/${LEADS}/${id}`)).j?.data; return d ? (d.state + (d.instanceId ? ' inst' : ' noinst')) : 'n/a'; }
async function bpv(id) { const r = await api('GET', `/modules/${LEADS}/records/${id}/blueprint-state`); const d = r.j?.data; return r.s >= 300 ? 'none ' + r.s : (d?.blueprintId || d?.blueprint?.id ? 'governed ' + (d?.currentStateId || d?.currentState?.id || d?.stateId || '') : 'none ' + short(d, 80)); }
async function lockOf(id) { const r = await api('PATCH', `/modules/${LEADS}/records/${id}`, { data: vals({ single_line_3: 'QA REG probe' }) }); return r.s < 300 ? 'editable' : (r.j?.error?.code || r.s); }
var UN = { '97be04b6': 'Owner', 'd23fb4e0': 'Samy', '7e5e7c27': 'MMohamed' };
async function snap(id) { const R = await rec(id); const f = R.raw; const bs = (await api('GET', `/modules/${LEADS}/records/${id}/blueprint-state`)).j?.data; return { owner: UN[String(R.owner).slice(0, 8)] || R.owner, marker: R.desc || null, rv: f.__review_state__ || '-', rvReq: f.__review_request_id__ ? (await rv(id)) : '-', ap: f.__approval_state__ || f.approval_status, apInst: f.__approval_instance_id__ ? 'inst' : '-', bp: (bs?.states || []).length ? (bs.currentStateId || bs.currentState?.id || 'governed') : 'none', src: R.src }; }
async function tog(k, on) {
  if (k === 'ar') { const d = (await api('GET', `/workflow/assignment-rules/${OS.ar}`)).j?.data; const b = { ...d, isActive: on }; for (const x of ['id', 'createdAt', 'updatedAt', 'createdBy', 'updatedBy', 'version']) delete b[x]; let r = await api('PATCH', `/workflow/assignment-rules/${OS.ar}`, b); if (r.s >= 300) r = await api('PUT', `/workflow/assignment-rules/${OS.ar}`, b); return 'ar ' + E(r).slice(0, 120); }
  if (k === 'rp') return 'rp ' + E(await api('PATCH', `/workflow/review-processes/${OS.rp}/active`, on ? { isActive: true } : { isActive: false, pendingAction: 'move_to_system' })).slice(0, 160);
  if (k === 'wf') return 'wf ' + E(await api('POST', `/workflow/rules/${OS.wf}/${on ? 'activate' : 'deactivate'}`, {}));
  if (k === 'ap') return 'ap ' + E(await api('PATCH', `/workflow/approval-processes/${OS.ap}/active`, { isActive: on })).slice(0, 160);
  if (k === 'bp') { let r = await api('PATCH', `/modules/${LEADS}/blueprints/${OS.bp}`, { isActive: on }); if (r.s >= 300) { const d = (await api('GET', `/modules/${LEADS}/blueprints/${OS.bp}`)).j?.data; r = await api('PUT', `/modules/${LEADS}/blueprints/${OS.bp}`, { definition: d.definition, isActive: on, revision: d.revision }); if (r.s >= 300) r = await api('PATCH', `/modules/${LEADS}/blueprints/${OS.bp}`, { isActive: on, revision: d.revision }); } return 'bp ' + E(r).slice(0, 160); }
}
async function only(list) { const out = []; for (const k of ['ar', 'rp', 'wf', 'ap', 'bp']) out.push(await tog(k, list.includes(k))); return out.filter(x => !/ (200|204)$/.test(x)); }
async function states() { return { ar: (await api('GET', `/workflow/assignment-rules/${OS.ar}`)).j?.data?.isActive, rp: (await api('GET', `/workflow/review-processes/${OS.rp}`)).j?.data?.isActive, wf: (await api('GET', `/workflow/rules/${OS.wf}`)).j?.data?.isActive, ap: (await api('GET', `/workflow/approval-processes/${OS.ap}`)).j?.data?.isActive, bp: (await api('GET', `/modules/${LEADS}/blueprints/${OS.bp}`)).j?.data?.isActive }; }
