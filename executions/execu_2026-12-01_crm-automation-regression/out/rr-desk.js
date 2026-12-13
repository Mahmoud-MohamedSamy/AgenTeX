eval(fs.readFileSync(RUN + '/out/wf-lib.js', 'utf8'));
const D = { 'x-app-key': 'desk' }; const dapi = (m, p, b) => api(m, p, b, D);
const T = '88e8ea44-1658-4df3-9930-d0902b91073d'; const DEPT = 'bc53682c-7271-4fe0-8c32-99eff3a10bb1';
const o = {}; const on = []; const T0 = new Date().toISOString();
const R = WS.desk.rules;
const mods = arr((await dapi('GET', '/modules?limit=50')).j?.data); const CMID = mods.find(m => (m.key || m.moduleKey) === 'desk_contacts').id; const TASKS = mods.find(m => (m.key || m.moduleKey) === 'desk_tasks').id;
const ex = async (k, rec) => arr((await dapi('GET', `/workflow/executions?ruleId=${R[k]}&take=50`)).j?.data).filter(e => !rec || e.recordId === rec).map(e => ({ at: e.evaluatedAt?.slice(11, 19), out: e.outcome, d: (e.dispatches || []).map(d => (d.actionType || d.type) + ':' + d.status + (d.lastError || d.error ? ' (' + String(d.lastError || d.error).slice(0, 100) + ')' : '')) }));
try {
  const hr = (await dapi('GET', '/workflow/rules/' + R['1 tags+hook'])).j?.data; const hookUrl = hr?.actions?.find(a => a.type === 'Webhook')?.url; const uuid = hookUrl?.split('/').pop(); o.hook = !!uuid;
  for (const k of ['1 actions2', '1 tags+hook', '3 chain A2', '3 chain B']) { o['on ' + k] = (await dapi('POST', `/workflow/rules/${R[k]}/activate`)).s; on.push(k); }
  await sleep(15000);
  const tk = async (subj) => { const r = await dapi('POST', `/modules/${T}/records`, { data: vals({ subject: subj, status: 'Open', department: DEPT, email: 'mahmoud.mmohamedsamy+qawf@gmail.com', channel: 'web', priority: 'medium' }), layout_id: '1b55c25d-eb27-4046-afd1-b292398b435b' }); const id = r.j?.data?.id; if (id) { WS.desk.tickets[subj] = id; saveWS(); ledger('Desk ticket ' + subj + ' ' + id); } return id; };
  const a = await tk('QA REG DK 1 rr'); const b = await tk('QA REG DK 5 rr'); const c = await tk('QA REG DK 3 rr');
  await sleep(8000); o.p3 = (await dapi('PATCH', `/modules/${T}/records/${c}`, { data: vals({ priority: 'low' }) })).s;
  await sleep(35000);
  const g = async id => flat((await dapi('GET', `/modules/${T}/records/${id}`)).j?.data?.data);
  const va = await g(a), vb = await g(b), vc = await g(c);
  o.actions2 = { gl: va.qa_ndc_gl || null, owner: va.owner === ST.users.O ? 'owner' : (va.owner || null), exec: await ex('1 actions2', a),
    task: arr((await dapi('GET', `/modules/${TASKS}/records?take=100&sort_by=created_at&sort_dir=desc`)).j?.data).filter(x => JSON.stringify(x.data).includes('QA REG DK 1 task')).length,
    contact: arr((await dapi('GET', `/modules/${CMID}/records?take=100&sort_by=created_at&sort_dir=desc`)).j?.data).filter(x => JSON.stringify(x.data).includes('QA REG DK 1 contact')).length };
  o.tagsHook = { gl: vb.qa_ndc_gl || null, owner: vb.owner === ST.users.O ? 'owner' : (vb.owner || null), tags: arr((await dapi('GET', `/desk/tickets/${b}/tags`)).j?.data?.tags).map(x => x.name), exec: await ex('1 tags+hook', b) };
  try { const w = await fetch(`https://webhook.site/token/${uuid}/requests?sorting=newest&per_page=10`, { headers: { accept: 'application/json' } }); const j = await w.json(); o.tagsHook.hookReqs = (j.data || []).filter(x => x.created_at >= T0.replace('T', ' ').slice(0, 19)).length; } catch (e) { o.tagsHook.hookReqs = 'read failed'; }
  o.chain = { gl: vc.qa_ndc_gl || null, gl2: vc.qa_ndc_gl2 || null, execA: await ex('3 chain A2', c), execB: await ex('3 chain B', c) };
  o.newestDeskExec = arr((await dapi('GET', '/workflow/executions?take=200')).j?.data).map(x => x.evaluatedAt).sort().slice(-1)[0];
  o.tickets = { a, b, c };
} finally { for (const k of on) o['off ' + k] = (await dapi('POST', `/workflow/rules/${R[k]}/deactivate`)).s; }
return o;
