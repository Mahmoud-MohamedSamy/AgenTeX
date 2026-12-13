eval(fs.readFileSync(path.join(RUN,"scripts/liblive.js"),"utf8").replace(/\bconst /g,"var ").replace(/^(async )?function (\w+)/gm,(m,a,n)=>"var "+n+"="+(a||"")+"function "));
const o={};let S0=st();
if(!S0.wid){const r=await WT('POST',WB,{name:'QA RT 3194 widget'});o.create=r.s+' '+(r.s>=300?r.t.slice(0,300):'');const w=r.j?.data;if(!w)return o;ledger('LIVE: created widget "QA RT 3194 widget" '+w.id+' on live HC '+HCS+' — DELETE at cleanup');setSt({wid:w.id});S0=st()}
let w=(await WT('GET',`${WB}/${S0.wid}`)).j.data;
const pu=await WT('PUT',`${WB}/${S0.wid}`,{name:w.name,department_id:SUPPORT,auth_mode:'jwt',show_in_help_center:false,allowed_origins:[OR],identity_namespace:'qa-rt-3194',config:w.config,row_version:w.row_version});o.put=pu.s+' '+(pu.s>=300?pu.t.slice(0,400):'');
if(!fs.existsSync(SF)){const g=await WT('POST',`${WB}/${S0.wid}/jwt-secret`);const d=g.j?.data||{};const sec=d.secret||d.jwt_secret||d.value;o.gen=g.s;if(sec){fs.writeFileSync(SF,JSON.stringify({cur:sec}));o.secLen=sec.length}}
for(const [t,n] of [[T1,'QA RT Tenant 1'],[T2,'QA RT Tenant 2']]){const a=await WT('POST',`${WB}/${S0.wid}/workspaces`,{workspace_id:t,name:n});o['add'+n.slice(-1)]=a.s}
for(const r of arr((await WT('GET',`${WB}/${S0.wid}/workspaces?offset=0&limit=10`)).j?.data))if(r.status!=='on'){const q=await WT('PATCH',`${WB}/${S0.wid}/workspaces/${r.id}`,{row_version:r.row_version,status:'on'});o['on_'+r.name]=q.s}
w=(await WT('GET',`${WB}/${S0.wid}`)).j.data;o.now={auth:w.auth_mode,ns:w.identity_namespace,origins:w.allowed_origins,dept:w.department?.name,enabled:w.enabled,hc:w.show_in_help_center};setSt({key:w.key});
ledger('LIVE: QA RT 3194 widget workspaces QA RT Tenant 1/2 added + on (deleted with the widget)');
const A=await login(w.key,{sub:'qa-rt-u1',tenant:T1,last_name:'QA RT User A'});o.loginA=A.s+' '+(A.err||'');
return o;
