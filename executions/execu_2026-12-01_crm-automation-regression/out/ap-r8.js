eval(fs.readFileSync(RUN + '/out/aplib.js', 'utf8')); const o = { now: new Date().toISOString() };
for (const k of ['2dec_ap08', '2dec_ap09u']) { const id = SA.records[k]; const s = await st(LEADS, id); o[k] = (await rec(LEADS, id)).approval_status + ' / ' + s.state + ' ' + String(s.instanceId).slice(0, 8); }
o.queueNewest = arr((await api('GET', '/workflow/approvals/queue?limit=3')).j?.data).map(x => x.submittedAt)[0];
o.execNewest = arr((await api('GET', '/workflow/executions?limit=3&sort=-evaluatedAt')).j?.data).map(x => (x.evaluatedAt || x.evaluated_at) + ' ' + x.triggerKind);
return o;
