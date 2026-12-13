eval(fs.readFileSync(RUN + '/out/bp-h.js', 'utf8'));
const g = (await api('GET', `/modules/${LEADS}/blueprints/${SB.bps['QA REG BP 05 Leads runtime'].id}`)).j?.data;
const wh = g.definition.transitions.find(t => t.id === 't0').after.actions.find(a => a.kind === 'webhook');
const r = await fetch('https://webhook.site/token/' + SB.whUuid + '/requests?sorting=newest', { headers: { accept: 'application/json' } }); const j = await r.json().catch(() => ({}));
const v = arr((await api('GET', `/modules/${LEADS}/blueprints/${g.id}/versions`)).j?.data).map(x => x.version + (x.isPublished ? 'P' : 'D'));
return { urlMatches: wh?.url?.endsWith(SB.whUuid), verb: wh?.verb, hits: (j.data || []).length, total: j.total, versions: v, now: new Date().toISOString() };
