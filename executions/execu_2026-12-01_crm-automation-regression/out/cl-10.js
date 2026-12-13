const LOG = RUN + '/out/cleanup-crm.log'; const lg = s => fs.appendFileSync(LOG, new Date().toISOString().slice(11, 19) + ' ' + s + '\n');
const C = JSON.parse(fs.readFileSync(RUN + '/out/cl-config.json', 'utf8')); const M = C.custom[0].id; const o = {};
// validation rules
for (const p of [`/modules/${M}/validation-rules`, `/validation-rules?module_id=${M}`, `/modules/${M}/validation_rules`]) { const r = await api('GET', p); if (r.s === 200) { const l = arr(r.j?.data); o.vrPath = p; o.vrs = l.map(x => x.name); for (const v of l.filter(x => /^QA REG/.test(x.name || ''))) o['del VR ' + v.name] = E(await api('DELETE', `${p.split('?')[0]}/${v.id}`)).slice(0, 120); break; } else o['vr ' + p] = r.s; }
// field reg_fx
const fl = arr((await api('GET', `/modules/${M}/fields`)).j?.data); const fx = fl.find(f => f.fieldName === 'reg_fx'); o.fields = fl.map(f => f.fieldName).join(' ');
if (fx) o.delField = E(await api('DELETE', `/modules/${M}/fields/${fx.id}`)).slice(0, 160);
// module
const TS = '5ea90671-4df5-4642-939d-49494f8e4d6e'; let r = await api('DELETE', `/modules/${M}`); if (r.s >= 300) r = await api('DELETE', `/teamspaces/${TS}/modules/${M}`); o.delModule = E(r).slice(0, 200);
o.moduleNow = (await api('GET', `/modules/${M}`)).s;
// layouts (QA REG Layout RP / OR on leads, deals, tasks)
o.layouts = {}; for (const l of C.qa.layouts) { const r2 = await api('DELETE', `/modules/${l.mod}/layouts/${l.id}`); o.layouts[l.n + ' @' + l.key] = E(r2).slice(0, 140); await sleep(200); }
// pipelines still pointing at deleted deals layouts
const D = 'f42cbafd-ab4e-4a6b-a40c-02c1d0ecb430'; o.pipes = {}; for (const pid of ['770eb094-a988-44b2-99be-a058f96bc335', 'd7c21180-a7ac-40a5-94bf-80a635efa268']) { const g = await api('GET', `/modules/${D}/pipelines/${pid}`); o.pipes[pid.slice(0, 8)] = g.s === 200 ? 'exists → delete ' + E(await api('DELETE', `/modules/${D}/pipelines/${pid}`)).slice(0, 100) : 'gone ' + g.s; }
// reporting manager restore
const U = ST.users.U; o.mgr = E(await api('PATCH', `/iam/users/${U}/reporting-manager`, { reporting_manager_id: null })).slice(0, 100);
o.mgrNow = arr((await api('GET', '/iam/users?app_key=crm&limit=200')).j?.data).find(x => x.userId === U)?.reportingManagerId || null;
lg('custom/layouts/mgr: ' + JSON.stringify(o).slice(0, 1500));
return o;
