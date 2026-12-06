const O=P('owner');const GW=fs.readFileSync(RUN+'/out/gt-widget-id.txt','utf8').trim();const GWB=`/help-centers/${HC}/widgets/${GW}`;
let w=(await O('GET',GWB)).j.data;const cfg={...w.config,access:{...(w.config.access||{}),policy:'open'}};
const r=await O('PUT',GWB,{name:w.name,department_id:w.department?.id??null,auth_mode:w.auth_mode,show_in_help_center:false,allowed_origins:w.allowed_origins,identity_namespace:w.identity_namespace,config:cfg,row_version:w.row_version});
return r.s+' '+(r.s>=300?r.t.slice(0,300):JSON.stringify(r.j.data.config.access));
