eval(fs.readFileSync(path.join(RUN,'scripts/pub.js'),'utf8').replace(/^const /gm,'var ').replace(/^(async )?function (\w+)/gm,(m,a,n)=>'var '+n+'='+(a||'')+'function '));
const SEC=JSON.parse(fs.readFileSync(FR+'/qa-secret.json','utf8')).cur;const O=P('owner');const o={};const FORM='4637be59-24ae-43de-8c76-30325543b494';
const rb={type:'round_robin',department_id:PUB,name:'QA HW RR both agents',description:'QA help widgets run',is_active:true,execute_on:['create'],targets:[{criteria:{conditions:[{field_key:'subject',operator:'starts_with',value:'QA HW RRB'}],pattern:'1'},method:'sequential',pool:{kind:'agents',user_ids:[OWNID,AGID],team_id:null,excluded_user_ids:[]}}]};
const c=await O('POST','/desk/assignment-rules',rb);o.rule=c.s+' '+(c.j?.data?.id||c.t.slice(0,300));if(c.s<300){ledger(`PROD: assignment rule "QA HW RR both agents" ${c.j.data.id} — DELETE`);fs.writeFileSync(RUN+'/out/rr-rule.json',JSON.stringify(c.j.data))}
const s=await signIn(KEYS.qa,{sub:'qa-user-1',email:'qa.hw.user1@example.com'},SEC);const nums=[];
for(let i=1;i<=4;i++){const t=await fileTicket(s,FORM,'QA HW RRB '+i);nums.push(t.num);if(t.num)ledger(`PROD: ticket #${t.num} "QA HW RRB ${i}"`);await sleep(1500)}
await sleep(5000);const t=await ticketsByNum(O,nums);o.result=Object.values(t).sort((a,b)=>a.ticket_number-b.ticket_number).map(f=>f.ticket_number+' '+f.subject+' → '+(f.owner===OWNID?'OWN':f.owner===AGID?'AG2':f.owner));
// I7 inactive rule
const rr=JSON.parse(fs.readFileSync(RUN+'/out/rr-rule.json','utf8'));const off=await O('PUT',`/desk/assignment-rules/${rr.id}/active`,{is_active:false,version:rr.version});o.I7_off=off.s;
const t2=await fileTicket(s,FORM,'QA HW RRB 5 inactive');ledger(`PROD: ticket #${t2.num} "QA HW RRB 5 inactive"`);await sleep(5000);const t3=await ticketsByNum(O,[t2.num]);o.I7=Object.values(t3).map(f=>f.ticket_number+' → '+(f.owner||'unassigned'));
const on=await O('PUT',`/desk/assignment-rules/${rr.id}/active`,{is_active:true,version:off.j?.data?.version||rr.version+1});o.I7_backOn=on.s;
return o;
