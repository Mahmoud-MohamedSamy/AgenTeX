eval(fs.readFileSync(path.join(RUN,'scripts/la-lib.js'),'utf8'));const o={};
const K=IDS.JW;const SEC=JSON.parse(fs.readFileSync(FR+'/hwa-jwt-secret.json','utf8')).cur;const jo='http://localhost:8789';const js=await sfetch('POST',`/widgets/${encodeURIComponent(K.key)}/session`,{origin:jo});const jg={ws:js.j?.data?.session,hk:js.j?.data?.help_center_key,origin:jo};
const jl=await sfetch('POST',`/widgets/${encodeURIComponent(K.key)}/sessions/jwt`,{origin:jo,ws:jg.ws,body:{token:sign(claims({sub:'qa-hwa-jwt-1',email:'qa.hwa.jwt1@example.com',name:'QA HWA JWT 1',org:{id:'11111111-2222-4333-8444-5555555512a1',name:'QA HWA Org'}}),SEC)}});jg.hc=jl.hc;
const mine=await V(jg,'GET','tickets?tab=mine&status=all');const pt=(mine.j?.data?.tickets||[]).find(x=>x.number=='7875');const tid=IDS.tids['7875'];
const tk=await V(jg,'GET',`tickets/${pt.id}`);o.view=tk.s+' '+(tk.s>=300?tk.t.slice(0,200):'ok');
for(let i=0;i<3;i++){const rp=await V(jg,'POST',`tickets/${pt.id}/replies`,{client_reply_id:crypto.randomUUID(),body_text:'QA HWA visitor reply from widget (T-13) try '+(i+1),upload_ids:[]});o['reply'+i]=rp.s+' '+(rp.s>=300?rp.t.slice(0,160):'');if(rp.s<300)break;await sleep(20000)}
// control: same reply on the shared? no — control: Desk-side update (admin changes priority)
const w=await waitOwner(tid,30);o.afterReply=w.owner;
if(w.owner==='unassigned'){const pr=await O('PATCH','/modules/'+TM+'/records/'+tid,{data:[{field:'priority',value:enc('low')}]});o.adminUpdate=pr.s;const w2=await waitOwner(tid,30);o.afterAdminUpdate=w2.owner}
o.hist=(await hist(tid)).slice(-3);return o;
