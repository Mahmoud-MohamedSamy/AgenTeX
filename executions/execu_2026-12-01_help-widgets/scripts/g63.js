const O=P('owner');const o={};const base=`/help-centers/${HC}/widgets`;
const c=await O('POST',base,{name:'QA HW G6 widget'});const w=c.j.data;ledger(`PROD G6: widget "QA HW G6 widget" ${w.id} — DELETE`);
const mods=[{kind:'kb',enabled:true},{kind:'tickets',enabled:true},{kind:'community',enabled:false},{kind:'chat',enabled:false}];
const p=await O('PUT',`${base}/${w.id}`,{name:w.name,department_id:PUB,auth_mode:'jwt',show_in_help_center:false,allowed_origins:['http://localhost:8787','http://localhost:8788'],identity_namespace:'qa-hw-g6',config:{...w.config,modules:mods},row_version:w.row_version});o.put=p.s+(p.s>=300?' '+p.t.slice(0,300):'');
const s=await O('POST',`${base}/${w.id}/jwt-secret`);const w2=(await O('GET',`${base}/${w.id}`)).j.data;
fs.writeFileSync('C:/Users/Dell/AppData/Local/Temp/claude/f6c7cad13fb47571/b3516140-4abf-42a7-894a-b4372328826f/scratchpad/frame/g6-widget.json',JSON.stringify({id:w.id,key:w2.key,cur:s.j?.data?.secret}));
o.secret=s.s+' len='+(s.j?.data?.secret||'').length;o.keyLen=(w2.key||'').length;o.auth=w2.auth_mode;o.ns=w2.identity_namespace;return o;
