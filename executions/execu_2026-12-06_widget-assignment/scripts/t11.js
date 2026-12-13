eval(fs.readFileSync(path.join(RUN,'scripts/la-lib.js'),'utf8'));const o={};
const K=IDS.JW;const SEC=JSON.parse(fs.readFileSync(FR+'/hwa-jwt-secret.json','utf8')).cur;const jo='http://localhost:8789';const js=await sfetch('POST',`/widgets/${encodeURIComponent(K.key)}/session`,{origin:jo});const jg={ws:js.j?.data?.session,hk:js.j?.data?.help_center_key,origin:jo};
const jl=await sfetch('POST',`/widgets/${encodeURIComponent(K.key)}/sessions/jwt`,{origin:jo,ws:jg.ws,body:{token:sign(claims({sub:'qa-hwa-jwt-1',email:'qa.hwa.jwt1@example.com',name:'QA HWA JWT 1',org:{id:'11111111-2222-4333-8444-5555555512a1',name:'QA HWA Org'}}),SEC)}});jg.hc=jl.hc;
const t=await file(jg,'QA HWA UPD T-13 jwt');await sleep(6000);o.created='#'+t.num+' owner='+(await ownOf(t.tid));
if(!IDS.R_UPD){const r=await mkRule({type:'direct',name:'QA HWA UPD on update to A3',description:'QA HWA lane A',is_active:true,execute_on:['update'],targets:[{criteria:SW('QA HWA UPD'),coming_to_department_id:IDS.DT,move_to_department_id:null,assign:AG(U.A3)}]});IDS.R_UPD=r.id;saveIds();o.rule=r.s+' '+(r.e||'')}
const mine=await V(jg,'GET','tickets?tab=mine&status=all');const pt=(mine.j?.data?.tickets||[]).find(x=>x.number==t.num);
const rp=await V(jg,'POST',`tickets/${pt.id}/replies`,{client_reply_id:crypto.randomUUID(),body_text:'QA HWA visitor reply from widget (T-13)',upload_ids:[]});o.reply=rp.s+' '+(rp.s>=300?rp.t.slice(0,200):'');
const w=await waitOwner(t.tid,40);o.afterReply=w;o.hist=(await hist(t.tid)).slice(-3);
const x=await getT(t.tid);o.customer_responded=x.customer_responded;o.status=x.status;
return o;
