eval(fs.readFileSync(RUN + '/out/wf-lib.js', 'utf8'));
const o = {};
let all = []; for (let s = 0; s < 500; s += 100) { const it = arr((await api('GET', `/workflow/rules?moduleId=${MOD.leads}&skip=${s}&take=100`)).j?.data); all = all.concat(it); if (it.length < 100) break; }
const r = all.find(x => x.name === 'QA REG WF 01 screen');
if (r) { WS.rules['01 screen'] = r.id; saveWS(); ledger('WF rule QA REG WF 01 screen (built on screen) ' + r.id);
  o.saved = { active: r.isActive, trigger: r.trigger?.kind, criteria: short(r.criteria || r.conditions?.[0]?.criteria, 200), actions: short((r.actions?.length ? r.actions : r.conditions?.[0]?.actions || []).map(a => a.type + ' ' + JSON.stringify(a.fieldUpdates)), 200), conditions: (r.conditions || []).length };
  await sleep(5000);
  const l = await mk('leads', '01 x'); await sleep(10000); const v = await get('leads', l.id); o.fired = { name: v.name, full: v.full_name };
  o.deact01 = await setActive('01 screen', false); }
else o.notFound = all.length;
o.act07 = await setActive('07 onedit', true);
await sleep(8000);
const l7 = await mk('leads', '07 inline'); o.lead07 = l7.id; WS.recs['leads:07 inline'] = l7.id; saveWS();
return o;
