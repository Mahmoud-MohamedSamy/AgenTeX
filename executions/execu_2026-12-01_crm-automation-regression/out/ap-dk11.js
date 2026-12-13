eval(fs.readFileSync(RUN + '/out/aplib.js', 'utf8'));
const D = { 'x-app-key': 'desk' }; const T = '88e8ea44-1658-4df3-9930-d0902b91073d'; const da = (m, p, b) => api(m, p, b, D); const o = {};
o.off = E(await da('POST', `/workflow/rules/${SA.dk2.wfDesk}/deactivate`, {})); o.activeNow = (await da('GET', `/workflow/rules/${SA.dk2.wfDesk}`)).j?.data?.isActive;
const t6 = SA.dk2.f6ticket;
const done = await waitFor(async () => { const e = arr((await da('GET', '/workflow/executions?limit=30&app_key=desk')).j?.data).find(x => JSON.stringify(x).includes(t6)); const a = e && (e.actions || [])[0]; return a && a.status !== 'Pending' ? { status: a.status, err: a.lastError || a.error, target: a.target, result: a.resultRecordId || a.result } : null; }, 150, 5000);
o.dispatch = done ? short(done, 300) : 'still Pending after 150s';
const actr = await da('GET', `/desk/tickets/${t6}/activity`); o.activityRaw = short(actr.j?.data, 500);
const mods = arr((await da('GET', '/modules?limit=200')).j?.data); o.mods = mods.map(m => m.key).join(',');
return o;
