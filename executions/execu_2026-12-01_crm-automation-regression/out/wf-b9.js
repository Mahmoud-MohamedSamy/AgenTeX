eval(fs.readFileSync(RUN + '/out/wf-lib.js', 'utf8'));
const o = {}; const U = as('Mahmoud Samy');
const pm = await U('GET', '/iam/me/permissions'); const perms = JSON.stringify(pm.j?.data || '');
o.userPerms = pm.s + ' workflow-related: ' + (perms.match(/"[^"]*workflow[^"]*"/g) || []).slice(0, 15).join(' ') + ' | settings: ' + (perms.match(/"[^"]*(settings|setup|admin)[^"]*"/g) || []).slice(0, 8).join(' ');
const users = arr((await api('GET', '/iam/users?app_key=crm&limit=200')).j?.data); o.userProfile = users.find(x => x.userId === ST.users.U)?.profileNames;
o.userEditRule = E(await U('PATCH', '/workflow/rules/' + WS.rules['46 by user'], { name: 'QA REG WF 46 by user edited' })).slice(0, 100);
o.userDeleteRule = (await U('DELETE', '/workflow/rules/' + WS.rules['46 by user'])).s;
o.reactivate05 = (await api('POST', `/workflow/rules/${WS.rules['05 oncreate']}/activate`)).s;
// reorder with module filter
const lr = await api('GET', `/workflow/rules?moduleId=${MOD.leads}&per_page=200`); const items = arr(lr.j?.data).sort((a, b) => (a.position ?? 0) - (b.position ?? 0)); o.leadRules = items.length + ' meta ' + short(lr.j?.meta, 120);
const ids = items.map(x => x.id); const ia = ids.indexOf(WS.rules['37a']), ib = ids.indexOf(WS.rules['37b']); o.pos = [ia, ib];
if (ia >= 0 && ib >= 0) { [ids[ia], ids[ib]] = [ids[ib], ids[ia]]; o.reorder = E(await api('PUT', '/workflow/rules/reorder', { moduleId: MOD.leads, orderedRuleIds: ids })).slice(0, 150);
  await sleep(10000); const r = await mk('leads', '37'); await sleep(10000); o.c37after = (await get('leads', r.id)).rp_2; }
// formula via status Completed
await mkRule('19 formula3', 'tasks', { criteria: G('tasks', '19d'), actions: [FU({ status: 'Completed' })] });
await sleep(15000);
const a = await mk('tasks', '19d', { due_date: '2026-12-10T10:00:00Z' }); const b = await mk('tasks', '19e', { due_date: '2026-12-10T10:00:00Z', status: 'Completed' });
await sleep(15000);
const t1 = await get('tasks', a.id), t2 = await get('tasks', b.id);
o.c19 = { byWF: { status: t1.status, closed: t1.closed_time, sla: t1.sla_status, hrs: t1.number_of_closed_time }, manual: { status: t2.status, closed: t2.closed_time, sla: t2.sla_status, hrs: t2.number_of_closed_time } };
try { const w = await fetch('https://webhook.site/token/09588898-2b47-4ed2-b86c-fe8adc919596/requests?sorting=newest&per_page=5', { headers: { accept: 'application/json' } }); const wj = await w.json(); o.c27hook = (wj.data || []).map(x => x.created_at + ' ' + String(x.content).slice(0, 90)); } catch (e) { o.c27hook = 'read failed ' + e.message; }
return o;
