eval(fs.readFileSync(RUN + '/out/bp-h.js', 'utf8'));
const o = {}; const U_ = 'Mahmoud Samy'; const id = SB['wf_QA REG BP 20 WF send back'];
const cur = (await api('GET', '/workflow/rules/' + id)).j?.data;
cur.actions[0].fieldUpdates = { lead_source: { kind: 'string', stringValue: 'chat' }, title: { kind: 'string', stringValue: 'QA REG BP20 WF ran' } };
o.patch = E(await api('PATCH', '/workflow/rules/' + id, cur)).slice(0, 200);
o.edit = await upd(LEADS, SB.l20, { description: 'QA REG BP20 trigger edit 2' }, U_);
let r; for (let i = 0; i < 8; i++) { await sleep(3000); r = await rec(LEADS, SB.l20); if (r.title) break; }
o.after = { ls: r.lead_source, title: r.title, bp: (await bps(LEADS, SB.l20, U_)).d?.states?.[0]?.activeStates };
return o;
