eval(fs.readFileSync(RUN + '/out/bp-h.js', 'utf8'));
await sleep(10000);
const g = await api('GET', `/modules/${LEADS}/blueprints/558cbedc-9716-4593-bc9a-ba1d36f301d6`);
const all = arr((await api('GET', `/modules/${LEADS}/blueprints?includeInactive=true`)).j?.data).map(x => x.definition.name + (x.deletedAt || x.deleted_at || x.isDeleted ? ' (deleted flag)' : ''));
return { get03: g.s + ' ' + short(g.j?.data && { del: g.j.data.deletedAt ?? g.j.data.deleted_at, active: g.j.data.isActive }, 120), listed: all.filter(n => /QA REG BP 03/.test(n)) };
