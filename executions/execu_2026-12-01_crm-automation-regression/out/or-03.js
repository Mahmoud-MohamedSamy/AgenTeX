eval(fs.readFileSync(RUN + '/out/or-h.js', 'utf8'));
const T = () => new Date().toISOString().slice(11, 19); const o = {};
const a = (await api('GET', `/workflow/approval-processes/${OS.ap}`)).j?.data; const orig = JSON.parse(JSON.stringify(a.rules));
const tryKind = async k => { const b = { ...a, rules: a.rules.map((r, i) => i ? r : { ...r, levels: [{ ...r.levels[0], approver: { kind: k, values: [], mode: null } }] }) }; for (const x of ['id', 'moduleId', 'isActive', 'rulesCount', 'createdAt', 'updatedAt', 'entryGuard']) delete b[x]; const r = await api('PATCH', `/workflow/approval-processes/${OS.ap}`, b); return r.s; };
for (const k of ['record_owner', 'recordOwner', 'owner']) { o['kind ' + k] = await tryKind(k); if (o['kind ' + k] < 300) { o.used = k; break; } }
o.stored = short((await api('GET', `/workflow/approval-processes/${OS.ap}`)).j?.data?.rules?.[0]?.levels?.[0]?.approver, 150);
if (o.used) { o.tog = await only(['ar', 'ap']); const L = await mkLead('ndc-staging-owner', 'QA REG OR R2 03 api b', {}, { source: 'api' }); OS.recs['R2-03b'] = L.id; saveOS(); o.t0 = T();
  const s = await waitFor(async () => { const f = (await rec(L.id)).raw; return f.__approval_instance_id__ && f.owner === U.U ? f : null; }, 90, 3000); o.t1 = T();
  const f = (await rec(L.id)).raw; const d = (await api('GET', `/workflow/approvals/records/${LEADS}/${L.id}`)).j?.data;
  const nm = x => ({ [U.U]: 'Samy', [U.O]: 'Owner', [U.A]: 'MMohamed' })[x] || x; o.res = { owner: nm(f.owner), approvers: (f.__approval_current_approvers__ || d?.currentApprovers || []).map(x => nm(x.userId || x)), state: d?.state }; o.off = await only([]); }
const b = { ...a, rules: orig }; for (const x of ['id', 'moduleId', 'isActive', 'rulesCount', 'createdAt', 'updatedAt', 'entryGuard']) delete b[x]; o.restore = E(await api('PATCH', `/workflow/approval-processes/${OS.ap}`, b)).slice(0, 60);
return o;
