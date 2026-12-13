eval(fs.readFileSync(RUN + '/out/bp-h.js', 'utf8'));
const o = {};
const all = arr((await api('GET', `/modules/${LEADS}/blueprints?includeInactive=true`)).j?.data); const u36 = all.find(x => x.definition.name === 'QA REG BP 36 by user');
if (u36) { SB.bps['QA REG BP 36 by user'] = { id: u36.id, M: LEADS }; saveSB(); ledger('blueprint QA REG BP 36 by user ' + u36.id + ' created by Mahmoud Samy (BP-36 test), inactive'); o.u36 = u36.id + ' active=' + u36.isActive; }
const id = SB.l05a;
for (const p of [`/emails?record_id=${id}`, `/modules/${LEADS}/records/${id}/emails`, `/email/messages?recordId=${id}`, `/mail/outbox?limit=5`, `/workflow/webhook-deliveries?limit=5`, `/workflow/webhooks/deliveries?limit=5`, `/workflow/deliveries?limit=5`, `/modules/${LEADS}/records/${id}/activity?limit=20`, `/modules/${LEADS}/records/${id}/history?limit=20`, `/audit/records/${LEADS}/${id}?limit=20`]) { const r = await api('GET', p); o[p.split('?')[0].replace(id, '{id}').replace(LEADS, '{M}')] = r.s + (r.s === 200 ? ' ' + short(arr(r.j?.data).slice(0, 6).map(x => x.subject || x.type || x.action || x.eventType || x.url || x.title || Object.keys(x).slice(0, 4).join('/')), 400) : ''); }
return o;
