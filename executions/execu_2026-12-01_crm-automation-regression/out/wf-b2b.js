eval(fs.readFileSync(RUN + '/out/wf-lib.js', 'utf8'));
const e = await api('GET', '/workflow/executions?limit=10', undefined, { 'x-app-key': 'desk' });
const d = arr(e.j?.data).slice(0, 6).map(x => x.evaluatedAt.slice(0, 19) + ' ' + x.outcome + ' disp=' + (x.dispatches || []).map(z => (z.actionType || z.type) + ':' + z.status).join(','));
const c = await api('GET', '/workflow/executions?limit=60'); const cd = arr(c.j?.data).filter(x => (x.dispatches || []).length).slice(0, 4).map(x => x.evaluatedAt.slice(0, 19) + ' disp=' + x.dispatches.map(z => (z.actionType || z.type) + ':' + z.status).join(','));
return { desk: d, crmLastWithDispatch: cd, custom: (await findRecs('custom', 'QA REG WF')).map(x => x.f.name) };
