const O=P('owner');const A=P('agent');const H={'x-app-key':'salesiq'};const o={};
const del=async(id,type,dep)=>{const l=(await O('GET',`/desk/assignment-rules?type=${type}${dep?'&department_id='+dep:''}`)).j?.data?.rules||[];const x=l.find(r=>r.id===id);return x?(await O('DELETE',`/desk/assignment-rules/${id}?version=${x.version}`)).s:'nf'};
o.direct=await del('a0fafaf7-984a-4b8a-bd90-6e525858b95f','direct');o.rr=await del('537e488b-d384-4d5e-a46e-eccb372b5f3d','round_robin',SUPPORT);
o.supportAgents=(await O('PUT',`/desk/departments/${SUPPORT}/agents`,{agent_user_ids:[OWNID]})).s;
o.profile=(await O('DELETE',`/iam/users/${AGID}/profiles/44444444-4444-4444-4444-444444444402?scopeId=b4e31587-da8f-0c43-bb9b-8a3ca119ab78`)).s;
for(const [n,x] of [['own',O],['ag',A]]){o['presence_'+n]=(await x('POST','/desk/agents/me/presence/sign-out',{})).s;o['avail_'+n]=(await x('PUT','/salesiq/operators/me/availability',{status:'offline'},H)).s}
const rr=JSON.parse(fs.readFileSync(RUN+'/out/r3-route-rule.json','utf8'));o.routeRule=(await O('DELETE',`/salesiq/settings/chat-routing/${rr.id}`,undefined,H)).s;
o.mahDepts=(await O('PUT',`/salesiq/operators/${AGID}/departments`,{department_ids:JSON.parse(fs.readFileSync(RUN+'/out/r3-mahmoud-depts.json','utf8'))},H)).s;
const convs=arr((await O('GET','/salesiq/conversations?limit=30',undefined,H)).j?.data).filter(c=>/^2026-12-02T11:[2-5]/.test(c.created_at||'')&&/ndc-staging-owner|QA Team 1/.test(c.visitor_display_name||''));o.convs=convs.map(c=>c.visitor_display_name+' '+c.created_at.slice(11,16));
for(const c of convs)await O('POST',`/salesiq/conversations/${c.conversation_id}/close`,{},H);if(convs.length)o.convDel=(await O('POST','/salesiq/conversations/bulk/delete',{conversation_ids:convs.map(c=>c.conversation_id)},H)).s;
const tk=JSON.parse(fs.readFileSync(RUN+'/out/r3-tickets.json','utf8'));o.tickets=[];for(const t of tk)o.tickets.push(t.n+':'+(await O('DELETE',`/modules/${TMOD}/records/${t.id}`)).s);
ledger('CLEANUP R3: '+JSON.stringify(o).slice(0,700));return o;
