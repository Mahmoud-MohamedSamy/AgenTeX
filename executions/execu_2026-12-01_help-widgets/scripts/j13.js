const WT=S('ndc-staging-owner');const o={};const TECH='19510fdc-91f3-4a7a-8888-153f1318b765';const HCW='e74f2abb-e28d-400e-908c-f2c54862e389',WID='8235ca39-3348-4039-9190-134f6f76a0a0';
const base=JSON.parse(fs.readFileSync(RUN+'/out/tech-channels-baseline.json','utf8'));
const ch=base.map(c=>({channel_type:c.channel_type,is_enabled:c.is_enabled,configuration:c.configuration}));ch.push({channel_type:'chat',is_enabled:true,configuration:{salesiq_channel_id:'990b9ae2-2303-4523-8beb-ec3286853957'}});
const s=await WT('PUT',`/desk/departments/${TECH}/channels`,{channels:ch});o.link=s.s;ledger('STG: Tech chat channel → FlyWt salesIQ widget 990b9ae2 (enforce) (J4) — REVERT to baseline channels');
let w=(await WT('GET',`/help-centers/${HCW}/widgets/${WID}`)).j.data;o.chatDepts=JSON.stringify(w.chat_departments);fs.writeFileSync(RUN+'/out/wt-widget-baseline.json',JSON.stringify(w));
const mods=w.config.modules.map(m=>m.kind==='chat'?{...m,enabled:true}:m);
const b={name:w.name,department_id:w.department?.id??null,auth_mode:w.auth_mode,show_in_help_center:w.show_in_help_center,allowed_origins:w.allowed_origins,identity_namespace:w.identity_namespace,config:{...w.config,modules:mods},row_version:w.row_version};
const p=await WT('PUT',`/help-centers/${HCW}/widgets/${WID}`,b);o.chatOn=p.s+' '+(p.s>=300?p.t.slice(0,300):JSON.stringify(p.j?.data?.config?.modules));if(p.s<300)ledger('STG: Test Help Widget chat module ON (J4) — REVERT');
return o;
