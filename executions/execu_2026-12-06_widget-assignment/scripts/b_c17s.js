eval(fs.readFileSync(RUN+'/scripts/b-lib.js','utf8'));const o={};
const m=await ADM('PUT',`/salesiq/desk-integration/departments/${ST.dept}`,{mode:'mapped',desk_department_id:ST.deskDept},H);o.map=m.s+' '+m.t.slice(0,250);
const g=(await ADM('GET','/salesiq/desk-integration',undefined,H)).j.data;save('laneB-desk-integration-before.json',g);
const p=await ADM('PUT','/salesiq/desk-integration',{auto_convert:'missed',row_version:g.row_version},H);o.conv=p.s+' '+(p.s>=300?p.t.slice(0,300):p.j.data.auto_convert);
if(p.s<300)ledger('LANE B: Desk integration auto_convert none → missed (tenant setting; only mapped depts convert; QA HWA Chat Dept mapped → QA HWA Dept C) — restore to none at cleanup');
if(m.s<300)ledger('LANE B: QA HWA Chat Dept Desk mapping → mapped QA HWA Dept C (dept deleted at cleanup)');
const base={type:'direct',name:'QA HWA C17 missed chat ticket to Mahmoud TAVI',description:'QA HWA lane B',is_active:true,execute_on:['create'],targets:[{coming_to_department_id:ST.deskDept,move_to_department_id:null,assign:{kind:'agent',user_id:IDS['Mahmoud TAVI'],team_id:null}}]};
for(const crit of [{conditions:[],pattern:''},null]){const b=JSON.parse(JSON.stringify(base));b.targets[0].criteria=crit;const r=await ADM('POST','/desk/assignment-rules',b);o['rule_'+(crit?'empty':'null')]=r.s+' '+r.t.slice(0,250);if(r.s<300){o.ruleId=r.j.data.id;ledger('LANE B: Desk direct rule "QA HWA C17 missed chat ticket to Mahmoud TAVI" '+r.j.data.id+' in QA HWA Dept C — DELETE at cleanup');break}}
return o;
