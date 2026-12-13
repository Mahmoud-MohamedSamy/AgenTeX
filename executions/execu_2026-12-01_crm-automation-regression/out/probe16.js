eval(fs.readFileSync(RUN + '/out/wf-lib.js', 'utf8'));
const o = { start: new Date().toISOString() };
await setActive('R1 recheck', true);
try {
  await sleep(15000);
  const r = await mk('leads', 'R1 live ' + new Date().toISOString().slice(11, 16)); o.id = r.id; const t0 = Date.now();
  for (let i = 0; i < 12; i++) { await sleep(10000); const v = await get('leads', r.id); if (v.owner === ST.users.A) { o.ownerAfterSec = Math.round((Date.now() - t0) / 1000); break; } }
  const rid = WS.rules['R1 recheck'];
  o.exec = arr((await api('GET', `/workflow/executions?ruleId=${rid}&take=3`)).j?.data).map(e => e.evaluatedAt + ' ' + e.recordId?.slice(0, 8) + ' ' + (e.dispatches || []).map(d => d.actionType + ':' + d.status).join(','));
} finally { await setActive('R1 recheck', false); }
return o;
