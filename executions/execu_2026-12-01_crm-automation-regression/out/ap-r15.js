eval(fs.readFileSync(RUN + '/out/aplib.js', 'utf8')); const o = {};
const t = SA.records['2dec_ap26']; const s = await st(TASKS, t); o.ap26 = { status: (await rec(TASKS, t)).approval_status, state: s.state, inst: s.instanceId };
o.tasksActive = (await getP(SA.TASKS)).isActive;
o.execNewest = arr((await api('GET', '/workflow/executions?limit=1&sort=-evaluatedAt')).j?.data).map(x => (x.evaluatedAt || x.evaluated_at) + ' ' + x.triggerKind)[0];
o.queueNewest = arr((await api('GET', '/workflow/approvals/queue?limit=1')).j?.data).map(x => x.submittedAt)[0];
const a = SA.records['2dec_ap17api']; o.ap17_apiStatus = (await rec(LEADS, a)).approval_status + ' desc ' + (await rec(LEADS, a)).description;
o.ap17_tasks = arr((await api('GET', `/modules/${TASKS}/records?limit=40&sort_by=created_at&sort_dir=desc`)).j?.data).filter(x => /QA REG AP 17 final task/.test(JSON.stringify(x.data))).map(x => x.created_at.slice(11, 19) + ' for ' + String(flat(x.data).description).slice(0, 8));
o.ids = { r05: SA.records['2dec_ap05'].slice(0, 8), r09: SA.records['2dec_ap09'].slice(0, 8), r14: SA.records['2dec_ap14'].slice(0, 8), a17: a.slice(0, 8), r20: SA.records.ap04_10pm.slice(0, 8), r21: SA.records.ap04_recheck.slice(0, 8) };
return o;
