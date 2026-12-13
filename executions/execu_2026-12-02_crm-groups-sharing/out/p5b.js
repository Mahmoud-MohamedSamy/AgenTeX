(async()=>{const {A,M,S,ids,ST,LEADS,getLead,arr,err,sleep}=require('./lib2.js');const D='5a26c8b0-a170-487a-ac10-65dab792715d';const g3=ST.leads['QA SR GS Sales'];
const ou=async()=>{const r=await A('GET','/iam/users/'+ids.m1515);const s=JSON.stringify(r.j&&r.j.data);return (s.match(/"org_unit[a-z_]*":("[^"]*"|\{[^}]*\}|null)/g)||[]).join(' ').slice(0,200);};
console.log('M org now:',await ou());
// rule off: does M (HR) still see S's lead?
const rl=arr((await A('GET','/modules/'+LEADS+'/sharing-rules')).j.data.rules).find(x=>x.id===ST.gsRule);
const off=await A('PATCH','/modules/'+LEADS+'/sharing-rules/'+ST.gsRule+'/active',{is_active:false,row_version:rl.row_version});console.log('rule off',off.s,err(off).slice(0,100));await sleep(8000);
console.log('M (HR) sees Sales lead with rule off',(await getLead(M,g3))._s);
const rl2=arr((await A('GET','/modules/'+LEADS+'/sharing-rules')).j.data.rules).find(x=>x.id===ST.gsRule);
const on=await A('PATCH','/modules/'+LEADS+'/sharing-rules/'+ST.gsRule+'/active',{is_active:true,row_version:rl2.row_version});console.log('rule on',on.s);await sleep(8000);
console.log('M (HR) sees Sales lead with rule on',(await getLead(M,g3))._s);
// move M to Team 2 (below HR), rule targets HR only
const mv=await A('PATCH','/iam/users/'+ids.m1515,{org_unit_id:ids.team2});console.log('move M to Team 2',mv.s,'| org now:',await ou());
for(let i=0;i<10;i++){const s=(await getLead(M,g3))._s;if(s===403||i===9){console.log('M (Team 2) sees Sales lead',s,'after',i*3,'s');break;}await sleep(3000);}
const mv2=await A('PATCH','/iam/users/'+ids.m1515,{org_unit_id:ids.sales});console.log('move M to Sales',mv2.s,'| org now:',await ou());
for(let i=0;i<10;i++){const s=(await getLead(M,g3))._s;if(s===403||i===9){console.log('M (Sales) sees Sales lead',s,'after',i*3,'s');break;}await sleep(3000);}
console.log('M (Sales) sees owner Hidden lead',(await getLead(M,ST.leads['QA SR GS Hidden']))._s);
console.log('S sees M-unrelated? S sees owner Hidden',(await getLead(S,ST.leads['QA SR GS Hidden']))._s);
const back=await A('PATCH','/iam/users/'+ids.m1515,{org_unit_id:ids.hr});console.log('move M back to HR',back.s,'| org now:',await ou());
for(let i=0;i<10;i++){const s=(await getLead(M,g3))._s;if(s===200||i===9){console.log('M (HR) sees Sales lead',s,'after',i*3,'s');break;}await sleep(3000);}
// dashboard batch with key
const dim=k=>({dataset_id:D,field_key:k,grain:null,path:null,date_part:null,range:null});
const spec={dimensions:[dim('first_name')],measures:[],filters:[{dataset_id:D,field_key:'first_name',operator:'starts_with',value:'QA SR GS'}],sort:[],limit:100,where:null,row_groups:[],column_groups:null,show_detail_rows:true,show_sub_totals:false,show_grand_total:false,base_dataset_id:D,ir_version:14};
for(const [n,c] of [['owner',A],['M',M]])for(let i=0;i<4;i++){const q=await c('POST','/reporting/query/batch',{items:[{key:'w1',query_spec:spec}]});if(q.s>=500){await sleep(5000);continue;}console.log('dashboard batch',n,q.s,[...new Set(JSON.stringify(q.j).match(/QA SR GS [A-Za-z]+/g)||[])].join(', ')||'none',q.s>=400?err(q).slice(0,200):'');break;}
// search on old data
for(const q of ['test lead for quick action','QA SR GS']){const o=await A('GET','/search?q='+encodeURIComponent(q));console.log('search owner "'+q+'"',o.s,JSON.stringify(o.j).slice(0,250));}
})();
