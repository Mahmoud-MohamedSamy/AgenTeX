const L = fs.readFileSync(RUN + '/out/rt11-convs.txt', 'utf8').split('\n').map(l => l.trim().split(' ')).filter(x => x[2] && x[1] === PAGEAPP);
const cids = [...new Set(L.map(x => x[2]))]; const res = {};
for (const id of cids) { const d = await api('DELETE', `/agents/tia/conversations/${id}`); const g = await api('GET', `/agents/tia/conversations/${id}/messages`); res[id.slice(0, 8)] = d.s + '/' + g.s; }
const acts = (await api('GET', '/agents/tia/actions?status=pending&limit=50')); console.log(JSON.stringify({ n: cids.length, res, pending: acts.s + ' ' + arr(acts.j?.data).length }, null, 1));
