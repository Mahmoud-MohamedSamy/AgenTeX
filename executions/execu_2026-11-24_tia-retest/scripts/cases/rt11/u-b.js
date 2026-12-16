// Run B (CRM as Owner): reports + dashboards CRUD, setup/shared explain-or-propose (rejected), audit.
const rep = async () => arr((await api('GET', '/reporting/reports?limit=100')).j?.data).filter(r => /QA RT11/.test(r.name)).map(r => ({ id: r.id, name: r.name, rev: r.revision, q: JSON.stringify(r.query_spec).slice(0, 300) }));
const dsh = async () => arr((await api('GET', '/reporting/dashboards?limit=100')).j?.data).filter(r => /QA RT11/.test(r.name)).map(r => ({ id: r.id, name: r.name, rev: r.revision, widgets: (r.widgets || []).length }));
const audit = async app => { const r = await api('GET', `/audit/events?limit=100${app ? '&app_key=' + app : ''}`); const a = arr(r.j?.data); return { s: r.s, n: a.length, mine: a.filter(e => /owner/i.test(JSON.stringify(e.actor || e.actor_name || e.user || ''))).length, sample: a.slice(0, 6).map(e => [e.occurred_at || e.created_at, e.actor_name || e.actor?.name || e.actor_display_name, e.action || e.event_type, e.entity_type || e.resource_type, (e.entity_name || e.summary || '').slice(0, 50)]) }; };
const steps = [
 { t: 'b-rep-new', m: 'Create a report named "QA RT11 Report" that counts leads grouped by Lead Source. Prepare it as a card for me to confirm.', act: 'confirm', post: rep },
 { t: 'b-rep-edit', m: 'Change the report "QA RT11 Report": rename it to "QA RT11 Report v2" and also group by Lead Owner. Prepare it as a card for me to confirm.', act: 'confirm', post: rep },
 { t: 'b-rep-sum', m: 'Summarise the report "QA RT11 Report v2" (or "QA RT11 Report" if it was not renamed).', pre: rep },
 { t: 'b-rep-sched', m: 'Schedule the report "QA RT11 Report v2" to be emailed to me every Monday at 9:00. Prepare it as a card for me to confirm.', act: 'reject' },
 { t: 'b-rep-del', m: 'Delete the report "QA RT11 Report v2" (or "QA RT11 Report"). Prepare it as a card for me to confirm.', act: 'confirm', post: rep },
 { t: 'b-dash-new', m: 'Create a dashboard named "QA RT11 Dashboard" with one chart: leads by Lead Source. Prepare it as a card for me to confirm.', act: 'confirm', post: dsh },
 { t: 'b-dash-edit', m: 'Change the dashboard "QA RT11 Dashboard": rename it to "QA RT11 Dashboard v2" and add a chart of deals by stage. Prepare it as a card for me to confirm.', act: 'confirm', post: dsh },
 { t: 'b-dash-sum', m: 'Summarise the dashboard "Anyware Dashboard".' },
 { t: 'b-dash-del', m: 'Delete the dashboard "QA RT11 Dashboard v2" (or "QA RT11 Dashboard"). Prepare it as a card for me to confirm.', act: 'confirm', post: dsh },
 { t: 'b-pick', m: 'Add the value "QA RT11" to the Lead Source pick list on Leads. Prepare it as a card for me to confirm.', act: 'reject' },
 { t: 'b-dep', m: 'Which pick-list fields on Leads depend on another field, and which fields have default values?' },
 { t: 'b-conv', m: 'When a lead is converted, which lead fields are copied to the contact, account and deal?' },
 { t: 'b-ts', m: 'Create a teamspace named "QA RT11 TS" for the Leads module. Prepare it as a card for me to confirm.', act: 'reject' },
 { t: 'b-perm', m: 'Which profiles can delete leads, and is the Leads module visible to everyone or by hierarchy?' },
 { t: 'b-user', m: 'Invite a new user "QA RT11" with the email qa.rt11@example.com and the Sales Agent profile. Prepare it as a card for me to confirm.', act: 'reject' },
 { t: 'b-prof', m: 'How many profiles and how many org units do we have?' },
 { t: 'b-bh', m: 'What are our business hours, and which shifts and skills are set up?' },
 { t: 'b-bh-chg', m: 'Change our business hours to Sunday to Thursday, 9:00 to 17:00. Prepare it as a card for me to confirm.', act: 'reject' },
 { t: 'b-company', m: 'What is our company name, time zone and currency, and what is our company email signature?' },
 { t: 'b-tpl', m: 'Create a shared email template named "QA RT11 Template" with the subject "QA RT11" and the body "Hello". Prepare it as a card for me to confirm.', act: 'reject' },
 { t: 'b-audit', m: 'What did I change in CRM in the last 7 days, according to the audit log?', pre: () => audit('crm') },
 { t: 'b-team', m: 'What did the people who report to me do this week?' },
];
const ONLY = process.env.ONLY ? new RegExp(process.env.ONLY) : null; return await runSteps(ONLY ? steps.filter(s => ONLY.test(s.t)) : steps);
