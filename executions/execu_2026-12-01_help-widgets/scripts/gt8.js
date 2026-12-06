const O=P('owner');const o={};const GW=fs.readFileSync(RUN+'/out/gt-widget-id.txt','utf8').trim();const GWB=`/help-centers/${HC}/widgets/${GW}`;
let w=(await O('GET',GWB)).j.data;o.chat_departments=w.chat_departments;o.dept=w.department;
const l=(await O('GET',`/help-centers/${HC}/widgets/${LIVE}`)).j.data;o.live={dept:l.department?.name,mods:l.config.modules,chat_departments:l.chat_departments};
const cfg={...w.config,modules:w.config.modules.map(m=>m.kind==='chat'?{...m,enabled:true}:m)};
const r=await O('PUT',GWB,{name:w.name,department_id:w.department?.id??null,auth_mode:w.auth_mode,show_in_help_center:false,allowed_origins:w.allowed_origins,identity_namespace:w.identity_namespace,config:cfg,row_version:w.row_version});
o.chatOn=r.s+' '+(r.s>=300?r.t.slice(0,300):JSON.stringify(r.j.data.config.modules));o.capsAfter=r.j?.data?.widget_capabilities;
return o;
