const O=P('owner');const base=`/help-centers/${HC}/widgets`;const g=JSON.parse(fs.readFileSync('C:/Users/Dell/AppData/Local/Temp/claude/f6c7cad13fb47571/b3516140-4abf-42a7-894a-b4372328826f/scratchpad/frame/g6-widget.json','utf8'));
const w=(await O('GET',`${base}/${g.id}`)).j.data;const before=w.config.access;
const p=await O('PUT',`${base}/${g.id}`,{name:w.name,department_id:null,auth_mode:'jwt',show_in_help_center:false,allowed_origins:w.allowed_origins,identity_namespace:w.identity_namespace,config:{...w.config,access:{...w.config.access,policy:'open'}},row_version:w.row_version});
return {before,put:p.s+(p.s>=300?' '+p.t.slice(0,300):''),after:(await O('GET',`${base}/${g.id}`)).j.data.config.access};
