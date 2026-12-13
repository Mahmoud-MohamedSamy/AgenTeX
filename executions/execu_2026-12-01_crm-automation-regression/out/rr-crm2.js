eval(fs.readFileSync(RUN + '/out/wf-lib.js', 'utf8'));
const o = {}; const T0 = new Date().toISOString(); let uuid = null;
try { const r = await fetch('https://webhook.site/token', { method: 'POST', headers: { accept: 'application/json', 'content-type': 'application/json' }, body: '{}' }); uuid = (await r.json()).uuid; } catch (e) { o.hookErr = e.message; }
o.hook = !!uuid;
const on = [];
try {
  if (uuid) await mkRule('27b webhook', 'leads', { criteria: G('leads', '27b'), actions: [FU({ wf_3: 'WF27b control' }), { type: 'Webhook', method: 'Post', url: 'https://webhook.site/' + uuid, bodyTemplate: '{"case":"QA REG WF 27b","id":"${recordId}","owner":"${owner}"}', headers: {}, timeoutSeconds: 10 }] });
  else await setActive('27b webhook', true);
  on.push('27b webhook'); await setActive('26 tags', true); on.push('26 tags'); await setActive('26r untag', true); on.push('26r untag');
  await sleep(15000);
  const a = await mk('leads', '27b rr'); const t = await mk('leads', '26 rr');
  await sleep(25000);
  o.W27 = arr((await api('GET', `/workflow/executions?ruleId=${WS.rules['27b webhook']}&take=20`)).j?.data).filter(e => e.recordId === a.id).map(e => (e.dispatches || []).map(d => (d.actionType || d.type) + ':' + d.status + (d.lastError ? ' ' + d.lastError : '')));
  if (uuid) { const w = await fetch(`https://webhook.site/token/${uuid}/requests?per_page=10`, { headers: { accept: 'application/json' } }); o.W27hook = ((await w.json()).data || []).map(x => String(x.content).slice(0, 160)); }
  const v = await get('leads', t.id); o.W26 = { tags: v.tags ?? v._raw?.tags };
  await upd('leads', t.id, { company: 'untag' }); await sleep(10000); const v2 = await get('leads', t.id); o.W26after = v2.tags ?? v2._raw?.tags;
  o.leads = { a: a.id, t: t.id };
} finally { for (const k of on) await setActive(k, false); }
return o;
