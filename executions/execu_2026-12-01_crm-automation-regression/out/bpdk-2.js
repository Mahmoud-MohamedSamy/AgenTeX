eval(fs.readFileSync(RUN + '/out/bp-h.js', 'utf8'));
const D = { 'x-app-key': 'desk' }; const T = '88e8ea44-1658-4df3-9930-d0902b91073d'; const dept = SB.dk.dept; const o = {};
const da = (m, p, b) => api(m, p, b, D);
const dd = (await da('GET', `/desk/departments/${dept}`)).j?.data || {}; const agents = dd.agent_user_ids || []; o.agents = agents.map(a => String(a).slice(0, 8));
const bst = async id => arr((await da('GET', `/modules/${T}/records/${id}/blueprint-state`)).j?.data?.states)[0] || null;
const runT = (id, tid, from, extra = {}) => da('POST', `/desk/tickets/${id}/blueprint-transitions/${tid}`, { run_id: crypto.randomUUID(), expected_state_id: from, fields: {}, ...extra });
const appr = agents.find(a => !String(a).startsWith('97be04b6')) || agents[0]; o.appr = String(appr).slice(0, 8);
if (appr) { const r = await runT(SB.dk.t5, 'go', 'Open', { approval: { subject: 'QA REG DK 5 approve please', approver_user_ids: [appr], decide_within_hours: 24 } }); o.run5 = E(r); o.approvalId = r.j?.data?.approval_id || null; await sleep(3000);
  const al = await da('GET', `/desk/tickets/${SB.dk.t5}/approvals`); o.ticketApprovals = al.s + ' ' + short(arr(al.j?.data).map(a => (a.status || a.state) + ' ' + (a.created_at || a.createdAt)), 300); o.t5state = (await bst(SB.dk.t5))?.activeStates; }
const rules = SB.dk.rules.map(async id => id); o.myRules = await Promise.all(SB.dk.rules.map(async id => id.slice(0, 8) + ' active=' + (await da('GET', '/workflow/rules/' + id)).j?.data?.isActive));
return o;
