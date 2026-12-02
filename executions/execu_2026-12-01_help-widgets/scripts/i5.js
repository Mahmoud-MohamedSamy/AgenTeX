eval(fs.readFileSync(path.join(RUN,'scripts/pub.js'),'utf8').replace(/^const /gm,'var ').replace(/^(async )?function (\w+)/gm,(m,a,n)=>'var '+n+'='+(a||'')+'function '));
const SEC=JSON.parse(fs.readFileSync(FR+'/qa-secret.json','utf8')).cur;const O=P('owner');const o={};const FORM='4637be59-24ae-43de-8c76-30325543b494';
const pr=(await O('GET',`/desk/departments/${PUB}/round-robin-preferences`)).j.data;const u=await O('PUT',`/desk/departments/${PUB}/round-robin-preferences`,{...pr,assign_to_offline_agents:true});o.prefs=u.s+' '+(u.s<300?'offline='+u.j?.data?.assign_to_offline_agents:u.t.slice(0,200));
const s=await signIn(KEYS.qa,{sub:'qa-user-1',email:'qa.hw.user1@example.com'},SEC);const nums=[];
for(const subj of ['QA HW RR 5','QA HW RR 6','QA HW RR 7','QA HW RR 8','QA HW RULE 3']){const t=await fileTicket(s,FORM,subj);nums.push(t.num);if(t.num)ledger(`PROD: ticket #${t.num} "${subj}" (QA widget)`);await sleep(1500)}
await sleep(6000);const t=await ticketsByNum(O,nums.concat(['58','59','60','61','62','63']));const who=id=>id===OWNID?'OWN':id===AGID?'AG2':id;
o.result=Object.values(t).sort((a,b)=>a.ticket_number-b.ticket_number).map(f=>f.ticket_number+' '+f.subject+' → '+who(f.owner));fs.writeFileSync(RUN+'/out/i5-nums.json',JSON.stringify(nums));
return o;
