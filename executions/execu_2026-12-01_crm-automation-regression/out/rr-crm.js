eval(fs.readFileSync(RUN + '/out/wf-lib.js', 'utf8'));
const o = {}; const on = new Set(); const T0 = new Date().toISOString();
const act = async k => { if (WS.rules[k]) { await setActive(k, true); on.add(k); } else o['missing ' + k] = true; };
const exOf = async (k, recId) => arr((await api('GET', `/workflow/executions?ruleId=${WS.rules[k]}&take=100`)).j?.data).filter(e => !recId || e.recordId === recId).map(e => ({ at: e.evaluatedAt?.slice(11, 19), out: e.outcome, err: e.errorMessage, d: (e.dispatches || []).map(d => (d.actionType || d.type) + ':' + d.status + (d.lastError || d.error ? ' (' + String(d.lastError || d.error).slice(0, 90) + ')' : '')) }));
const hookSince = async uuid => { try { const w = await fetch(`https://webhook.site/token/${uuid}/requests?sorting=newest&per_page=20`, { headers: { accept: 'application/json' } }); const j = await w.json(); return (j.data || []).filter(x => x.created_at >= T0.replace('T', ' ').slice(0, 19)).map(x => String(x.content).slice(0, 120)); } catch (e) { return 'read failed'; } };
try {
  // new rules needed for this rerun
  const portals = await api('GET', '/record-portals'); const pl = arr(portals.j?.data); o.portals = portals.s + ' ' + pl.map(p => (p.name || '') + ':' + (p.enabled ?? p.isEnabled ?? p.status)).join(', ');
  const portal = pl.find(p => /Anyware/i.test(p.name || '')) || pl[0];
  if (portal && !WS.rules['28 portal']) await mkRule('28 portal', 'leads', { isActive: false, criteria: G('leads', '28'), actions: [FU({ wf_3: 'WF28 control' }), { type: 'SendPortalAccess', portalId: portal.id, resend: false }] });
  if (!WS.rules['13b before']) await mkRule('13b before', 'leads', { isActive: false, mode: 'OneTime', trigger: { kind: 'DateFieldRelative', dateFieldName: 'date_time', offsetSeconds: -120, offsetMode: 'wall_clock' }, criteria: G('leads', '13b'), actions: [FU({ wf_2: 'WF13 before' })] });
  if (!WS.rules['32 pending']) await mkRule('32 pending', 'leads', { isActive: false, criteria: G('leads', '32'), actions: [FU({ wf_3: 'WF32 delayed' }, { delaySeconds: 120 })] });
  if (!WS.rules['31 afterconvert']) await mkRule('31 afterconvert', 'leads', { isActive: false, criteria: G('leads', '31'), actions: [FU({ wf_3: 'WF31 delayed' }, { delaySeconds: 120 })] });
  for (const k of ['R1 recheck', '21 task+fu', '27 webhook', '20 email', '11 ondelete', '12 date', '13b before', '29 delayedFU', '30 cancel', '32 pending', '31 afterconvert', '35a2', '35b', '36 loop', '22 badstatus', '28 portal']) await act(k);
  await sleep(15000);
  const L = {}; const C = async (t, x) => { const r = await mk('leads', t, x); L[t] = r.id; if (!r.id) o['mk ' + t] = r.s + ' ' + r.err; return r.id; };
  await C('R1 rr'); await C('21 rr', { owner: ST.users.U }); await C('27 rr'); await C('20 rr'); await C('22 rr'); await C('28 rr', { email: 'mahmoud.mmohamedsamy+qaregwf28@gmail.com' });
  await C('11 rr'); await C('12 rr', { date_time: new Date(Date.now() + 60000).toISOString() }); await C('13b rr', { date_time: new Date(Date.now() + 180000).toISOString() });
  await C('29 rr'); await C('30 rr', { lead_source: 'web' }); await C('32 rr'); await C('31 rr'); await C('35 rr'); await C('36 rr');
  await sleep(10000);
  await upd('leads', L['30 rr'], { lead_source: 'chat' });            // WF-30: stops matching before the delay
  await upd('leads', L['35 rr'], { company: 'go35' });                 // WF-35 chain
  await upd('leads', L['36 rr'], { action_3: 'start' });               // WF-36 loop
  o.del11 = (await api('DELETE', `/modules/${MOD.leads}/records/${L['11 rr']}`)).s;
  await sleep(10000);
  o.deact32 = await setActive('32 pending', false); on.delete('32 pending'); // WF-32: deactivate with a pending scheduled action
  const cv = await api('POST', `/modules/${MOD.leads}/records/${L['31 rr']}/convert`, {}); o.convert31 = E(cv).slice(0, 200);
  await sleep(20000);
  // immediate checks
  const v = async t => await get('leads', L[t]);
  const r1 = await v('R1 rr'); o.R1 = { wf_3: r1.wf_3, ownerA: r1.owner === ST.users.A, exec: await exOf('R1 recheck', L['R1 rr']) };
  o.R1task = (await tasksFor(null, 'QA REG WF R1')).length; o.R1custom = (await findRecs('custom', 'QA REG WF R1')).length;
  o.W24 = { exec: await exOf('21 task+fu', L['21 rr']), custom: (await findRecs('custom', 'QA REG WF 23 custom-from-21')).map(x => x.f.owner === ST.users.U ? 'U' : x.f.owner === ST.users.O ? 'O' : x.f.owner) };
  o.W27 = { exec: await exOf('27 webhook', L['27 rr']), hook: await hookSince('09588898-2b47-4ed2-b86c-fe8adc919596') };
  o.W20 = await exOf('20 email', L['20 rr']); o.W22 = { exec: await exOf('22 badstatus', L['22 rr']), tasks: (await tasksFor(null, 'QA REG WF 22')).length };
  o.W28 = await exOf('28 portal', L['28 rr']);
  o.W11 = { exec: await exOf('11 ondelete'), custom: (await findRecs('custom', 'QA REG WF 11 deleted')).length };
  const v35 = await v('35 rr'); o.W35 = { wf_3: v35.wf_3 || null, action_2: v35.action_2 || null, execB: (await exOf('35b', L['35 rr'])).length };
  o.W36 = { val: (await v('36 rr')).action_3, runs: (await exOf('36 loop', L['36 rr'])).length };
  await sleep(150000);
  o.W12 = { wf_2: (await v('12 rr')).wf_2 || null, exec: await exOf('12 date', L['12 rr']) };
  o.W13 = { wf_2: (await v('13b rr')).wf_2 || null, exec: await exOf('13b before', L['13b rr']) };
  o.W29 = { wf_2: (await v('29 rr')).wf_2 || null, exec: await exOf('29 delayedFU', L['29 rr']) };
  o.W30 = { wf_2: (await v('30 rr')).wf_2 || null, exec: await exOf('30 cancel', L['30 rr']) };
  o.W32 = { wf_3: (await v('32 rr')).wf_3 || null, exec: await exOf('32 pending', L['32 rr']) };
  const v31 = await v('31 rr'); o.W31 = { wf_3: v31.wf_3 || null, converted: v31.is_converted, exec: await exOf('31 afterconvert', L['31 rr']) };
  const au = await api('GET', '/audit/events?app_key=workflow&limit=100'); o.W14audit = arr(au.j?.data).filter(x => JSON.stringify(x).includes(WS.rules['12 date']) || JSON.stringify(x).includes(L['12 rr'])).map(x => (x.action || x.eventType || x.type) + ' ' + (x.occurredAt || x.createdAt || '')).slice(0, 5);
  o.W14auditAny = arr(au.j?.data).slice(0, 3).map(x => (x.action || x.eventType || x.type) + ' ' + (x.occurredAt || x.createdAt || x.at || ''));
  o.newestExec = arr((await api('GET', '/workflow/executions?take=200')).j?.data).map(x => x.evaluatedAt).sort().slice(-1)[0];
  o.L = L; WS.rr = L; saveWS();
} finally { for (const k of on) await setActive(k, false); o.off = on.size; }
return o;
