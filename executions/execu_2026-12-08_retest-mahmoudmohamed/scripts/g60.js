const s=S('ndc-staging-owner');const o={};const HCS='e74f2abb-e28d-400e-908c-f2c54862e389',WID='1414bb75-7bc6-41dc-93f4-ec0824cf7c21',D='1c06bdfa-f06a-46f1-9d97-41c2cfa3467b';
const w=(await s('GET',`/help-centers/${HCS}/widgets/${WID}`)).j.data;save('g-stg-3194widget-before-3191.json',w);
const cfg=JSON.parse(JSON.stringify(w.config));cfg.modules.find(m=>m.kind==='chat').enabled=true;
const r=await s('PUT',`/help-centers/${HCS}/widgets/${WID}`,{name:w.name,department_id:D,auth_mode:'jwt',show_in_help_center:w.show_in_help_center,allowed_origins:w.allowed_origins,identity_namespace:w.identity_namespace,config:cfg,row_version:w.row_version});
o.put=r.s+' '+(r.s>=300?r.t.slice(0,400):'');const a=(await s('GET',`/help-centers/${HCS}/widgets/${WID}`)).j.data;o.after={dept:a.department?.name,chat:a.chat_departments,caps:a.widget_capabilities};
if(r.s<300)ledger('STG: QA RT 3194 widget 1414bb75 dept Tech→QA RT 3191 Help AI, chat module on (widget deleted at cleanup anyway)');return o;
