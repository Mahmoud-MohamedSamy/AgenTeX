eval(fs.readFileSync(path.join(RUN,'scripts/la-lib.js'),'utf8'));const o={};
const K=IDS.JW;const SEC=JSON.parse(fs.readFileSync(FR+'/hwa-jwt-secret.json','utf8')).cur;const jo='http://localhost:8789';const js=await sfetch('POST',`/widgets/${encodeURIComponent(K.key)}/session`,{origin:jo});const jg={ws:js.j?.data?.session,hk:js.j?.data?.help_center_key,origin:jo};
const jl=await sfetch('POST',`/widgets/${encodeURIComponent(K.key)}/sessions/jwt`,{origin:jo,ws:jg.ws,body:{token:sign(claims({sub:'qa-hwa-jwt-1',email:'qa.hwa.jwt1@example.com',name:'QA HWA JWT 1',org:{id:'11111111-2222-4333-8444-5555555512a1',name:'QA HWA Org'}}),SEC)}});jg.hc=jl.hc;
const kb=await V(jg,'GET','kb/search?q=password');const a=(kb.j?.data?.articles||kb.j?.data?.results||arr(kb.j?.data))[0];o.kb=kb.s+' '+(a?.title||a?.name||JSON.stringify(kb.j?.data).slice(0,120));
if(a?.id){const v=await V(jg,'GET','kb/articles/'+(a.id));o.article=v.s}
const t=await file(jg,'QA HWA DIR E2E-1 after article');const w=await waitOwner(t.tid,40);o.owner='#'+t.num+' '+w.owner;
const rp=await agentDo('A2','POST','/desk/tickets/'+t.tid+'/replies',{to:['qa.hwa.jwt1@example.com'],subject:'Re: QA HWA DIR E2E-1 after article',body_html:'<p>QA HWA E2E-1 agent reply (test, will be deleted).</p>'});o.agentReply=rp.s+' '+JSON.stringify(rp.j?.error||'').slice(0,150);
await sleep(8000);const mine=await V(jg,'GET','tickets?tab=mine&status=all');const pt=(mine.j?.data?.tickets||[]).find(x=>x.number==t.num);const d=await V(jg,'GET','tickets/'+pt.id);o.visitorSees=d.s+' replyVisible='+/E2E-1 agent reply/.test(d.t)+' assignee='+pt.assignee?.name+' reply_count='+pt.reply_count;
save('laneA-e2e.json',o);return o;
