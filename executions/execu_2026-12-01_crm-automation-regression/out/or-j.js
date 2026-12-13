eval(fs.readFileSync(RUN + '/out/or-h.js', 'utf8'));
const J = process.env.J;
async function hist(id) { return (await api('GET', `/workflow/reviews/records/${LEADS}/${id}/history`)).j?.data; } const A = as('Mahmoud Mohamed'), Us = as('Mahmoud Samy');
const T = () => new Date().toISOString().slice(11, 19); const jl = []; const L = (s, v) => { const x = `${T()} ${s} ${typeof v === 'string' ? v : JSON.stringify(v)}`; jl.push(x); fs.appendFileSync(RUN + '/out/or-j.log', J + ' ' + x + '\n'); };
const W = async (fn, sec = 120) => await waitFor(fn, sec, 3000);
const reqOf = async id => W(async () => { const f = (await rec(id)).raw; return f.__review_request_id__ && (await rv(id)) !== 'none' ? f.__review_request_id__ : null; });
const instOf = async id => W(async () => { const d = (await api('GET', `/workflow/approvals/records/${LEADS}/${id}`)).j?.data; return d?.instanceId && d.state === 'pending' ? d.instanceId : (d?.instanceId && /pending/.test(d.state) ? d.instanceId : null); });
const reviewApprove = async q => E(await A('POST', `/workflow/reviews/${q}/approve`, {})).slice(0, 100);
const reasons = arr((await api('GET', '/workflow/review-rejection-reasons')).j?.data); const rid = reasons[0]?.id;
const reviewReject = async q => E(await A('POST', `/workflow/reviews/${q}/reject`, { reasonId: rid, comment: 'QA REG OR reject' })).slice(0, 100);
const S = async id => snap(id);
const bpGo = async id => { const bs = (await api('GET', `/modules/${LEADS}/records/${id}/blueprint-state`)).j?.data; const tr = (bs?.transitions || bs?.availableTransitions || [])[0]; return tr ? E(await api('POST', `/modules/${LEADS}/records/${id}/blueprint-transitions/${tr.id || tr.transitionId}`, {})).slice(0, 120) + ' via ' + (tr.name || tr.id) : 'no transition ' + short(bs, 150); };
async function chain(id, opt = {}) {
  let q = await reqOf(id); L('review request', q || 'NONE (stall?)'); if (!q) return 'stall-review';
  L('marker while review pending', (await S(id)).marker);
  if (opt.rejectReviewFirst) { L('review reject', await reviewReject(q)); await sleep(5000); L('after reject', await S(id));
    L('user edit no resubmit', E(await Us('PATCH', `/modules/${LEADS}/records/${id}`, { data: vals({ email: 'qa.reg.or.fixed.' + Date.now() + '@qa.test' }) })).slice(0, 80)); await sleep(8000); L('after edit no resubmit', await S(id));
    L('resubmit', E(await Us('POST', `/workflow/reviews/${q}/resubmit`, {})).slice(0, 80)); q = await W(async () => { const h = await hist(id); const c = (h?.cycles || []).slice(-1)[0]; return c && /pending/.test(c.status) && (h.cycles.length > 1) ? c.requestId : null; }); L('re-review request', q); }
  L('review approve', await reviewApprove(q)); await sleep(5000);
  const m = await W(async () => (await S(id)).marker, 60); L('marker after review approval', m || 'NONE'); L('state', await S(id));
  let inst = await instOf(id); L('approval instance', inst || 'NONE'); if (!inst) return 'no-approval';
  if (opt.rejectApproval) { L('approval reject', E(await A('POST', `/workflow/approvals/${inst}/reject`, { comment: 'QA REG OR reject' })).slice(0, 100)); await sleep(5000); L('after approval reject', await S(id));
    L('user edit', E(await Us('PATCH', `/modules/${LEADS}/records/${id}`, { data: vals({ single_line_3: 'QA REG OR fixed' }) })).slice(0, 80));
    L('approval resubmit', E(await Us('POST', `/workflow/approvals/${inst}/resubmit`, {})).slice(0, 100)); await sleep(5000); inst = await instOf(id); L('new instance', inst); if (!inst) return 'no-reinstance'; }
  L('approval approve', E(await A('POST', `/workflow/approvals/${inst}/approve`, { comment: 'QA REG OR ok' })).slice(0, 100));
  const g = await W(async () => (await S(id)).bp !== 'none' ? (await S(id)) : null, 60); L('after approval', g || (await S(id)));
  if (opt.final) { L('bp transition', await bpGo(id)); await sleep(4000); L('after transition', await S(id)); }
  if (opt.convert) { L('convert', E(await api('POST', `/modules/${LEADS}/records/${id}/convert`, {})).slice(0, 200)); }
  const tl = arr((await api('GET', `/timeline/records/leads/${id}/feed`)).j?.data).map(x => x.occurred_at?.slice(11, 19) + ' ' + x.entry_type + ' ' + (x.field_key || '') + ' ' + String(x.notes || x.new_value || '').slice(0, 50)).reverse(); L('timeline', tl);
  return 'done';
}
const o = {};
if (J === 'A') { L('tog', await only(['rp', 'wf', 'ap', 'bp'])); const r = await mkLead('Mahmoud Samy', 'QA REG OR R2 A happy'); OS.recs['R2-A'] = r.id; saveOS(); L('created', r.id); o.res = await chain(r.id, { final: true, convert: true }); }
if (J === 'B') { L('tog', await only(['rp', 'wf', 'ap', 'bp'])); const r = await mkLead('Mahmoud Samy', 'QA REG OR R2 B reviewreject'); OS.recs['R2-B'] = r.id; saveOS(); L('created', r.id); o.res = await chain(r.id, { rejectReviewFirst: true }); }
if (J === 'C') { L('tog', await only(['rp', 'wf', 'ap', 'bp'])); const r = await mkLead('Mahmoud Samy', 'QA REG OR R2 C apreject'); OS.recs['R2-C'] = r.id; saveOS(); L('created', r.id); o.res = await chain(r.id, { rejectApproval: true }); }

