// RP lane private state
const RSF = RUN + '/out/state-RP.json';
const RS = fs.existsSync(RSF) ? JSON.parse(fs.readFileSync(RSF, 'utf8')) : {};
const saveRS = () => fs.writeFileSync(RSF, JSON.stringify(RS, null, 1));
const LEADS = '841043e1-c078-41f9-8d6e-dfd61bee45c3', DEALS = 'f42cbafd-ab4e-4a6b-a40c-02c1d0ecb430';
const LRP = ST.layouts.leads_RP, DRP = ST.layouts.deals_RP;
const U = ST.users;
var PL = 'ededb349-52fa-497e-8bf9-b5a40cc4353c';
var phoneOf = n => '010' + String(Math.abs([...n].reduce((a, c) => (a * 31 + c.charCodeAt(0)) | 0, 7)) % 100000000).padStart(8, '0');
async function mkLead(who, name, extra = {}, layout = LRP, body = {}) {
  const a = as(who); const r = await a('POST', `/modules/${LEADS}/records`, { layout_id: layout, data: vals({ first_name: name, phone: phoneOf(name), single_line_3_9: 'QA REG', email: name.toLowerCase().replace(/[^a-z0-9]+/g, '.') + '@qa.test', ...extra }), ...body });
  const id = r.j?.data?.id; if (id) ledger(`lead ${name} ${id} by ${who}`); return { s: r.s, id, err: errOf(r), d: r.j?.data };
}
async function hist(id, m = LEADS, who = 'ndc-staging-owner') { const r = await as(who)('GET', `/workflow/reviews/records/${m}/${id}/history`); return r.j?.data; }
async function rstate(id, m = LEADS) { const h = await hist(id, m); const c = (h?.cycles || [])[0] || (h?.cycles || []).slice(-1)[0]; return { cycles: (h?.cycles || []).length, status: c?.status, req: c?.requestId, h: short(h, 500) }; }
var NL = String.fromCharCode(10);
var csvq = s => /[",\n]/.test(String(s)) ? '"' + String(s).replace(/"/g, '""') + '"' : String(s);
async function imp(M, hdr, keys, rows, tag, o = {}) { const fd = new FormData(); fd.append('file', new Blob([[hdr, ...rows].map(r => r.map(csvq).join(',')).join(NL) + NL], { type: 'text/csv' }), tag + '.csv');
  const up = await api('POST', `/modules/${M}/import`, fd); const sid = up.j?.data?.session_id; if (!sid) return { up: E(up) };
  const opts = { skip_empty: true, replace_empty: null, notify_email: false, assign_to_user_id: null, trigger_automation: !!o.trigger, assignment_rule_id: null, manual_approval: false, default_tag_ids: [], duplicate_check_module_ids: [] };
  const mp = await api('PUT', `/modules/${M}/import/${sid}/mapping`, { mode: 'add', match_field_key: null, layout_id: o.layout || null, mapping: hdr.map((h, i) => ({ header: h, field: keys[i] })), options: opts });
  if (mp.s >= 300) return { mapping: E(mp) };
  const v = await api('POST', `/modules/${M}/import/${sid}/validate`); const ex = await api('POST', `/modules/${M}/import/${sid}/execute`);
  let s; for (let i = 0; i < 60; i++) { await sleep(3000); s = await api('GET', `/modules/${M}/import/${sid}`); if (/complete|fail|error|done|finished/i.test(s.j?.data?.status || '')) break; }
  ledger(`import ${tag} session ${sid} (module ${M})`);
  return { sid, valid: v.j?.data?.valid, execute: ex.s, status: s.j?.data?.status, summary: short(Object.fromEntries(Object.entries(s.j?.data || {}).filter(([k]) => /count|rows|created|updated|skipped|failed/i.test(k))), 300) }; }
async function locked(id, m = LEADS, field = 'single_line_3_9') { const r = await api('PATCH', `/modules/${m}/records/${id}`, { data: vals({ [field]: 'QA REG chk' }) }); return r.s === 422 && /REVIEW_LOCKED/.test(r.t) ? 'LOCKED' : r.s; }
async function findLead(name) { for (let p = 1; p <= 2; p++) { const it = arr((await api('GET', `/modules/${LEADS}/records?page=${p}`)).j?.data); const f = it.find(x => flat(x.data).first_name === name); if (f) return f.id; } return null; }
