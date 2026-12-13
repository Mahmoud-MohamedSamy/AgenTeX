eval(fs.readFileSync(path.join(RUN,'scripts/la-lib.js'),'utf8'));const o={};const g=await guest();const G={email:'qa.hwa.guest@example.com','contact.last_name':'QA HWA Guest'};
o.off=await setP({A2:'off'});const r=await file(g,'QA HWA DIR T-09 A2 offline b',G);await sleep(7000);o['T-09']='#'+r.num+' owner='+(await ownOf(r.tid));o.on=await setP({A2:'on'});
const K=IDS.JW;const SEC=JSON.parse(fs.readFileSync(FR+'/hwa-jwt-secret.json','utf8')).cur;const jo='http://localhost:8789';const js=await sfetch('POST',`/widgets/${encodeURIComponent(K.key)}/session`,{origin:jo});const jg={ws:js.j?.data?.session,hk:js.j?.data?.help_center_key,origin:jo};
const jl=await sfetch('POST',`/widgets/${encodeURIComponent(K.key)}/sessions/jwt`,{origin:jo,ws:jg.ws,body:{token:sign(claims({sub:'qa-hwa-jwt-1',email:'qa.hwa.jwt1@example.com',name:'QA HWA JWT 1',org:{id:'11111111-2222-4333-8444-5555555512a1',name:'QA HWA Org'}}),SEC)}});jg.hc=jl.hc;
const mine=await V(jg,'GET','tickets?tab=mine&status=all');o.mine=mine.s+' '+mine.t.replace(/"(session|token)":"[^"]+"/g,'').slice(0,700);
const d2=(await O('GET',`/desk/departments/${IDS.DT2}`)).j?.data;o.dt2vis=d2?.visibility;
return o;
