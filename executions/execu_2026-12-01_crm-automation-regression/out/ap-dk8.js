eval(fs.readFileSync(RUN + '/out/aplib.js', 'utf8'));
const D = { 'x-app-key': 'desk' }; const T = '88e8ea44-1658-4df3-9930-d0902b91073d', LAY = '1b55c25d-eb27-4046-afd1-b292398b435b'; const da = (m, p, b) => api(m, p, b, D);
const dr = (await da('GET', '/desk/departments?limit=200')).j?.data; const dept = arr(dr?.departments || dr).find(d => d.name === 'QA PA Dept 1').id;
SA.dk2 = SA.dk2 || {}; const o = {};
const mkT = async (subj) => { const r = await da('POST', `/modules/${T}/records`, { layout_id: LAY, data: vals({ subject: subj, status: 'Open', department: dept, email: 'mahmoud.mmohamedsamy+qareg@gmail.com', channel: 'web', priority: 'medium' }) }); const id = r.j?.data?.id; if (id) { ledger('AP dk2 ticket ' + subj + ' ' + id); SA.dk2[subj] = id; saveSA(); } return id; };
// ---- F-AP1 on Desk
const t1 = await mkT('QA REG DK FAP1 approval');
const el = await da('GET', `/desk/tickets/${t1}/approvals/eligible-approvers`); const elig = arr(el.j?.data?.users || el.j?.data?.approvers || el.j?.data);
o.eligible = { s: el.s, n: elig.length, names: elig.map(x => x.display_name || x.displayName || x.name).slice(0, 12), hasSamy: elig.some(x => (x.user_id || x.id || x.userId) === UID.U), hasT2: elig.some(x => (x.user_id || x.id || x.userId) === '51666421-12cb-426e-b91e-3003a2a1f923') };
const notElig = [UID.U, '51666421-12cb-426e-b91e-3003a2a1f923'].find(id => !elig.some(x => (x.user_id || x.id || x.userId) === id));
o.notEligUser = notElig ? notElig.slice(0, 8) : 'all eligible';
if (notElig) { const r = await da('POST', `/desk/tickets/${t1}/approvals`, { subject: 'QA REG DK FAP1 manual', description: 'approver without permission', approver_user_ids: [notElig] }); o.manualReq = E(r); SA.dk2.app1 = r.j?.data?.id; saveSA();
  if (r.j?.data?.id) { const g = (await da('GET', `/desk/approvals/${r.j.data.id}`)).j?.data?.item; o.manualItem = short({ status: g?.status, can_decide: g?.can_decide }, 200); } }
// blueprint step with an ineligible approver (draft, inactive)
if (notElig) { const def = { name: 'QA REG DK FAP1 bp', description: 'F-AP1 desk check, delete after', moduleKey: 'desk_tickets', targetField: 'status', departmentId: dept, entryCriteria: { op: 'contains', field: 'subject', value: 'QA REG DK FAP1 bp ' },
  states: [{ id: 'Open', name: 'Open', position: { x: 80, y: 80 }, isTerminal: false }, { id: 'Closed', name: 'Closed', position: { x: 340, y: 80 }, isTerminal: true }],
  transitions: [{ id: 't_fap1', name: 'QA REG DK FAP1 go', fromStateId: 'Open', toStateId: 'Closed', before: {}, during: { deskItems: [{ kind: 'approval', mandatory: true, approverUserIds: [notElig] }] }, after: { actions: [] }, color: '#2563eb' }] };
  const b = await da('POST', `/modules/${T}/blueprints`, { definition: def, isActive: false }); o.bpCreate = E(b); SA.dk2.bp = b.j?.data?.id; saveSA(); if (SA.dk2.bp) ledger('AP dk2 blueprint QA REG DK FAP1 bp (inactive) ' + SA.dk2.bp);
  if (SA.dk2.bp) { const g = (await da('GET', `/modules/${T}/blueprints/${SA.dk2.bp}`)).j?.data; o.bpIssues = short({ ownerIssues: g.ownerIssues, noOwner: g.transitionsWithoutActiveOwner }, 300); } }
saveSA(); return o;
