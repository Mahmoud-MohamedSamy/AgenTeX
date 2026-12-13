const LOG = RUN + '/out/cleanup-crm.log'; const lg = s => fs.appendFileSync(LOG, new Date().toISOString().slice(11, 19) + ' ' + s + '\n');
const C = JSON.parse(fs.readFileSync(RUN + '/out/cl-config.json', 'utf8')); const SOAK = 'ead778b2-3e8e-496a-91eb-8ef605f3d9f9'; const o = {};
const del = async (k, list, path) => { let ok = 0; const bad = []; for (const x of list) { if (x.id === SOAK || /SOAK/.test(x.n)) continue; const r = await api('DELETE', path(x)); if (r.s < 300 || r.s === 404) ok++; else bad.push(x.n + ': ' + E(r).slice(0, 120)); await sleep(150); } o[k] = { ok, bad }; lg(`config ${k}: deleted ${ok}/${list.length}` + (bad.length ? ' failed: ' + bad.join(' | ') : '')); };
await del('rules', C.qa.rules, x => `/workflow/rules/${x.id}`);
await del('actions', C.qa.actions, x => `/workflow/actions/${x.id}`);
await del('assignment', C.qa.assignment, x => `/workflow/assignment-rules/${x.id}`);
await del('review', C.qa.review, x => `/workflow/review-processes/${x.id}`);
await del('approval', C.qa.approval, x => `/workflow/approval-processes/${x.id}`);
// blueprints: ids from ledger + state files, checked one by one on the QA modules
const ids = new Set(); for (const f of [RUN + '/ledger.md', ...fs.readdirSync(RUN + '/out').filter(f => /^state.*\.json$/.test(f)).map(f => RUN + '/out/' + f)]) for (const m of (fs.readFileSync(f, 'utf8').match(/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/g) || [])) ids.add(m);
const mods = arr((await api('GET', '/modules?limit=200')).j?.data).filter(m => ['leads', 'deals', 'tasks', 'qa_reg_custom'].includes(m.key || m.moduleKey || m.apiName));
const bps = []; const candidates = [...ids].filter(id => /blueprint|bp/i.test(fs.readFileSync(RUN + '/ledger.md', 'utf8').split('\n').find(l => l.includes(id)) || 'bp'));
for (const id of candidates) for (const m of mods) { const r = await api('GET', `/modules/${m.id}/blueprints/${id}`); if (r.s === 200) { const n = r.j?.data?.definition?.name || ''; if (/^QA REG/.test(n) && !/SOAK/.test(n)) bps.push({ id, n, mod: m.id, active: r.j?.data?.isActive }); break; } }
lg('blueprints found by id: ' + bps.map(b => b.n + (b.active ? '[ON]' : '')).join(' | '));
await del('blueprints', bps, x => `/modules/${x.mod}/blueprints/${x.id}`);
await del('webform', [{ id: '4129a5c2-4a1f-435d-81be-342ea1406b22', n: 'QA REG AR web form' }], x => `/web-forms/${x.id}`);
fs.writeFileSync(RUN + '/out/cl-config-result.json', JSON.stringify(o, null, 1));
return Object.fromEntries(Object.entries(o).map(([k, v]) => [k, v.ok + (v.bad.length ? ' bad: ' + v.bad.join(' | ').slice(0, 400) : '')]));
