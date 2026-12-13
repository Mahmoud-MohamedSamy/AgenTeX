eval(fs.readFileSync(RUN + '/out/aplib.js', 'utf8')); const o = {};
const r05 = SA.records['2dec_ap05'];
const tl = arr((await api('GET', `/modules/${TASKS}/records?limit=100&sort_by=created_at&sort_dir=desc`)).j?.data);
o.recentTasks = tl.slice(0, 8).map(x => { const v = flat(x.data); return x.created_at?.slice(11, 19) + ' ' + (v.subject || v.name || v.title) + ' | ' + String(v.description || '').slice(0, 40); });
o.hit = tl.filter(x => JSON.stringify(x.data).includes(r05) || /QA REG AP 17/.test(JSON.stringify(x.data))).map(x => x.id);
const ex = arr((await api('GET', `/workflow/executions?limit=20&sort=-evaluatedAt`)).j?.data).filter(x => JSON.stringify(x).includes(r05)).map(x => short(x, 300));
o.exec = ex;
const tlR = arr((await api('GET', `/modules/${LEADS}/records/${r05}/timeline?limit=20`)).j?.data); o.timeline = tlR.slice(0, 8).map(x => short(x, 160));
// self approval with a non-admin approver: U is approver and submitter
const d = await getP(SA.L1); const lv = d.rules[0].levels[0];
await putP(SA.L1, b => { b.rules[0].levels = [{ ...lv, approver: { kind: 'users', values: [UID.U], mode: null } }]; });
const r = await mkRec(U, LEADS, { first_name: 'QA REG AP 09 self U' }, 'ap09u'); const s = await waitInst(LEADS, r);
o.ap09u_inst = s ? s.instanceId.slice(0, 8) + ' canApprove ' + s.canApprove + ' isCurrentApprover ' + s.isCurrentApprover : 'none';
if (s) { o.ap09u_approve = E(await act(U, s.instanceId, 'approve', { comment: 'self U' })); o.ap09u_status = (await rec(LEADS, r)).approval_status; }
await putP(SA.L1, b => { b.rules[0].levels = [{ ...lv }]; });
const perms = await api('GET', '/iam/users/' + UID.A + '/permissions'); o.Aperms = perms.s + ' ' + short(arr(perms.j?.data?.permissions || perms.j?.data).filter(p => /approval/i.test(JSON.stringify(p))), 200);
return o;
