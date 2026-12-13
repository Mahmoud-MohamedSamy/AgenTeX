eval(fs.readFileSync(path.join(RUN,"scripts/lib3194.js"),"utf8").replace(/\bconst /g,"var ").replace(/^(async )?function (\w+)/gm,(m,a,n)=>"var "+n+"="+(a||"")+"function "));
const o={};let S0=st();
if(!S0.wid){const r=await WT('POST',WB,{name:'QA RT 3194 widget'});o.create=r.s+' '+(r.s>=300?r.t.slice(0,300):'');const w=r.j?.data;if(!w)return o;ledger('STG: created widget "QA RT 3194 widget" '+w.id+' on HC '+HCS+' — DELETE at cleanup');setSt({wid:w.id});S0=st()}
let w=(await WT('GET',`${WB}/${S0.wid}`)).j.data;o.created={auth:w.auth_mode,ns:w.identity_namespace,dept:w.department?.name,locked:w.identity_namespace_locked};
const dep=(await WT('GET',`${WB}/8235ca39-3348-4039-9190-134f6f76a0a0`)).j.data.department?.id;
const pu=await WT('PUT',`${WB}/${S0.wid}`,{name:w.name,department_id:w.department?.id??dep,auth_mode:'jwt',show_in_help_center:w.show_in_help_center,allowed_origins:[OR],identity_namespace:'qa-rt-3194',config:w.config,row_version:w.row_version});o.put=pu.s+' '+(pu.s>=300?pu.t.slice(0,400):'');
if(!fs.existsSync(SF)){const g=await WT('POST',`${WB}/${S0.wid}/jwt-secret`);const d=g.j?.data||{};const sec=d.secret||d.jwt_secret||d.value;o.gen=g.s+' keys='+Object.keys(d).join(',');if(sec){fs.writeFileSync(SF,JSON.stringify({cur:sec}));o.secLen=sec.length}}
w=(await WT('GET',`${WB}/${S0.wid}`)).j.data;o.now={auth:w.auth_mode,ns:w.identity_namespace,locked:w.identity_namespace_locked,origins:w.allowed_origins,secret:w.jwt_secret_state,dept:w.department?.name,enabled:w.enabled};setSt({key:w.key});
return o;
