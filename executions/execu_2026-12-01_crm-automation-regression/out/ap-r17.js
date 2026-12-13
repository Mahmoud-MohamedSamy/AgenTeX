eval(fs.readFileSync(RUN + '/out/aplib.js', 'utf8')); const o = {};
o.tasksOff = E(await api('PATCH', `/workflow/approval-processes/${SA.TASKS}/active`, { isActive: false }));
const tk = await fetch('https://webhook.site/token', { method: 'POST', headers: { 'content-type': 'application/json' }, body: '{}' }).then(r => r.json()).catch(e => ({ err: String(e) })); o.tok = tk.uuid ? tk.uuid.slice(0, 8) : tk;
if (!tk.uuid) return o;
const url = 'https://webhook.site/' + tk.uuid;
const lv0 = (await getP(SA.L1)).rules[0];
await putP(SA.L1, b => { b.rules[0].finalActions = [...lv0.finalActions.filter(a => a.type !== 'Webhook'), { type: 'Webhook', order: 2, delaySeconds: 0, url, method: 'POST', bodyTemplate: '{"rec":"${recordId}","owner":"${owner}","name":"${first_name}"}', headers: { 'content-type': 'application/json' }, timeoutSeconds: 10 }]; });
const r = await mkRec(U, LEADS, { first_name: 'QA REG AP 19 webhook' }, 'ap19'); const s = await waitInst(LEADS, r, 150); o.inst = s ? s.instanceId.slice(0, 8) : 'none';
if (s) { o.approve = E(await act(A, s.instanceId, 'approve', { comment: 'webhook 19' }));
  const got = await waitFor(async () => { const j = await fetch(`https://webhook.site/token/${tk.uuid}/requests?sorting=newest`).then(r => r.json()).catch(() => null); return j && j.data && j.data.length ? j.data : null; }, 150, 5000);
  o.webhook = got ? got.slice(0, 2).map(x => x.created_at + ' ' + x.method + ' ' + String(x.content).slice(0, 200) + ' sig ' + Object.keys(x.headers || {}).filter(h => /sig|hmac/i.test(h)).join(',')) : 'nothing received in 150s'; }
await putP(SA.L1, b => { b.rules[0].finalActions = lv0.finalActions.filter(a => a.type !== 'Webhook'); });
const n = await U('GET', '/notifications?limit=20'); o.ap29_U = arr(n.j?.data?.items || n.j?.data).filter(x => /QA REG AP/.test(JSON.stringify(x))).slice(0, 5).map(x => (x.createdAt || x.created_at).slice(11, 19) + ' ' + (x.title || x.message));
return o;
