eval(fs.readFileSync(RUN + '/out/ar-h.js', 'utf8'));
const f = (await findByName(L, 'QA REG AR UI01b web dk', 2))[0];
const r = f ? await api('GET', `/modules/${L}/records/${f.id}`) : null;
const subs = await api('GET', `/web-forms/${AR.form}/submissions?limit=5`);
return { lead: f ? { id: f.id.slice(0, 8), owner: f.owner === undefined ? 'EMPTY' : who(f.owner), src: r.j?.data?.source } : 'NOT FOUND', subs: subs.s + ' ' + short(arr(subs.j?.data).map(s => ({ st: s.status, at: s.created_at, rec: s.record_id })), 400) };
