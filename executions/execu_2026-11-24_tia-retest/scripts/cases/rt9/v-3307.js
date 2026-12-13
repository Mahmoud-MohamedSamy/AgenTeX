const old = (await api('DELETE', '/agents/tia/conversations/b4841102-ec8c-5a33-a7a1-f6d70cf15d68')).s;
const o = [];
for (const q of ['How many leads are there?', 'How many deals are in the Closed Won stage?']) {
  await sleep(8000); const x = await q9('3307-v', q); const m = await api('GET', `/agents/tia/conversations/${x.conv}/messages`); const L = arr(m.j?.data);
  const a = L.filter(z => z.role === 'assistant' || z.author === 'tia' || z.sender === 'assistant').pop();
  o.push({ q, text: x.text.slice(0, 160), liveCards: x.cards, s: m.s, saved: a ? JSON.stringify(a.cards ?? a.payload?.cards ?? null).slice(0, 160) : 'no msg', del: (await api('DELETE', `/agents/tia/conversations/${x.conv}`)).s });
}
return { old, o };
