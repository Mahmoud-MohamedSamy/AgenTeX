var NL = String.fromCharCode(10);
var csvq = s => /[",\n]/.test(String(s)) ? '"' + String(s).replace(/"/g, '""') + '"' : String(s);
async function imp(M, hdr, keys, rows, tag, o = {}) { const fd = new FormData(); fd.append('file', new Blob([[hdr, ...rows].map(r => r.map(csvq).join(',')).join(NL) + NL], { type: 'text/csv' }), tag + '.csv');
  const up = await api('POST', `/modules/${M}/import`, fd); const sid = up.j?.data?.session_id; if (!sid) return { up: E(up) };
  const opts = { skip_empty: o.skip_empty ?? true, replace_empty: null, notify_email: false, assign_to_user_id: null, trigger_automation: o.trigger ?? false, assignment_rule_id: null, manual_approval: false, default_tag_ids: [], duplicate_check_module_ids: [] };
  const mp = await api('PUT', `/modules/${M}/import/${sid}/mapping`, { mode: o.mode || 'add', match_field_key: o.match || null, layout_id: null, mapping: hdr.map((h, i) => ({ header: h, field: keys[i] })), options: opts });
  if (mp.s >= 300) return { mapping: E(mp) };
  const v = await api('POST', `/modules/${M}/import/${sid}/validate`); const ex = await api('POST', `/modules/${M}/import/${sid}/execute`);
  let s; for (let i = 0; i < 100; i++) { await sleep(3000); s = await api('GET', `/modules/${M}/import/${sid}`); if (/complete|fail|error|done|finished/i.test(s.j?.data?.status || '')) break; }
  ledger(`import ${tag} session ${sid} (module ${M})`);
  return { sid, validate: short({ valid: v.j?.data?.valid, errs: v.j?.data?.error_rows, issues: (v.j?.data?.issues || []).slice(0, 3) }, 400), execute: ex.s, status: s.j?.data?.status, summary: short(Object.fromEntries(Object.entries(s.j?.data || {}).filter(([k]) => /count|rows|created|updated|skipped|failed/i.test(k))), 300) }; }
