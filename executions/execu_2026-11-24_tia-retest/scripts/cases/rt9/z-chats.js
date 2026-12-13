const raw = fs.readFileSync(raw9, 'utf8').trim().split('\n').map(l => JSON.parse(l)).filter(x => x.who === process.env.WHO).map(x => x.conv);
const extra = fs.readFileSync(RUN + '/out/rt9-convs.txt', 'utf8').split('\n').filter(l => l.startsWith(process.env.WHO + ' ')).map(l => l.split(' ').pop());
const cids = [...new Set([...raw, ...extra])].filter(x => x && x !== 'undefined' && x !== 'null'); const s = {};
for (const id of cids) { const r = await api('DELETE', `/agents/tia/conversations/${id}`); s[r.s] = (s[r.s] || 0) + 1; }
// leftover today's chats with test titles
const L = arr((await api('GET', '/agents/tia/conversations?limit=100')).j?.data).filter(c => (c.created_at || c.updated_at || '') >= '2026-12-09T09:50');
ledger(`RT9 chats deleted ${process.env.WHO}: ${JSON.stringify(s)}; today's left ${L.length}`); return { n: cids.length, s, leftToday: L.map(c => c.title).slice(0, 10) };