async function impLead(name, trig) { const NL = String.fromCharCode(10);
  const csv = ['Full Name,Phone,Email,Extra,Lead Source', name + ',' + phoneOf(name) + ',' + name.toLowerCase().replace(/[^a-z0-9]+/g, '.') + '@qa.test,QA REG,chat'].join(NL) + NL;
  const fd = new FormData(); fd.append('file', new Blob([csv], { type: 'text/csv' }), 'or.csv'); const up = await api('POST', `/modules/${LEADS}/import`, fd); const sid = up.j?.data?.session_id;
  const opts = { skip_empty: true, replace_empty: null, notify_email: false, assign_to_user_id: null, trigger_automation: trig, assignment_rule_id: OS.ar, manual_approval: false, default_tag_ids: [], duplicate_check_module_ids: [] };
  await api('PUT', `/modules/${LEADS}/import/${sid}/mapping`, { mode: 'add', match_field_key: null, layout_id: LOR, mapping: [['Full Name', 'first_name'], ['Phone', 'phone'], ['Email', 'email'], ['Extra', 'single_line_3_9'], ['Lead Source', 'lead_source']].map(([h, f]) => ({ header: h, field: f })), options: opts });
  await api('POST', `/modules/${LEADS}/import/${sid}/validate`); await api('POST', `/modules/${LEADS}/import/${sid}/execute`);
  for (let i = 0; i < 30; i++) { await sleep(3000); const st = (await api('GET', `/modules/${LEADS}/import/${sid}`)).j?.data; if (/complete|fail|error/i.test(st?.status || '')) break; }
  ledger('OR import ' + name + ' ' + sid);
  const id = await W(async () => { const q = arr((await api('GET', `/workflow/reviews/queue?processId=${OS.rp}&take=100`)).j?.data).find(x => x.recordLabel === name); if (q) return q.recordId; for (let p = 1; p <= 2; p++) { const it = arr((await api('GET', `/modules/${LEADS}/records?page=${p}`)).j?.data); const f = it.find(x => flat(x.data).first_name === name); if (f) return f.id; } return null; });
  return { sid, id }; }
