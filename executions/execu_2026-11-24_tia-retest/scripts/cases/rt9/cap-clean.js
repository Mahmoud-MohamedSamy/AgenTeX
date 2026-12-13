const l = arr((await api('GET', '/agents/tia/conversations')).j?.data); const today = l.filter(c => String(c.updated_at || c.created_at || '').startsWith('2026-12-10'));
const out = []; for (const c of today) { const m = arr((await api('GET', `/agents/tia/conversations/${c.id}/messages`)).j?.data?.messages || (await api('GET', `/agents/tia/conversations/${c.id}/messages`)).j?.data);
  out.push({ id: c.id, title: c.title, created: c.created_at, n: m.length, mine: m.filter(x => x.role === 'user').map(x => [String(x.created_at).slice(11, 19), String(x.text || x.content).slice(0, 40)]) }); }
console.log(JSON.stringify(out, null, 1));
