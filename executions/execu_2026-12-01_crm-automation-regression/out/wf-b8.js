eval(fs.readFileSync(RUN + '/out/wf-lib.js', 'utf8'));
eval(fs.readFileSync(RUN + '/out/wf-imp.js', 'utf8'));
const o = {}; const R = async (k, mod, b) => { const r = await mkRule(k, mod, b); o['rule ' + k] = r.s + (r.err ? ' ' + r.err.slice(0, 160) : ''); return r; };
// WF-37 reorder: full list with paging
let allR = []; for (let p = 1; p <= 5; p++) { const r = await api('GET', `/workflow/rules?page=${p}&per_page=100`); const it = arr(r.j?.data); allR = allR.concat(it); if (it.length < 100) break; }
const lr = allR.filter(x => x.moduleId === MOD.leads).sort((a, b) => (a.position ?? 0) - (b.position ?? 0)); o.leadRules = lr.length;
const ids = lr.map(x => x.id); const ia = ids.indexOf(WS.rules['37a']), ib = ids.indexOf(WS.rules['37b']); o.pos = [ia, ib];
if (ia >= 0 && ib >= 0) { const sw = ids.slice(); [sw[ia], sw[ib]] = [sw[ib], sw[ia]]; o.reorder = E(await api('PUT', '/workflow/rules/reorder', { moduleId: MOD.leads, orderedRuleIds: sw })).slice(0, 150); }
// WF-34 edit saved action
const said = WS.actions['33']; const body = { moduleId: MOD.leads, appKey: 'crm', type: 'FieldUpdate', name: 'QA REG WF 33 saved FU', isActive: true, action: { type: 'FieldUpdate', order: 0, delaySeconds: 0, fieldUpdates: { action_2: sv('WF33 saved v2') } } };
const ea = await api('PATCH', '/workflow/actions/' + said, body); o.editSavedPatch = E(ea).slice(0, 160);
// WF-38 mass update (API job) with On Edit rule; WF-41 import on/off; WF-20 email; WF-27 webhook (no external target); WF-46 user access
await R('38 massupd', 'leads', { trigger: { kind: 'RecordUpdated' }, criteria: G('leads', '38'), actions: [FU({ wf_2: 'WF38 fired' })] });
await R('41 import', 'leads', { criteria: G('leads', '41'), actions: [FU({ wf_2: 'WF41 fired' })] });
await R('20 email', 'leads', { criteria: G('leads', '20'), actions: [FU({ wf_3: 'WF20 control' }), { type: 'Email', emailRecipients: [{ kind: 'User', value: ST.users.A }], emailSubject: 'QA REG WF 20 email ${first_name}', emailBody: '<p>QA REG WF 20 regression email</p>' }] });
const pU = await as('Mahmoud Samy')('POST', '/workflow/rules', { moduleId: MOD.leads, appKey: 'crm', mode: 'Recurring', name: 'QA REG WF 46 by user', trigger: { kind: 'RecordCreated' }, criteria: G('leads', '46'), actions: [{ type: 'FieldUpdate', order: 0, delaySeconds: 0, fieldUpdates: { wf_2: sv('x') } }] });
o.userCreateRule = E(pU).slice(0, 160); if (pU.j?.data?.id) { WS.rules['46 by user'] = pU.j.data.id; saveWS(); ledger('WF rule created by User profile (should not be allowed) ' + pU.j.data.id); }
o.userListRules = (await as('Mahmoud Samy')('GET', '/workflow/rules?per_page=5')).s;
o.userDeact = (await as('Mahmoud Samy')('POST', `/workflow/rules/${WS.rules['05 oncreate']}/deactivate`)).s;
o.ruleStillActive = (await api('GET', '/workflow/rules/' + WS.rules['05 oncreate'])).j?.data?.isActive;
await R('19 formula2', 'tasks', { criteria: G('tasks', '19b'), actions: [FU({ closed_time: sv('2026-12-11T10:00:00Z') })] });
await R('27 webhook', 'leads', { criteria: G('leads', '27'), actions: [FU({ wf_3: 'WF27 control' }), { type: 'Webhook', method: 'Post', url: 'https://webhook.site/09588898-2b47-4ed2-b86c-fe8adc919596', bodyTemplate: '{"case":"QA REG WF 27","id":"${recordId}","owner":"${owner}"}', headers: {}, timeoutSeconds: 10 }] });
await sleep(15000);
const L = {}; const C = async (m, t, x) => { const r = await mk(m, t, x); L[t] = r.id; if (!r.id) o['mk ' + t] = r.s + ' ' + r.err; };
await C('leads', '37'); await C('leads', '33a'); await C('leads', '20');
for (const i of [1, 2, 3]) await C('leads', '38 ' + i);
await sleep(8000);
o.c37 = (await get('leads', L['37'])).rp_2; o.c33v2 = (await get('leads', L['33a'])).action_2;
o.c20control = (await get('leads', L['20'])).wf_3 || null;
o.c38before = await Promise.all([1, 2, 3].map(async i => (await get('leads', L['38 ' + i])).wf_2 || null));
const mu = await api('POST', `/modules/${MOD.leads}/records/mass-update-jobs`, { record_ids: [1, 2, 3].map(i => L['38 ' + i]), data: vals({ company: 'QA REG mass' }) }); o.mass = E(mu).slice(0, 160);
const jid = mu.j?.data?.id || mu.j?.data?.job_id; if (jid) { for (let i = 0; i < 20; i++) { await sleep(3000); const s = await api('GET', `/modules/${MOD.leads}/mass-update-jobs/${jid}`); o.massStatus = s.j?.data?.status; if (/complete|done|fail|succeed/i.test(o.massStatus || '')) break; } }
await sleep(10000);
o.c38after = await Promise.all([1, 2, 3].map(async i => { const v = await get('leads', L['38 ' + i]); return [v.company, v.wf_2 || null]; }));
const hdr = ['First Name', 'Last Name', 'Req'], keys = ['first_name', 'last_name', 'single_line_3_9'];
o.impOn = await imp(MOD.leads, hdr, keys, [['QA REG WF 41 on', 'Reg', 'x']], 'qa-reg-wf41-on', { trigger: true });
o.impOff = await imp(MOD.leads, hdr, keys, [['QA REG WF 41 off', 'Reg', 'x']], 'qa-reg-wf41-off', { trigger: false });
await sleep(10000);
const f41 = await findRecs('leads', 'QA REG WF 41'); o.c41 = f41.map(x => x.f.first_name + ' => ' + (x.f.wf_2 || null) + ' owner ' + (x.f.owner || '').slice(0, 8));
await C('tasks', '19b', { due_date: '2026-12-10T10:00:00Z' }); await C('tasks', '19ctl', { due_date: '2026-12-10T10:00:00Z', closed_time: '2026-12-11T10:00:00Z' }); await C('leads', '27');
await sleep(15000);
const t1 = await get('tasks', L['19b']), t2 = await get('tasks', L['19ctl']);
o.c19 = { wf: { closed: t1.closed_time, days: t1.days_between, hrs: t1.number_of_closed_time, sla: t1.sla_status }, manual: { closed: t2.closed_time, days: t2.days_between, hrs: t2.number_of_closed_time, sla: t2.sla_status } };
o.c27control = (await get('leads', L['27'])).wf_3 || null;
try { const w = await fetch('https://webhook.site/token/09588898-2b47-4ed2-b86c-fe8adc919596/requests?sorting=newest&per_page=5'); const wj = await w.json(); o.c27hook = (wj.data || []).map(x => x.created_at + ' ' + String(x.content).slice(0, 80)); } catch (e) { o.c27hook = 'webhook.site read failed ' + e.message; }
o.L = L; WS.b7 = L; saveWS();
return o;
