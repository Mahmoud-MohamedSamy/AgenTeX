const r = await fetch('https://webhook.site/token', { method: 'POST', headers: { 'content-type': 'application/json', accept: 'application/json' }, body: JSON.stringify({ default_status: 200, default_content: 'ok', expiry: false }) });
const j = await r.json().catch(() => ({})); const SBf = RUN + '/out/state-BP.json'; const SB = JSON.parse(fs.readFileSync(SBf, 'utf8')); SB.whUuid = j.uuid; fs.writeFileSync(SBf, JSON.stringify(SB, null, 1));
return { s: r.status, uuid: j.uuid ? j.uuid.slice(0, 8) + '…' : null };
