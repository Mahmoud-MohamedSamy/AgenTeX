// Setup: module QA RT28 FX (CRM or Desk) + input fields. env DESK=1 for Desk.
const isDesk = !!process.env.DESK;
const mods = L((await api('GET', '/modules')).j?.data);
const ACC = mods.find(m => m.moduleKey === (isDesk ? 'desk_accounts' : 'accounts'))?.id;
const TSID = isDesk ? 'a641f1df-f2c6-450e-a881-857776dacf70' : TS;
const KEY = isDesk ? 'qa_rt28_fxd' : 'qa_rt28_fx', LABEL = 'QA RT28 FX' + (isDesk ? ' Desk' : '');
if (!made.mod) { const ex = mods.find(m => m.moduleKey === KEY);
  if (ex) made.mod = ex.id; else { const r = await api('POST', `/teamspaces/${TSID}/modules`, { moduleKey: KEY, labels: { en: LABEL }, pluralForm: LABEL, singularForm: LABEL + ' record', description: 'Retest r28 30 Nov 2026 - delete afterwards' });
    log('module', E(r)); if (r.s !== 201) return; made.mod = r.j.data.id; led(`${isDesk ? 'Desk' : 'CRM'} module ${LABEL} created ${made.mod}`); } keep(); }
const M = made.mod; made.acc_mod = ACC; keep();
const F = [fdef('qa_text','QA Text','single_line'), fdef('qa_email','QA Email','email'), fdef('qa_num','QA Num','number'), fdef('qa_num2','QA Num2','number'), fdef('qa_dec','QA Dec','decimal'),
 fdef('qa_auto','QA Auto','auto_number',{prefix:'RT-',start_number:1,padding:3,increment:1}), fdef('qa_pick','QA Pick','pick_list',{allowed_values:['Red','Green','Blue']}),
 fdef('qa_msel','QA MSel','multi_select',{allowed_values:['A','B','C']}), fdef('qa_date','QA Date','date'), fdef('qa_dt','QA DT','date_time'),
 fdef('qa_account','QA Account','lookup',{target_module_id: ACC, related_list_title:LABEL}), fdef('qa_user','QA User','user'),
 fdef('qa_accs','QA Accounts','multi_select_lookup',{target_module_id: ACC, related_list_title:LABEL + ' MSL'}), fdef('qa_address','QA Address','address'), fdef('qa_loc','QA Location','location'),
 fdef('qa_k4','QA K4','number')];
let have = new Set(L((await api('GET', `/modules/${M}/fields`)).j?.data).map(f => f.fieldName));
for (const f of F) if (!have.has(f.fieldName)) log(f.fieldName, E(await api('POST', `/modules/${M}/fields`, { fields: [f] })).slice(0, 200));
if (!have.has('qa_parent')) log('parent', E(await api('POST', `/modules/${M}/fields`, { fields: [fdef('qa_parent','QA Parent','lookup',{target_module_id: M, related_list_title: LABEL + ' children'})] })).slice(0,200));
if (!have.has('qa_rollup')) log('rollup', E(await api('POST', `/modules/${M}/fields`, { fields: [fdef('qa_rollup','QA Rollup','rollup_summary',{target_module_id: M, relation_field:'qa_parent', target_field:'qa_num', aggregation:'sum'})] })).slice(0,200));
const fl = L((await api('GET', `/modules/${M}/fields`)).j?.data); log('fields', fl.length, fl.map(f => f.fieldName + ':' + f.datatypeKey).join(' '));
const lay = await api('GET', `/modules/${M}/layouts`); const ls = Array.isArray(lay.j?.data) ? lay.j.data : lay.j?.data?.layouts; made.layout = ls[0]?.id; keep();
log('layouts', ls.map(l => [l.id, l.name]));
