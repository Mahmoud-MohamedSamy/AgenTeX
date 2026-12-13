const SB = JSON.parse(fs.readFileSync(RUN + '/out/state-BP.json', 'utf8'));
const p = await fetch('https://webhook.site/' + SB.whUuid, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ qa: 'control from test runner' }) });
await sleep(3000);
const r = await fetch('https://webhook.site/token/' + SB.whUuid + '/requests?sorting=newest', { headers: { accept: 'application/json' } }); const j = await r.json().catch(() => ({}));
return { post: p.status, hits: (j.data || []).length, bodies: (j.data || []).map(x => String(x.content).slice(0, 80)) };
