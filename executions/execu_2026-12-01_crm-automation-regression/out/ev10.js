const r = await api('GET', '/workflow/rules/bd422253-b670-4da6-a55a-6d6167111819');
const d = r.j?.data || r.j; const a = (d.actions || [])[0] || {};
const ap = JSON.parse(fs.readFileSync(RUN + '/out/state-AP.json', 'utf8'));
return { rule: { status: r.s, name: d.name, isActive: d.isActive, createdAt: d.createdAt, action: { type: a.type, taskTitle: a.taskTitle, taskStatus: a.taskStatus } }, apKeys: Object.keys(ap).filter(k => /10pm|04/.test(k)).map(k => k + '=' + JSON.stringify(ap[k]).slice(0, 80)) };
