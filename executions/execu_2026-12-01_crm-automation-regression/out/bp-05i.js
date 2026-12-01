eval(fs.readFileSync(RUN + '/out/bp-h.js', 'utf8'));
const o = {};
const tl = arr((await api('GET', `/modules/${TASKS}/records?limit=50&sort_by=created_at&sort_dir=desc`)).j?.data).map(x => ({ id: x.id, d: flat(x.data) })).filter(x => /QA REG BP 05/.test(x.d.subject || x.d.name || ''));
o.tasks = tl.map(x => x.id + ' ' + x.d.subject + ' owner ' + x.d.owner);
for (const who of ['Mahmoud Samy', 'Mahmoud Mohamed']) { for (const p of ['/notifications?limit=10', '/notifications/me?limit=10', '/me/notifications?limit=10']) { const r = await as(who)('GET', p); if (r.s === 200) { o['notif ' + who] = p + ' ' + short(arr(r.j?.data).slice(0, 5).map(n => (n.title || n.subject || '') + ' @' + (n.createdAt || n.created_at)), 500); break; } else o['notif ' + who + p] = r.s; } }
const tlr = await api('GET', `/modules/${LEADS}/records/${SB.l05a}/timeline?limit=30`); o.timeline = tlr.s + ' ' + short(arr(tlr.j?.data).map(e => (e.type || e.kind || e.eventType) + ':' + (e.title || e.summary || e.message || '').slice(0, 60)), 1200);
const ex = await api('GET', `/workflow/executions?recordId=${SB.l05a}&limit=20`); o.exec = ex.s + ' ' + short(arr(ex.j?.data).map(e => (e.triggerKind || e.kind) + ':' + e.outcome), 400);
return o;
