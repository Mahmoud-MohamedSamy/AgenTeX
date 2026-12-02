const WT=S('ndc-staging-owner');const o={};const TECH='19510fdc-91f3-4a7a-8888-153f1318b765';const HCW='e74f2abb-e28d-400e-908c-f2c54862e389',WID='8235ca39-3348-4039-9190-134f6f76a0a0';
const base=JSON.parse(fs.readFileSync(RUN+'/out/tech-channels-baseline.json','utf8'));
o.ch=(await WT('PUT',`/desk/departments/${TECH}/channels`,{channels:base.map(c=>({channel_type:c.channel_type,is_enabled:c.is_enabled,configuration:c.configuration}))})).s;
const w=(await WT('GET',`/help-centers/${HCW}/widgets/${WID}`)).j.data;const mods=w.config.modules.map(m=>m.kind==='chat'?{...m,enabled:false}:m);
o.w=(await WT('PUT',`/help-centers/${HCW}/widgets/${WID}`,{name:w.name,department_id:w.department?.id??null,auth_mode:w.auth_mode,show_in_help_center:w.show_in_help_center,allowed_origins:w.allowed_origins,identity_namespace:w.identity_namespace,config:{...w.config,modules:mods},row_version:w.row_version})).s;
const d=(await WT('GET',`/desk/departments/${TECH}`)).j.data;o.techChannelsNow=JSON.stringify(d.channels.map(c=>c.channel_type+':'+c.is_enabled));o.chatDepts=JSON.stringify((await WT('GET',`/help-centers/${HCW}/widgets/${WID}`)).j.data.chat_departments);
ledger(`STG: J4 reverted — Tech channels baseline (${o.ch}), Test Help Widget chat off (${o.w})`);return o;
