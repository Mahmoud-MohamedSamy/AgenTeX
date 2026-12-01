eval(fs.readFileSync(RUN + '/out/wf-lib.js', 'utf8'));
const id = WS.rules['05 oncreate']; const r = await api('GET', '/workflow/rules/' + id); const d = r.j?.data;
const rec = WS.recs['leads:05 a']; const v = await get('leads', rec);
const e1 = await api('GET', `/workflow/executions?recordId=${rec}`); const e2 = await api('GET', `/workflow/executions?ruleId=${id}`); const e3 = await api('GET', `/workflow/executions?limit=3`);
return { active: d?.isActive, status: d?.status, keys: Object.keys(d || {}).join(','), desc: v.description, fn: v.first_name, e1: e1.s + ' ' + short(e1.j?.data, 300), e2: e2.s + ' ' + short(e2.j?.data, 300), e3: short(arr(e3.j?.data).map(x => Object.keys(x).join(',')).slice(0, 1), 400), e3first: short(arr(e3.j?.data)[0], 500) };
