eval(fs.readFileSync(RUN + '/out/rp-h.js', 'utf8').replace(/^const /gm, 'var '));
const o = {};
const q = await api('GET', `/workflow/reviews/queue?processId=${PL}&take=100`); o.q = { s: q.s, n: arr(q.j?.data).length, items: arr(q.j?.data).map(x => `${x.recordLabel} ${x.status} ${x.entryChannel} ${x.recordId.slice(0, 8)} req ${x.id.slice(0, 8)}`) };
const qa = await as('Mahmoud Mohamed')('GET', `/workflow/reviews/queue?take=100`); o.qa = arr(qa.j?.data).filter(x => /QA REG/.test(x.recordLabel || '')).map(x => `${x.recordLabel} ${x.status}`);
const qall = await api('GET', `/workflow/reviews/queue?take=200&status=all`); o.qall = arr(qall.j?.data).filter(x => /QA REG/.test(x.recordLabel || '')).length;
for (const [k, id] of Object.entries(RS.leads)) { const r = await as('Mahmoud Samy')('PATCH', `/modules/${LEADS}/records/${id}`, { data: vals({ single_line_3_9: 'QA REG e' }) }); o['edit ' + k] = E(r).slice(0, 120); }
const raw = await api('GET', `/modules/${LEADS}/records/${RS.leads.r05s2}`); o.rawKeys = short(Object.fromEntries(Object.entries(raw.j?.data || {}).filter(([k]) => !['data', 'field_meta'].includes(k))), 600);
return o;
