eval(fs.readFileSync(path.join(RUN,'scripts/la-lib.js'),'utf8'));const o={};
const h=(await O('GET',`/help-centers/${HCW}`)).j.data;o.auth_policy=JSON.stringify(h.auth_policy).slice(0,600);
// JWT retry
const K=IDS.JW;const SEC=JSON.parse(fs.readFileSync(FR+'/hwa-jwt-secret.json','utf8')).cur;const jo='http://localhost:8789';
const js=await sfetch('POST',`/widgets/${encodeURIComponent(K.key)}/session`,{origin:jo});o.jsess=js.s+' '+(js.s>=300?js.t.slice(0,200):'auth='+js.j?.data?.config?.auth_mode);
const jl=await sfetch('POST',`/widgets/${encodeURIComponent(K.key)}/sessions/jwt`,{origin:jo,ws:js.j?.data?.session,body:{token:sign(claims({sub:'qa-hwa-jwt-1',email:'qa.hwa.jwt1@example.com',name:'QA HWA JWT 1',org:{id:'11111111-2222-4333-8444-5555555512a1',name:'QA HWA Org'}}),SEC)}});o.jwt=jl.s+' hc='+(jl.hc?'yes':'no')+' '+jl.t.replace(/"(session|token)":"[^"]+"/g,'"$1":"<m>"').slice(0,300);
const w=(await O('GET',`/help-centers/${HCW}/widgets/${K.id}`)).j.data;o.jw={auth:w.auth_mode,dept:w.department_id===IDS.DT,origins:w.allowed_origins,enabled:w.is_enabled,ns:w.identity_namespace,secretSet:JSON.stringify(w.jwt||w.secrets||'').slice(0,200)};
return o;
