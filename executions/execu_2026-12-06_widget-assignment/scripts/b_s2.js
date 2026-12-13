const A=S('Mahmoud TAVI');const H={'x-app-key':'salesiq'};const o={};const st=JSON.parse(fs.readFileSync(RUN+'/out/laneB-state.json','utf8'));
const b=await A('POST','/salesiq/brands',{name:'QA HWA Brand',timezone:'Africa/Cairo',languages:['en'],default_language:'en',working_hours_mode:'allday',department_ids:[st.dept]},H);o.brand=b.s+' '+(b.s<300?b.j.data.id:b.t.slice(0,400));
if(b.s<300){st.brand=b.j.data.id;ledger(`LANE B: Omnichannel brand "QA HWA Brand" ${st.brand} — DELETE at cleanup`)}
const ids=JSON.parse(fs.readFileSync(RUN+'/out/laneB-ids.json','utf8'));
const em=arr((await A('GET','/iam/users?app_key=desk&limit=200')).j?.data);st.ops={};
for(const n of ['QA Team 1','Mahmoud Mohamed','Dev Team 2']){const e=em.find(x=>x.userId===ids[n])?.email;const r=await A('POST','/salesiq/operators',{email:e,grants:[],department_ids:[st.dept]},H);o[n]=r.s+' '+(r.s<300?JSON.stringify((({user_id,department_ids,invitation_status,current_status})=>({user_id,department_ids,invitation_status,current_status}))(r.j.data||{})):r.t.slice(0,300));
 if(r.s<300){st.ops[n]=r.j.data?.user_id||ids[n];ledger(`LANE B: ${n} added as Omnichannel operator in QA HWA Chat Dept — REMOVE operator at cleanup`)}}
fs.writeFileSync(RUN+'/out/laneB-state.json',JSON.stringify(st));return o;
