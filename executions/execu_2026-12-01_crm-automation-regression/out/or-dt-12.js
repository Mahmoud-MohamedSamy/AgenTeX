eval(fs.readFileSync(RUN + '/out/or-dt-h.js', 'utf8'));
const o = {}; const I = SD.items;
const bpOn = async (M, id, on) => { const g = (await api('GET', `/modules/${M}/blueprints/${id}`)).j?.data; return E(await api('PUT', `/modules/${M}/blueprints/${id}`, { isActive: on, definition: g.definition, revision: g.revision })); };
o.wfOn = E(await api('POST', `/workflow/rules/${I['QA REG OR Tasks WF 12'].id}/activate`)); o.bpOn = await bpOn(TASKS, I['QA REG OR Tasks BP 12'].id, true);
const t = await mkRec(TASKS, 'QA REG OR 12 a', { subject: 'QA REG OR 12 a', name: 'QA REG OR 12 a', priority: 'low', status: 'Not Started' }, T_LAY); o.create = t.id || t.err;
let r, s; const t0 = Date.now();
for (let i = 0; i < 24; i++) { await sleep(5000); r = await recF(TASKS, t.id); s = await bpState(TASKS, t.id); if (r.description && s.length) break; }
o.after = { secs: Math.round((Date.now() - t0) / 1000), desc: r.description || null, prio: r.priority, bp: s };
// control: plain edit fires? (wf is on-create only, so check create-time marker only)
o.wfOff = E(await api('POST', `/workflow/rules/${I['QA REG OR Tasks WF 12'].id}/deactivate`)); o.bpOff = await bpOn(TASKS, I['QA REG OR Tasks BP 12'].id, false);
SD.t12 = t.id; saveSD();
return o;
