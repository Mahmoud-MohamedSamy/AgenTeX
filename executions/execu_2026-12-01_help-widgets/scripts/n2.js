eval(fs.readFileSync(path.join(RUN,'scripts/pub.js'),'utf8').replace(/^const /gm,'var ').replace(/^(async )?function (\w+)/gm,(m,a,n)=>'var '+n+'='+(a||'')+'function '));
const O=P('owner');const A=P('agent');const WT=S('ndc-staging-owner');const o={};const sc='b4e31587-da8f-0c43-bb9b-8a3ca119ab78';
o.profile=(await O('POST',`/iam/users/${AGID}/profiles`,{profile_id:'44444444-4444-4444-4444-444444444402',scope_id:sc})).s;ledger('PROD R3: mahmoud Desk Agent profile — REMOVE');
o.agents=(await O('PUT',`/desk/departments/${SUPPORT}/agents`,{agent_user_ids:[OWNID,AGID]})).s;ledger('PROD R3: Support agents [OWN, mahmoud] — REVERT [OWN]');
const AGs=u=>({kind:'agent',user_id:u,team_id:null});
const d=await O('POST','/desk/assignment-rules',{type:'direct',name:'QA HW DIRECT to mahmoud',description:'QA help widgets R3',is_active:true,execute_on:['create'],targets:[{criteria:{conditions:[{field_key:'subject',operator:'starts_with',value:'QA HW DIRECT'}],pattern:'1'},coming_to_department_id:SUPPORT,move_to_department_id:null,assign:AGs(AGID)}]});
o.direct=d.s+' '+(d.j?.data?.id||d.t.slice(0,300));if(d.s<300)ledger(`PROD R3: direct rule ${d.j.data.id} — DELETE`);
const rr=await O('POST','/desk/assignment-rules',{type:'round_robin',department_id:SUPPORT,name:'QA HW RRS both',description:'QA help widgets R3',is_active:true,execute_on:['create'],targets:[{criteria:{conditions:[{field_key:'subject',operator:'starts_with',value:'QA HW RRS'}],pattern:'1'},method:'sequential',pool:{kind:'agents',user_ids:[OWNID,AGID],team_id:null,excluded_user_ids:[]}}]});
o.rr=rr.s+' '+(rr.j?.data?.id||rr.t.slice(0,300));if(rr.s<300)ledger(`PROD R3: RR rule ${rr.j.data.id} — DELETE`);
for(const x of [O,A]){await x('PUT','/desk/agents/me/presence',{channels:{email:true,chat:true,phone:false}});await x('POST','/desk/agents/me/presence/heartbeat',{active:true})}
const s=await wtSignIn(WT);const nums=[];
for(const subj of ['QA HW DIRECT 1 (WT)','QA HW RRS 1 (WT)','QA HW RRS 2 (WT)','QA HW RRS 3 (WT)','QA HW RRS 4 (WT)']){for(const x of [O,A])await x('POST','/desk/agents/me/presence/heartbeat',{active:true});const t=await fileTicket(s,'974e6155-3cf8-45fc-a151-db8fc3a20f42',subj);nums.push(String(t.num));ledger(`PROD R3: ticket #${t.num} "${subj}"`);await sleep(2500)}
await sleep(6000);const tk=await ticketsByNum(O,nums);o.result=Object.values(tk).sort((a,b)=>a.ticket_number-b.ticket_number).map(f=>f.ticket_number+' '+f.subject+' → '+(f.owner===OWNID?'Owner':f.owner===AGID?'Mahmoud':(f.owner||'unassigned')));
fs.writeFileSync(RUN+'/out/r3-tickets.json',JSON.stringify(Object.values(tk).map(f=>({n:f.ticket_number,id:f.id,subject:f.subject}))));return o;
