eval(fs.readFileSync(path.join(RUN,'scripts/pub.js'),'utf8').replace(/^const /gm,'var ').replace(/^(async )?function (\w+)/gm,(m,a,n)=>'var '+n+'='+(a||'')+'function '));
const SEC=JSON.parse(fs.readFileSync(FR+'/qa-secret.json','utf8')).cur;const O=P('owner');const o={};const FORM='4637be59-24ae-43de-8c76-30325543b494';
const rb={type:'round_robin',department_id:PUB,name:'QA HW rule PUB to mahmoud',description:'QA help widgets run',is_active:true,execute_on:['create'],targets:[{criteria:{conditions:[{field_key:'subject',operator:'starts_with',value:'QA HW RULE'}],pattern:'1'},method:'sequential',pool:{kind:'agents',user_ids:[AGID],team_id:null,excluded_user_ids:[]}}]};
const c=await O('POST','/desk/assignment-rules',rb);o.rule=c.s+' '+(c.j?.data?.id||c.t.slice(0,200));if(c.s<300)ledger(`PROD: assignment rule "QA HW rule PUB to mahmoud" ${c.j.data.id} in QA HW Dept Public — DELETE`);
const s=await signIn(KEYS.qa,{sub:'qa-user-1',email:'qa.hw.user1@example.com'},SEC);
const host={app:'qa-host',page:'http://localhost:8787/qa-host-main.html',build:'qa-1',browser:'node'};
const nums=[];
for(const subj of ['QA HW RR 1','QA HW RR 2','QA HW RR 3','QA HW RR 4','QA HW RULE 1','QA HW RULE 2']){const t=await fileTicket(s,FORM,subj,{host});nums.push([subj,t.s,t.num]);if(t.num)ledger(`PROD: ticket #${t.num} "${subj}" (QA widget)`);await sleep(1500)}
o.filed=nums;fs.writeFileSync(RUN+'/out/i1-nums.json',JSON.stringify(nums));
await sleep(5000);
const l=await O('GET',`/desk/tickets?department_id=${PUB}&limit=50`);const tl=arr(l.j?.data);o.listKeys=Object.keys(tl[0]||{}).join(',');
o.tickets=tl.map(t=>[t.ticket_number,t.subject,t.assignee_id?.slice(0,8)||t.owner_id?.slice(0,8)||t.assignee?.name,t.channel,t.contact_id?.slice(0,8),t.account_id?.slice(0,8)]);
return o;
