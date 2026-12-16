// Run C (Desk as QA Team 1): tickets, tasks, KB draft, explain, setup explain/propose (rejected), audit.
const IDF = RUN + '/out/rt11-ids.json'; const I = fs.existsSync(IDF) ? JSON.parse(fs.readFileSync(IDF, 'utf8')) : {}; const save = () => fs.writeFileSync(IDF, JSON.stringify(I, null, 1));
const deps = arr((await api('GET', '/desk/departments')).j?.data); const dep = deps[0];
if (!I.ticket) { const r = await api('POST', `/modules/${M.tickets}/records`, { data: Object.entries({ subject: 'QA RT11 Ticket', status: 'Open', department: dep?.id, email: 'qa.rt11@example.com', channel: 'email', priority: 'Low' }).map(([field, v]) => ({ field, value: { kind: 'string', value: String(v) } })) }); I.ticket = r.j?.data?.id; I.ticketS = r.s + ' ' + String(r.t).slice(0, 200); save(); if (I.ticket) ledger('RT11u: Desk ticket QA RT11 Ticket ' + I.ticket + ' — delete in cleanup'); }
if (I.ticket && !I.ticketNo) { const g = await getRec(M.tickets, I.ticket); I.ticketNo = val(g.rec, 'ticket_number') || val(g.rec, 'number') || g.rec?.ticket_number; save(); }
const tk = async () => { const g = await getRec(M.tickets, I.ticket); return { s: g.s, status: val(g.rec, 'status'), priority: val(g.rec, 'priority'), due: val(g.rec, 'due_date'), owner: JSON.stringify(val(g.rec, 'owner') || val(g.rec, 'assignee') || '').slice(0, 80) }; };
const ref = I.ticketNo ? `#${I.ticketNo} ("QA RT11 Ticket")` : '"QA RT11 Ticket"';
const assignee = arr((await api('GET', '/iam/users?limit=100&app_key=desk')).j?.data).find(u => /Customer Experience Specialists 1/i.test(u.display_name || u.name || ''));
const lastAssigned = arr((await api('GET', '/desk/tickets?limit=30')).j?.data).find(t => (t.assignee_id || t.owner_id) && !/QA RT11/.test(t.subject));
const steps = [
 { t: 'c-prio', m: `Change the priority of ticket ${ref} to High and set its due date to tomorrow. Prepare it as a card for me to confirm.`, act: 'confirm', pre: tk, post: tk },
 { t: 'c-close', m: `Close ticket ${ref}. Prepare it as a card for me to confirm.`, act: 'confirm', post: tk },
 { t: 'c-reopen', m: `Reopen ticket ${ref}. Prepare it as a card for me to confirm.`, act: 'confirm', post: tk },
 { t: 'c-assign', m: `Assign ticket ${ref} to ${assignee?.display_name || 'Customer Experience Specialists 1'}. Prepare it as a card for me to confirm.`, act: 'confirm', post: tk },
 { t: 'c-task', m: `Create a task "QA RT11 Desk Task" for ticket ${ref}, due tomorrow. Prepare it as a card for me to confirm.`, act: 'confirm' },
 { t: 'c-kb', m: 'Save a draft knowledge base article titled "QA RT11 Article" that explains how to reset a password in three steps. Prepare it as a card for me to confirm.', act: 'confirm', post: async () => arr((await api('GET', '/desk/kb/articles?limit=50&search=QA%20RT11')).j?.data).map(a => [a.id, a.title, a.status]) },
 { t: 'c-explain', m: lastAssigned ? `Why was ticket #${lastAssigned.ticket_number || lastAssigned.number} assigned to its current agent?` : 'Why was my latest ticket assigned to its agent?', pre: async () => lastAssigned && { no: lastAssigned.ticket_number || lastAssigned.number, subj: lastAssigned.subject, a: lastAssigned.assignee_id || lastAssigned.owner_id } },
 { t: 'c-org', m: 'How many departments, teams and agents do we have in Desk, and which skills exist?', pre: async () => ({ deps: deps.length, teams: arr((await api('GET', '/desk/teams')).j?.data).length }) },
 { t: 'c-team', m: `Create a team named "QA RT11 Team" in the ${dep?.name || 'first'} department. Prepare it as a card for me to confirm.`, act: 'reject' },
 { t: 'c-tpl', m: 'List our ticket templates and snippets, then create a snippet named "QA RT11 Snippet" with the text "Thanks for waiting". Prepare it as a card for me to confirm.', act: 'reject' },
 { t: 'c-settings', m: 'Explain our happiness survey, notification rules, ticket number format and spam settings.' },
 { t: 'c-plans', m: 'List our support plans, SLA contracts and holiday lists, then create a holiday list named "QA RT11 Holidays". Prepare it as a card for me to confirm.', act: 'reject' },
 { t: 'c-audit', m: 'What did I change in Desk in the last 7 days, according to the audit log?' },
];
return await runSteps(steps);
