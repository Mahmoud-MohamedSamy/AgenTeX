const WT=S('ndc-staging-owner');const o={};const HCW='e74f2abb-e28d-400e-908c-f2c54862e389',TECH='19510fdc-91f3-4a7a-8888-153f1318b765';const base=`/help-centers/${HCW}/widgets`;
const FR='C:/Users/Dell/AppData/Local/Temp/claude/f6c7cad13fb47571/b3516140-4abf-42a7-894a-b4372328826f/scratchpad/frame';
// Tech chat → FlyWt enforce widget
const base0=JSON.parse(fs.readFileSync(RUN+'/out/tech-channels-baseline.json','utf8')).map(c=>({channel_type:c.channel_type,is_enabled:c.is_enabled,configuration:c.configuration}));
o.chatLink=(await WT('PUT',`/desk/departments/${TECH}/channels`,{channels:[...base0,{channel_type:'chat',is_enabled:true,configuration:{salesiq_channel_id:'990b9ae2-2303-4523-8beb-ec3286853957'}}]})).s;ledger('STG R2: Tech chat → FlyWt enforce widget (J4) — REVERT');
const c=await WT('POST',base,{name:'QA WT JWT widget'});const w=c.j.data;ledger(`STG R2: widget "QA WT JWT widget" ${w.id} — DELETE`);
const mods=[{kind:'kb',enabled:true},{kind:'tickets',enabled:true},{kind:'chat',enabled:true},{kind:'community',enabled:false}];
const p=await WT('PUT',`${base}/${w.id}`,{name:w.name,department_id:TECH,auth_mode:'jwt',show_in_help_center:false,allowed_origins:['http://localhost:8789'],identity_namespace:'qa-wt-1202',config:{...w.config,modules:mods,access:{policy:'open',default_capabilities:w.config.access.default_capabilities}},row_version:w.row_version});o.put=p.s+' '+(p.s>=300?p.t.slice(0,300):'');
const sec=await WT('POST',`${base}/${w.id}/jwt-secret`);fs.writeFileSync(FR+'/qawt-secret.json',JSON.stringify({cur:sec.j.data.secret}));
const g=(await WT('GET',`${base}/${w.id}`)).j.data;fs.writeFileSync(FR+'/qawt-keys.json',JSON.stringify({id:w.id,key:g.key,snippet:g.snippet}));o.chatDepts=JSON.stringify(g.chat_departments);o.caps=JSON.stringify(g.widget_capabilities);
return o;
