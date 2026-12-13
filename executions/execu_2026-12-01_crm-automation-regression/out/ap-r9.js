eval(fs.readFileSync(RUN + '/out/aplib.js', 'utf8'));
const t0 = Date.now(); const id = SA.records['2dec_ap08'];
const s = await waitInst(LEADS, id, 480);
const ex = arr((await api('GET', '/workflow/executions?limit=1&sort=-evaluatedAt')).j?.data).map(x => (x.evaluatedAt || x.evaluated_at) + ' ' + x.triggerKind)[0];
return { waitedSec: Math.round((Date.now() - t0) / 1000), inst: s ? s.instanceId.slice(0, 8) : null, now: new Date().toISOString(), execNewest: ex, u: (await st(LEADS, SA.records['2dec_ap09u'])).state };