if (J === 'B2') { const id = OS.recs['R2-B']; const q = await W(async () => { const h = await hist(id); const c = (h?.cycles || []).slice(-1)[0]; return h?.cycles?.length > 1 && /pending/.test(c.status) ? c.requestId : null; }); L('re-review request', q);
  if (q) { L('marker before approve', (await S(id)).marker); L('review approve', await reviewApprove(q)); const m = await W(async () => (await S(id)).marker, 60); L('marker after', m || 'NONE');
    const inst = await instOf(id); L('approval instance', inst); if (inst) { L('approve', E(await A('POST', `/workflow/approvals/${inst}/approve`, { comment: 'ok' })).slice(0, 60)); const g = await W(async () => (await S(id)).bp !== 'none' ? (await S(id)) : null, 60); L('after approval', g || (await S(id))); } }
  const tl = arr((await api('GET', `/timeline/records/leads/${id}/feed`)).j?.data).filter(x => x.entry_type === 'FieldChanged' && x.field_key === 'description').length; L('marker writes in timeline', tl); o.res = 'done'; }
if (J === 'D') { L('tog', await only(['ar', 'rp', 'wf', 'ap', 'bp'])); const r = await impLead('QA REG OR R2 D import', true); OS.recs['R2-D'] = r.id; saveOS(); L('imported', r); if (r.id) { L('owner at hold', await S(r.id)); o.res = await chain(r.id, { final: true, convert: true }); } else o.res = 'no-id'; }
if (J === 'F') { const f0 = (await rec(OS.recs['OR-18'])).raw; const ok = Object.keys(f0).find(k => f0[k] === U.U && !/created|modified/.test(k)); L('owner field', ok);
  const w = (await api('GET', `/workflow/rules/${OS.wf}`)).j?.data; const wb = { ...w, criteria: { kind: 'Logical', field: null, operator: 'And', negate: null, caseInsensitive: null, stringValue: null, value: null, values: null, operands: [sm('first_name', 'QA REG OR'), { kind: 'Comparison', field: ok, operator: 'Equal', negate: null, caseInsensitive: null, stringValue: null, value: { kind: 'string', stringValue: U.U, intValue: null, doubleValue: null, boolValue: null, timestampValue: null, listValue: null }, values: null, operands: null }] } };
  for (const k of ['id', 'isActive', 'createdAt', 'updatedAt', 'createdBy', 'updatedBy', 'version', 'stats', 'lastRunAt']) delete wb[k];
  let r = await api('PATCH', `/workflow/rules/${OS.wf}`, wb); L('wf owner criteria', E(r).slice(0, 120));
  L('tog', await only(['ar', 'wf'])); const a = await impLead('QA REG OR R2 F02 import', true); L('imported', a); if (a.id) { await sleep(20000); L('state', await S(a.id)); }
  const b = await mkLead('ndc-staging-owner', 'QA REG OR R2 F02 api', {}, { source: 'api' }); L('api lead', b.id); await sleep(30000); L('api state', await S(b.id));
  wb.criteria = sm('first_name', 'QA REG OR'); L('wf restore', E(await api('PATCH', `/workflow/rules/${OS.wf}`, wb)).slice(0, 60)); o.res = 'done'; }
if (J === 'E') { L('tog', await only(['rp', 'wf', 'ap', 'bp'])); const r = await mkLead('Mahmoud Samy', 'QA REG OR R2 E midflight'); OS.recs['R2-E'] = r.id; saveOS(); const q = await reqOf(r.id); L('review request', q);
  L('rp off release', E(await api('PATCH', `/workflow/review-processes/${OS.rp}/active`, { isActive: false, pendingAction: 'move_to_system' })).slice(0, 100)); await sleep(5000);
  const m = await W(async () => (await S(r.id)).marker ? (await S(r.id)) : null, 60); L('after release', m || (await S(r.id))); o.res = 'done'; }

o.off = await only([]); o.jl = jl.length; return o;
