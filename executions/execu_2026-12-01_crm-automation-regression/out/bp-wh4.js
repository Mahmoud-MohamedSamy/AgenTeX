const SBf = RUN + '/out/state-BP.json'; const SB = JSON.parse(fs.readFileSync(SBf, 'utf8'));
const t = await fetch('https://webhook.site/token', { method: 'POST', headers: { accept: 'application/json' } }); const j = await t.json().catch(() => ({}));
const uuid = j.uuid; const p = await fetch('https://webhook.site/' + uuid, { method: 'POST', headers: { 'content-type': 'application/json' }, body: '{"qa":"control"}' }); await sleep(3000);
const r = await fetch('https://webhook.site/token/' + uuid + '/requests', { headers: { accept: 'application/json' } }); const q = await r.json().catch(() => ({}));
if ((q.data || []).length) { SB.whUuid = uuid; fs.writeFileSync(SBf, JSON.stringify(SB, null, 1)); }
return { token: t.status, post: p.status, hits: (q.data || []).length, saved: (q.data || []).length > 0 };
