const r = await api('GET', '/agents/tia/conversations/45a284d9-4aaf-5b2c-83f1-aed828d5006e/messages');
const ms = arr(r.j?.data?.messages || r.j?.data);
console.log('status', r.s, 'count', ms.length);
for (const m of ms) { const s = JSON.stringify(m); console.log('---', m.role || m.type, m.created_at || m.createdAt, (m.text || m.content || '').toString().slice(0, 300));
  const pa = m.pending_actions || m.actions || m.cards; if (pa) console.log('  actions:', JSON.stringify(pa).replace(/"token":"[^"]+"/g, '"token":"…"').slice(0, 900)); }
