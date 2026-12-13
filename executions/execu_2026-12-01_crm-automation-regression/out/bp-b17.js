eval(fs.readFileSync(RUN + '/out/bp-h.js', 'utf8'));
const o = {};
const NL = String.fromCharCode(10);
async function imp(M, hdr, keys, rows, tag, trig) { const fd = new FormData(); fd.append('file', new Blob([[hdr, ...rows].map(r => r.join(',')).join(NL) + NL], { type: 'text/csv' }), tag + '.csv');
  const up = await api('POST', `/modules/${M}/import`, fd); const sid = up.j?.data?.session_id; if (!sid) return { up: E(up) };
  const opts = { skip_empty: true, replace_empty: null, notify_email: false, assign_to_user_id: null, trigger_automation: trig, assignment_rule_id: null, manual_approval: false, default_tag_ids: [], duplicate_check_module_ids: [] };
  const mp = await api('PUT', `/modules/${M}/import/${sid}/mapping`, { mode: 'add', match_field_key: null, layout_id: L_STD, mapping: hdr.map((h, i) => ({ header: h, field: keys[i] })), options: opts }); if (mp.s >= 300) return { mapping: E(mp) };
  await api('POST', `/modules/${M}/import/${sid}/validate`); const ex = await api('POST', `/modules/${M}/import/${sid}/execute`);
  let s; for (let i = 0; i < 60; i++) { await sleep(3000); s = await api('GET', `/modules/${M}/import/${sid}`); if (/complete|fail|error|done|finished/i.test(s.j?.data?.status || '')) break; }
  ledger(`import ${tag} session ${sid}`); return { sid, ex: ex.s, status: s.j?.data?.status }; }
const id01 = SB.bps['QA REG BP 01 Leads screen'].id;
o.on01 = await bpActive(LEADS, id01, true);
const hdr = ['First Name', 'Last Name', 'Single', 'Lead Source'], keys = ['first_name', 'last_name', 'single_line_3_9', 'lead_source'];
o.impOn = await imp(LEADS, hdr, keys, [['QA REG BP 01 imp on', 'Lead', 'x', 'chat']], 'qa-reg-bp33-on', true);
o.impOff = await imp(LEADS, hdr, keys, [['QA REG BP 01 imp off', 'Lead', 'x', 'chat']], 'qa-reg-bp33-off', false);
await sleep(4000);
const list = arr((await api('GET', `/modules/${LEADS}/records?limit=50&sort_by=created_at&sort_dir=desc`)).j?.data).map(x => ({ id: x.id, v: flat(x.data) })).filter(x => /QA REG BP 01 imp/.test(x.v.first_name || ''));
for (const x of list) { o[x.v.first_name] = { id: x.id, ls: x.v.lead_source, owner: x.v.owner, bp: ((await bps(LEADS, x.id)).d?.states || []).map(s => s.blueprintName + ':' + s.activeStates) }; SB['imp_' + x.v.first_name] = x.id; }
saveSB();
o.off01 = await bpActive(LEADS, id01, false);
return o;
