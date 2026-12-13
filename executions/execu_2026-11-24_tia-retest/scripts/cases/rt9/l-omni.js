const o = {}; const C = [];
const l = await api('GET', '/salesiq/conversations?page=1&page_size=50&per_page=50'); const list = arr(l.j?.data);
const pick = st => list.find(c => String(c.status).toLowerCase() === st); const open = pick('open') || list[0]; const missed = pick('missed') || list[1];
for (const [k, c] of [['open', open], ['missed', missed]]) { if (!c) continue; const vis = c.visitor_name || c.visitorName || c.visitor?.name;
  const x = await q9('3365-' + k, 'Summarise this conversation: who is the visitor and what is the status?', null, { page: { app: 'salesiq', route: `/chats/${c.id}`, conversation_id: c.id } }); C.push(x.conv); o[k] = { visitor: vis, status: c.status, text: x.text.slice(0, 300) }; }
fs.appendFileSync(RUN + '/out/rt9-convs.txt', C.filter(Boolean).map(c => process.env.WHO + ' salesiq ' + c).join('\n') + '\n'); return o;
