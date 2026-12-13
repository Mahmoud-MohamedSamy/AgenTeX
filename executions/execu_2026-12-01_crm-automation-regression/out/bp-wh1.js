eval(fs.readFileSync(RUN + '/out/bp-h.js', 'utf8'));
const o = {}; const id05 = SB.bps['QA REG BP 05 Leads runtime'].id; const URL_ = 'https://webhook.site/' + SB.whUuid;
const g = (await api('GET', `/modules/${LEADS}/blueprints/${id05}`)).j?.data; const def = g.definition;
const t0 = def.transitions.find(t => t.id === 't0'); t0.after.actions = t0.after.actions.map(a => a.kind === 'webhook' ? { ...a, url: URL_ } : a);
o.draft = E(await api('PUT', `/modules/${LEADS}/blueprints/${id05}/draft`, { definition: def, revision: g.revision })).slice(0, 200); o.pub = E(await api('POST', `/modules/${LEADS}/blueprints/${id05}/publish`, {})).slice(0, 200); const gp = (await api('GET', `/modules/${LEADS}/blueprints/${id05}`)).j?.data; o.on = E(await api('PUT', `/modules/${LEADS}/blueprints/${id05}`, { isActive: true, definition: gp.definition, revision: gp.revision })); o.urlNow = (gp.definition.transitions.find(t => t.id === 't0').after.actions.find(a => a.kind === 'webhook') || {}).url?.endsWith(SB.whUuid);
const g2 = (await api('GET', `/modules/${LEADS}/blueprints/${id05}`)).j?.data; o.hasDraft = g2.hasDraft; o.active = g2.isActive;

const lead = (await mk(LEADS, 'QA REG BP 05 wh3', { first_name: 'QA REG BP 05 wh3', last_name: 'Lead', single_line_3_9: 'x', lead_source: 'chat' }, L_STD, 'Mahmoud Samy')).id; SB.l05wh = lead; saveSB(); await sleep(4000);
o.run = await run(LEADS, lead, 't0', { email: 'qa.reg.bp05wh@qa.test' }, 'Mahmoud Mohamed');
let hits = []; for (let i = 0; i < 12; i++) { await sleep(5000); const r = await fetch('https://webhook.site/token/' + SB.whUuid + '/requests?sorting=newest', { headers: { accept: 'application/json' } }); const j = await r.json().catch(() => ({})); hits = (j.data || []).filter(x => !/control/.test(String(x.content))); if (hits.length) break; }
o.webhookHits = hits.length; if (hits[0]) o.first = { method: hits[0].method, at: hits[0].created_at, body: String(hits[0].content || '').slice(0, 300), ua: hits[0].user_agent };
const r = await rec(LEADS, lead); o.lead = { ls: r.lead_source, desc: r.description };
const g3 = (await api('GET', `/modules/${LEADS}/blueprints/${id05}`)).j?.data; o.off = E(await api('PUT', `/modules/${LEADS}/blueprints/${id05}`, { isActive: false, definition: g3.definition, revision: g3.revision }));
return o;
