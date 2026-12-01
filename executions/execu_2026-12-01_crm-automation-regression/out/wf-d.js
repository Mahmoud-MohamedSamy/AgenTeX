eval(fs.readFileSync(RUN + '/out/wf-lib.js', 'utf8'));
const rec = WS.recs['leads:05 b'];
const e = await api('GET', `/workflow/executions?recordId=${rec}`); const e2 = await api('GET', `/workflow/executions?ruleId=${WS.rules['05 oncreate']}`);
const e3 = await api('GET', `/workflow/executions?moduleId=${MOD.leads}&limit=5`);
const e4 = await api('GET', `/workflow/executions?limit=5&sort_dir=desc`);
const e5 = await api('GET', `/workflow/executions?limit=200`); const all = arr(e5.j?.data);
return { byRec: e.s + ' ' + arr(e.j?.data).length, byRule: arr(e2.j?.data).length, byMod: arr(e3.j?.data).map(x => x.evaluatedAt), total: e5.j?.meta || e5.j?.pagination || null, n: all.length, maxAt: all.map(x => x.evaluatedAt).sort().slice(-2), tl: (await api('GET', `/modules/${MOD.leads}/records/${rec}/timeline?limit=20`)).s };
