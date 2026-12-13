eval(fs.readFileSync(RUN + '/out/ar-h.js', 'utf8'));
const own = r => r ? (r.owner === undefined ? 'EMPTY' : who(r.owner)) : 'NOT FOUND';
const S = AR.rr; const o = {};
const names = [`QA REG AR rr${S} P3 off`, `QA REG AR P7 rr${S} miss`, `QA REG AR rr${S} deleted`, `QA REG AR UI01b fu rr${S}`, `QA REG AR P14 rr${S} o1`, `QA REG AR P14 rr${S} o2`, `QA REG AR UI01b web rr${S}`];
const found = {};
for (let p = 1; p <= 2; p++) { const it = arr((await api('GET', `/modules/${L}/records?page=${p}`)).j?.data); for (const x of it) { const f = flat(x.data); if (names.includes(f.first_name)) found[f.first_name] = { id: x.id, owner: own(f), src: x.source }; } }
o.leads = found; AR.rrIds = Object.fromEntries(Object.entries(found).map(([k, v]) => [k, v.id])); saveAR();
const tasks = []; const it = arr((await api('GET', `/modules/${T}/records?page=1`)).j?.data); for (const x of it) { const f = flat(x.data); if (new RegExp('QA REG AR follow-up for QA REG AR UI01b (fu|web) rr' + S).test(f.subject || '')) tasks.push({ s: f.subject, owner: who(f.owner), rel: f.related_to, at: x.created_at }); }
o.tasks = tasks;
for (const k of ['UI01b', 'P7', 'P14', 'P3']) { const r = await api('GET', `/workflow/executions?assignmentRuleId=${AR[k]}&take=4`); o['ex_' + k] = arr(r.j?.data).map(x => `${x.evaluatedAt?.slice(5, 19)} ${x.outcome} ${x.recordId?.slice(0, 8)}`); }
const any = arr((await api('GET', `/workflow/executions?take=3&sort_by=evaluated_at&sort_order=desc`)).j?.data); o.newestAny = any.map(x => x.evaluatedAt?.slice(0, 19));
if (process.env.OFF === '1') { for (const k of ['P7', 'UI01b', 'P14']) o['off' + k] = await setActive(AR[k], false); o.stillActive = arr((await api('GET', '/workflow/assignment-rules?limit=200')).j?.data).filter(r => /^QA REG AR/.test(r.name) && r.isActive).map(r => r.name); }
return o;
