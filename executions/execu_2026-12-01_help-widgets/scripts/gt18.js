const O=P('owner');const GW=fs.readFileSync(RUN+'/out/gt-widget-id.txt','utf8').trim();const GWB=`/help-centers/${HC}/widgets/${GW}`;const on=process.env.CHAT==='on';
const w=(await O('GET',GWB)).j.data;const cfg=JSON.parse(JSON.stringify(w.config));cfg.modules=cfg.modules.map(m=>m.kind==='chat'?{...m,enabled:on}:m);
return (await O('PUT',GWB,{name:w.name,department_id:w.department?.id??null,auth_mode:w.auth_mode,show_in_help_center:false,allowed_origins:w.allowed_origins,identity_namespace:w.identity_namespace,config:cfg,row_version:w.row_version})).s;
