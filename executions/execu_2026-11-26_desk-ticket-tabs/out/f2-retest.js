const out = {}; const SA = 'ef8dc91f-1d30-491d-a1fc-9b62b96eca94';
const SET = '/desk/tickets/parent-child/settings';
const base = (await api.O('GET', SET)).j?.data; out.base = short(base);
const st = async id => (await getTicket(id)).status;
const waitS = async (id, want, s = 25) => await waitFor(async () => (await st(id)) === want ? want : null, s) || (await st(id));
out.set = E(await api.O('PUT', SET, { parent_close_behavior: 'block_while_children_open', auto_close_parent: true }));
out.now = short((await api.O('GET', SET)).j?.data);
try {
  const p = (await mkTicket('O', 'QA TT F2 parent', { department: SA })).id, a = (await mkTicket('O', 'QA TT F2 c1', { department: SA })).id, b = (await mkTicket('O', 'QA TT F2 c2', { department: SA })).id;
  ST.F2 = { p, a, b }; saveState();
  out.link = E(await api.O('POST', TK(p) + '/children', { child_ticket_ids: [a, b] }));
  await api.O('POST', TK(a) + '/close', {}); await api.O('POST', TK(b) + '/close', {});
  out['1 parent after both children closed'] = await waitS(p, 'Closed', 30);
  // A: child back to Open through the Status field
  out['A patch child Open'] = E(await api.O('PATCH', `/modules/${T}/records/${a}`, { data: [{ field: 'status', value: enc('Open') }] }));
  out['A child'] = await st(a); out['A parent after 25s'] = await waitS(p, 'Open');
  // reset: close child again -> parent closes
  if (out['A parent after 25s'] === 'Open') await api.O('POST', TK(p) + '/close', { close_children: true }); else await api.O('POST', TK(a) + '/close', {});
  out['reset parent'] = await waitS(p, 'Closed', 30); out['reset children'] = [await st(a), await st(b)];
  // B: Reopen action on the child
  out['B reopen child'] = E(await api.O('POST', TK(b) + '/reopen', {}));
  out['B child'] = await st(b); out['B parent after 25s'] = await waitS(p, 'Open');
  { const h = await history(p); const arr = Array.isArray(h) ? h : (h?.items || h?.data || []); out.history = Array.isArray(arr) ? arr.map(x => x.action).slice(0, 14) : short(h, 300); }
} finally { out.restore = E(await api.O('PUT', SET, { parent_close_behavior: 'none', auto_close_parent: false })); out.restored = short((await api.O('GET', SET)).j?.data); }
return out;
