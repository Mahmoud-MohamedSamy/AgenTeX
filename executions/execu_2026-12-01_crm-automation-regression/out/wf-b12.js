eval(fs.readFileSync(RUN + '/out/wf-lib.js', 'utf8'));
const o = {};
let all = []; for (let s = 0; s < 500; s += 100) { const it = arr((await api('GET', `/workflow/rules?moduleId=${MOD.leads}&skip=${s}&take=100`)).j?.data); all = all.concat(it); if (it.length < 100) break; }
o.leadRules = all.length;
const ids = all.sort((a, b) => (a.position ?? 0) - (b.position ?? 0)).map(x => x.id);
const ia = ids.indexOf(WS.rules['37a']), ib = ids.indexOf(WS.rules['37b']); o.pos = [ia, ib];
await setActive('37a', true); await setActive('37b', true);
await sleep(12000);
let r = await mk('leads', '37'); await sleep(10000); o.before = (await get('leads', r.id)).rp_2;
if (ia >= 0 && ib >= 0) { const sw = ids.slice(); [sw[ia], sw[ib]] = [sw[ib], sw[ia]]; o.reorder = E(await api('PUT', '/workflow/rules/reorder', { moduleId: MOD.leads, orderedRuleIds: sw })).slice(0, 150);
  await sleep(12000); r = await mk('leads', '37'); await sleep(10000); o.after = (await get('leads', r.id)).rp_2;
  const back = await api('PUT', '/workflow/rules/reorder', { moduleId: MOD.leads, orderedRuleIds: ids }); o.restoreOrder = back.s; }
await setActive('37a', false); await setActive('37b', false);
o.states = [(await api('GET', '/workflow/rules/' + WS.rules['37a'])).j?.data?.isActive, (await api('GET', '/workflow/rules/' + WS.rules['37b'])).j?.data?.isActive];
return o;
