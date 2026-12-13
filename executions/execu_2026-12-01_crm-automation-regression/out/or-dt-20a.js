eval(fs.readFileSync(RUN + '/out/or-dt-h.js', 'utf8'));
const l = arr((await api('GET', `/modules/${TASKS}/records?limit=30&sort_by=created_at&sort_dir=desc`)).j?.data).filter(x => /^QA REG OR 20/.test(flat(x.data).subject || ''));
const o = { found: l.map(x => x.id + ' ' + x.created_at) };
if (l[0]) { const id = l[0].id; SD.t20 = id; SD.recs = SD.recs || {}; SD.recs['QA REG OR 20 screen'] = { id, M: TASKS }; saveSD(); ledger('record QA REG OR 20 screen ' + id + ' (Tasks, created on screen)');
  const t0 = Date.now(); let r, s, a;
  for (let i = 0; i < 12; i++) { r = await recF(TASKS, id); s = await bpState(TASKS, id); a = await apState(TASKS, id); if (r.description && /pending/i.test(r.approval_status || '') ) break; await sleep(5000); }
  o.stage = { secs: Math.round((Date.now() - t0) / 1000), desc: r.description || null, approval_status: r.approval_status, prio: r.priority, apState: a, bp: s, layout: (await api('GET', `/modules/${TASKS}/records/${id}`)).j?.data?.created_with_layout_id }; }
return o;
