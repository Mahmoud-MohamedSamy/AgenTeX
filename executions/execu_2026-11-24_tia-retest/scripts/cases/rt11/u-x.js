// Cross-app: from PAGEAPP's panel, ask about the user's data in the other apps. Ground truth read as the same user.
const me = (await api('GET', '/iam/me')).j?.data; const myId = me?.id || me?.user?.id || me?.userId; const myName = me?.display_name || me?.displayName || me?.name;
const owned = async (mod, fields) => { let n = 0, tot = 0; for (let p = 1; p <= 30; p++) { const r = await api('GET', `/modules/${mod}/records?limit=100&page=${p}`); const a = arr(r.j?.data); tot += a.length; n += a.filter(x => fields.some(f => JSON.stringify(val(x, f) || '').includes(myId))).length; if (a.length < 100) break; } return { mine: n, seen: tot }; };
const truth = async () => { const t = {}; try { t.deskTicketsMine = await owned(M.tickets, ['owner', 'assignee', 'ticket_owner']); } catch (e) { t.deskErr = String(e).slice(0, 80); }
  try { t.leadsMine = await owned(M.leads, ['owner', 'lead_owner']); } catch (e) { t.leadErr = String(e).slice(0, 80); }
  for (const p of ['/salesiq/conversations?page=1&page_size=100&assigned_to=me', '/salesiq/conversations?page=1&page_size=100']) { const r = await api('GET', p); const a = arr(r.j?.data); t['chats ' + p.split('?')[1]] = { s: r.s, n: a.length, mine: a.filter(c => JSON.stringify(c).includes(myId)).length, total: r.j?.meta?.total ?? r.j?.data?.total }; }
  t.me = myName; return t; };
const Q = { crm: [['x-crm-desk', 'How many Desk tickets are assigned to me, and how many of them are open?'], ['x-crm-omni', 'How many Omnichannel chats are assigned to me right now?'], ['x-crm-all', 'Give me one summary: my open leads in CRM, my open tickets in Desk and my chats in Omnichannel.']],
  desk: [['x-desk-crm', 'How many leads do I own in CRM?'], ['x-desk-omni', 'How many Omnichannel chats are assigned to me?']],
  salesiq: [['x-omni-desk', 'How many Desk tickets are assigned to me?'], ['x-omni-crm', 'How many leads do I own in CRM?']] }[PAGEAPP] || [];
const T = await truth(); const steps = Q.map(([t, m], i) => ({ t: t, m, pre: i === 0 ? async () => T : undefined }));
return await runSteps(steps);
