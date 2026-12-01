eval(fs.readFileSync(RUN + '/out/rp-h.js', 'utf8').replace(/^const /gm, 'var '));
const o = {};
for (const [k, id] of Object.entries(RS.leads)) { const r = await api('GET', `/modules/${LEADS}/records/${id}`); o[k] = { s: r.s, cs: r.j?.data?.compliance_state, src: r.j?.data?.source, lay: r.j?.data?.created_with_layout_id === LRP, st: (await rstate(id)).cycles }; }
const q = await as('Mahmoud Mohamed')('GET', '/workflow/reviews/queue?take=50'); o.queueA = { s: q.s, n: arr(q.j?.data).length, items: arr(q.j?.data).slice(0, 5).map(x => short(x, 200)) };
const me = await as('Mahmoud Mohamed')('GET', '/workflow/reviews/me?take=50'); o.meA = { s: me.s, n: arr(me.j?.data).length };
const oq = await api('GET', `/workflow/reviews/queue?processId=${PL}&take=50`); o.queueO = { s: oq.s, n: arr(oq.j?.data).length, first: short(arr(oq.j?.data)[0], 300) };
return o;
