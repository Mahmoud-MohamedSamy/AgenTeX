eval(fs.readFileSync(RUN + '/out/aplib.js', 'utf8')); const o = {};
const r = SA.records['2dec_ap09u']; const f = await rec(LEADS, r); const s = await st(LEADS, r);
o.ap09u = { status: f.approval_status, state: s.state, inst: s.instanceId, approvers: s.currentApprovers, keys: Object.keys(s), hist: short(s.history, 300) };
const r05 = SA.records['2dec_ap05'];
const tl = arr((await api('GET', `/modules/${TASKS}/records?limit=30&sort_by=created_at&sort_dir=desc`)).j?.data).filter(x => /QA REG AP 17/.test(JSON.stringify(x.data))).map(x => x.created_at.slice(11, 19) + ' ' + flat(x.data).description);
o.tasks17 = tl; o.r05 = r05; o.r09 = SA.records['2dec_ap09'];
const p = (await getP(SA.L1)).rules[0].levels[0].approver; o.levelNow = p;
return o;
