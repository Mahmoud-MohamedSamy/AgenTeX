// Lookup-fill run helpers (prepended by run.js). Everything made here starts with "QA LF ".
const ST = fs.existsSync(RUN + '/out/state.json') ? JSON.parse(fs.readFileSync(RUN + '/out/state.json', 'utf8')) : {};
const saveState = () => fs.writeFileSync(RUN + '/out/state.json', JSON.stringify(ST, null, 1));
const api = as('ndc-staging-owner');
const errOf = r => r.s >= 300 ? ((r.j && r.j.error && (r.j.error.code + ' ' + r.j.error.message + ' ' + JSON.stringify(r.j.error.details || ''))) || r.t).slice(0, 400) : undefined;
const E = r => r.s + (r.s >= 300 ? ' ' + errOf(r) : '');
const short = (o, n = 300) => String(JSON.stringify(o)).slice(0, n);
const TS = '5ea90671-4df5-4642-939d-49494f8e4d6e';
const fdef = (n, l, d, o) => ({ fieldName: n, labels: { en: l }, datatypeKey: d, required: false, unique: false, ...(o ? { datatypeOptions: o } : {}) });
const vals = o => Object.entries(o).filter(([k, x]) => x !== undefined).map(([field, x]) => ({ field, value: enc(x) }));
const flat = d => { const o = {}; for (const x of (d || [])) o[x.field] = dec(x.value); return o; };
const getRec = async (m, id) => { const r = await api('GET', `/modules/${m}/records/${id}`); const o = flat(r.j?.data?.data); o._s = r.s; return o; };
async function mkRec(m, label, v, layout) { const r = await api('POST', `/modules/${m}/records`, { data: vals(v), ...(layout ? { layout_id: layout } : {}) }); const id = r.j?.data?.id; if (id) ledger(`record ${label} ${id} (module ${m})`); return { s: r.s, id, err: errOf(r), r }; }
async function waitFor(fn, sec = 40, every = 2500) { const end = Date.now() + sec * 1000; let last; while (Date.now() < end) { last = await fn(); if (last) return last; await sleep(every); } return null; }
const NL = String.fromCharCode(10);
const csvq = s => /[",\n]/.test(String(s)) ? '"' + String(s).replace(/"/g, '""') + '"' : String(s);
async function imp(M, hdr, keys, rows, tag, o = {}) { const fd = new FormData(); fd.append('file', new Blob([[hdr, ...rows].map(r => r.map(csvq).join(',')).join(NL) + NL], { type: 'text/csv' }), tag + '.csv');
  const up = await api('POST', `/modules/${M}/import`, fd); const sid = up.j?.data?.session_id; if (!sid) return { up: E(up) };
  const opts = { skip_empty: o.skip_empty ?? true, replace_empty: null, notify_email: false, assign_to_user_id: null, trigger_automation: false, assignment_rule_id: null, manual_approval: false, default_tag_ids: [], duplicate_check_module_ids: [] };
  const mp = await api('PUT', `/modules/${M}/import/${sid}/mapping`, { mode: o.mode || 'add', match_field_key: o.match || null, layout_id: null, mapping: hdr.map((h, i) => ({ header: h, field: keys[i] })), options: opts });
  if (mp.s >= 300) return { mapping: E(mp) };
  const v = await api('POST', `/modules/${M}/import/${sid}/validate`); const ex = await api('POST', `/modules/${M}/import/${sid}/execute`);
  let s; for (let i = 0; i < 100; i++) { await sleep(3000); s = await api('GET', `/modules/${M}/import/${sid}`); if (/complete|fail|error|done|finished/i.test(s.j?.data?.status || '')) break; }
  ledger(`import ${tag} session ${sid} (module ${M})`);
  return { sid, validate: short({ valid: v.j?.data?.valid, errs: v.j?.data?.error_rows, issues: (v.j?.data?.issues || []).slice(0, 3) }, 400), execute: ex.s, status: s.j?.data?.status, summary: short(Object.fromEntries(Object.entries(s.j?.data || {}).filter(([k]) => /count|rows|created|updated|skipped|failed/i.test(k))), 300) }; }
async function findByName(M, name) { const r = await api('GET', `/modules/${M}/records?limit=100&sort_by=created_at&sort_dir=desc`); return arr(r.j?.data).filter(x => flat(x.data).name === name).map(x => ({ id: x.id, v: flat(x.data) })); }
