eval(fs.readFileSync(RUN + '/out/ar-h.js', 'utf8'));
const o = {};
for (const id of ['2a589d33-5fd5-410a-9200-251cde6a55fc', 'ee090f3b-2d37-473f-9bc1-bb24e94dedb4', '80c6175f-fd58-4f5f-98ed-fa20236596df']) { const r = await api('GET', `/modules/${L}/records/${id}`); const f = flat(r.j?.data?.data); o[id.slice(0, 8)] = { owner: f.owner === undefined ? 'UNDEF' : who(f.owner), src: r.j?.data?.source, created_by: who(r.j?.data?.created_by), keysOwner: Object.keys(f).filter(k => /owner/.test(k)) }; }
const ex = await api('GET', '/workflow/executions?limit=30');
o.recentEx = arr(ex.j?.data).slice(0, 12).map(x => `${x.evaluatedAt?.slice(11, 19)} ${x.originName} ar=${x.assignmentRuleId ? x.assignmentRuleId.slice(0, 8) : '-'} rec=${x.recordId?.slice(0, 8)} ${x.outcome} ${x.triggerKind}`);
o.exParamCheck = arr((await api('GET', '/workflow/executions?assignmentRuleId=' + AR.P1 + '&limit=20')).j?.data).map(x => `${x.recordId?.slice(0, 8)} ${x.outcome} ${short(x.details, 200)}`);
return o;
