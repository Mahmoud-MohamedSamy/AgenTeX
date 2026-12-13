const A=S('Mahmoud TAVI');const H={'x-app-key':'salesiq'};const o={};const st=JSON.parse(fs.readFileSync(RUN+'/out/laneB-state.json','utf8'));const ids=JSON.parse(fs.readFileSync(RUN+'/out/laneB-ids.json','utf8'));
const ops=['QA Team 1','Mahmoud Mohamed','Dev Team 2'].map(n=>ids[n]);
const p=await A('PATCH',`/salesiq/departments/${st.dept}`,{name:'QA HWA Chat Dept',is_public:true,is_enabled:true,operator_ids:ops},H);o.patch=p.s+' '+(p.s<300?JSON.stringify(p.j.data.operator_ids):p.t.slice(0,400));
if(p.s<300)ledger('LANE B: QA HWA Chat Dept operator_ids = QA Team 1, Mahmoud Mohamed, Dev Team 2');
for(const n of ['QA Team 1','Mahmoud Mohamed','Dev Team 2']){const g=await A('GET',`/salesiq/operators/${ids[n]}`,undefined,H);o[n]=g.s+' '+(g.s<300?JSON.stringify((({department_ids,current_status,can_take_chats})=>({department_ids,current_status,can_take_chats}))(g.j.data)):'')}
return o;
