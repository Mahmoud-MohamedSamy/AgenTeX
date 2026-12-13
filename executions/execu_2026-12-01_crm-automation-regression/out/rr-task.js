eval(fs.readFileSync(RUN + '/out/wf-lib.js', 'utf8'));
const lead = WS.rr['R1 rr'];
const r = await api('GET', `/modules/${MOD.tasks}/records?take=100&sort_by=created_at&sort_dir=desc`); const it = arr(r.j?.data).filter(x => JSON.stringify(x.data).includes('QA REG WF R1'));
const tasks = it.map(x => { const f = flat(x.data); return { id: x.id.slice(0, 8), subject: f.subject, related_to: f.related_to, related_record_id: f.related_record_id, owner: f.owner?.slice(0, 8), created: x.created_at }; });
const rule = (await api('GET', '/workflow/rules/' + WS.rules['R1 recheck'])).j?.data; const ta = rule.actions.find(a => a.type === 'Task');
return { lead, tasks, taskAction: Object.fromEntries(Object.entries(ta).filter(([k, v]) => v !== null && k.startsWith('task'))), crmTasksTotal: r.j?.meta?.total_count };
