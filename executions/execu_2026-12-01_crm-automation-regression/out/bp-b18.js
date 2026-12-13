eval(fs.readFileSync(RUN + '/out/bp-h.js', 'utf8'));
const o = {}; const U_ = 'Mahmoud Samy';
result('BP-33', 'PASS', `Import with "Trigger automation" ON → lead "QA REG BP 01 imp on" (${SB['imp_QA REG BP 01 imp on']}) governed at chat; OFF → "QA REG BP 01 imp off" (${SB['imp_QA REG BP 01 imp off']}) not governed.`);
const id05 = SB.bps['QA REG BP 05 Leads runtime'].id; o.on05 = await bpActive(LEADS, id05, true);
const id = (await mk(LEADS, 'QA REG BP 05 c', { first_name: 'QA REG BP 05 c', last_name: 'Convert', single_line_3_9: 'x', lead_source: 'chat' }, L_STD, U_)).id; SB.l05c = id; saveSB(); await sleep(3000);
o.governed = ((await bps(LEADS, id)).d?.states || []).map(s => s.blueprintName + ':' + s.activeStates);
const cv = await api('POST', `/modules/${LEADS}/records/${id}/convert`, {}); o.convert = cv.s + ' ' + short(cv.j?.data?.targets || cv.j?.error, 600);
for (const t of (cv.j?.data?.targets || [])) if (t.recordId) ledger(`convert target ${t.moduleKey} ${t.recordId} from lead ${id}`);
SB.convTargets = (cv.j?.data?.targets || []).filter(t => t.recordId).map(t => ({ M: t.moduleId, id: t.recordId, k: t.moduleKey })); saveSB();
const r = await rec(LEADS, id); o.afterLead = { conv: r.is_converted, ls: r.lead_source, bp: ((await bps(LEADS, id)).d?.states || []).map(s => s.blueprintName + ':' + s.activeStates) };
// BP-36 U access
const ua = as(U_);
o.uList = (await ua('GET', `/modules/${LEADS}/blueprints?includeInactive=true`)).s;
o.uCreate = E(await ua('POST', `/modules/${LEADS}/blueprints`, { isActive: false, definition: { name: 'QA REG BP 36 by user', moduleKey: 'leads', layoutId: L_STD, targetField: 'lead_source', continuous: false, entryCriteria: null, states: [st('chat', 0, true)], transitions: [] } })).slice(0, 200);
o.uToggle = E(await ua('PUT', `/modules/${LEADS}/blueprints/${id05}`, { isActive: false, definition: (await api('GET', `/modules/${LEADS}/blueprints/${id05}`)).j.data.definition, revision: (await api('GET', `/modules/${LEADS}/blueprints/${id05}`)).j.data.revision })).slice(0, 200);
o.still05 = (await api('GET', `/modules/${LEADS}/blueprints/${id05}`)).j?.data?.isActive;
return o;
