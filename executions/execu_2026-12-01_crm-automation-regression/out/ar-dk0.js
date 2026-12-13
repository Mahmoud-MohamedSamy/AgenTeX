eval(fs.readFileSync(RUN + '/out/ar-h.js', 'utf8'));
const own = r => r ? (r.owner === undefined ? 'EMPTY' : who(r.owner)) : 'NOT FOUND';
const o = {};
// leads whose name starts with these prefixes, newest first (page 1..6)
const want = [/^QA REG AR P3 rt\d+ off$/, /^QA REG AR P7 rt\d+ miss$/, /^QA REG AR UI01b fu/, /^QA REG AR P4 imp$/, /^QA REG AR P7 miss$/, /^QA REG AR P8 imp$/, /^QA REG AR UI01 deleted imp$/, /^QA REG AR P6 bulk 0(85|78|38)$/];
const found = [];
for (let p = 1; p <= 8; p++) { const it = arr((await api('GET', `/modules/${L}/records?page=${p}`)).j?.data); for (const x of it) { const f = flat(x.data); const n = f.first_name || ''; if (want.some(r => r.test(n))) found.push({ n, id: x.id.slice(0, 8), owner: own(f), modified: x.last_modified_at?.slice(0, 16), by: x.last_modified_by_name || who(x.last_modified_by) }); } if (it.length < 100) break; }
o.leads = found;
const tasks = []; for (let p = 1; p <= 4; p++) { const it = arr((await api('GET', `/modules/${T}/records?page=${p}`)).j?.data); for (const x of it) { const f = flat(x.data); if (/QA REG AR follow-up/.test(f.subject || f.name || '')) tasks.push({ id: x.id.slice(0, 8), s: f.subject || f.name, owner: who(f.owner), created: x.created_at }); } if (it.length < 100) break; }
o.tasks = tasks;
for (const k of ['UI01b', 'P7', 'P3']) { const r = await api('GET', `/workflow/executions?assignmentRuleId=${AR[k]}&take=20`); o['ex_' + k] = r.s + ' ' + arr(r.j?.data).map(x => `${x.evaluatedAt?.slice(5, 16)} ${x.outcome} ${x.recordId?.slice(0, 8)} disp=${(x.dispatches || []).length}`).slice(0, 8).join(' | '); }
return o;
