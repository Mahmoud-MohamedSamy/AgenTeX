// NDC-3486 + NDC-3497 retest; no state-file writes (ledger only)
const R=require('./run.js');const {U,ids,rec,led,err,sleep,LEADS,vals,arr}=R;
const D='5a26c8b0-a170-487a-ac10-65dab792715d';const dim=k=>({dataset_id:D,field_key:k,grain:null,path:null,date_part:null,range:null});
(async()=>{
const g=await U.ADM('POST','/iam/groups',{name:'QA SR J Grp',members:[{kind:'user',id:ids.M}]});const gid=g.j.data.group_id;led('group QA SR J Grp '+gid);
// 3486
const reps=arr((await U.ADM('GET','/reporting/reports?per_page=50')).j.data);const rp=reps.find(x=>x.owner_id===ids.owner&&x.can_manage_sharing);
const sh=await U.ADM('POST','/reporting/reports/'+rp.id+'/shares',{principal_id:gid,principal_type:'user_group',permission:'view',drill_down:false,drill_through:false,underlying_data:false,export:false});
let shid=null;if(sh.s<300){led('report share group on '+rp.id);const all=arr((await U.ADM('GET','/reporting/reports/'+rp.id+'/shares')).j.data.data||[]);const x=all.find(s=>s.principal_id===gid);shid=x&&x.id;}
const mv=await U.M('GET','/reporting/reports/'+rp.id);
rec('K4 report (NDC-3486)',sh.s<300&&mv.s===200?'Pass':'Fail','Share a report with a group -> '+sh.s+' '+err(sh).slice(0,120)+'; member M opens it -> '+mv.s);
if(shid){const dl=await U.ADM('DELETE','/reporting/shares/'+shid);led('report share removed '+dl.s);}
// 3497: leads shared to M directly, via group, via criteria-less owner rule? (rules locked by background run) -> direct + group shares only
const mk=async n=>{const r=await U.ADM('POST','/modules/'+LEADS+'/records',{data:vals({first_name:n,last_name:'Reg',single_line_3_9:'x'})});const id=r.j.data.id;led('record '+n+' '+id+' by ADM');return id;};
const a=await mk('QA SR J Direct'),b=await mk('QA SR J ViaGroup'),c=await mk('QA SR J Hidden');
await U.ADM('PUT','/modules/'+LEADS+'/records/'+a+'/shares',{shares:[{principal:{kind:'user',id:ids.M},access:'read'}],notify:false});await U.ADM('PUT','/modules/'+LEADS+'/records/'+b+'/shares',{shares:[{principal:{kind:'user_group',id:gid},access:'read'}],notify:false});led('shares J Direct->M, J ViaGroup->group');
await sleep(5000);
const spec={dimensions:[dim('first_name')],measures:[],filters:[{dataset_id:D,field_key:'first_name',operator:'starts_with',value:'QA SR J'}],sort:[],limit:100,where:null,row_groups:[],column_groups:null,show_detail_rows:true,show_sub_totals:false,show_grand_total:false,base_dataset_id:D,ir_version:14};
let q;for(let i=0;i<4;i++){q=await U.M('POST','/reporting/query',{query_spec:spec});if(q.s<500)break;await sleep(5000);}
const got=[...new Set(q.t.match(/QA SR J [A-Za-z]+/g)||[])];const lst=await U.M('GET','/modules/'+LEADS+'/records?q=QA%20SR%20J&per_page=50');const inList=[...new Set(lst.t.match(/QA SR J [A-Za-z]+/g)||[])];
rec('J6 (NDC-3497)',got.includes('QA SR J Direct')&&got.includes('QA SR J ViaGroup')&&!got.includes('QA SR J Hidden')?'Pass':'Fail','M report rows: '+(got.join(', ')||'none')+' | M list view: '+inList.join(', ')+' | warnings '+JSON.stringify(q.j&&q.j.data&&q.j.data.data&&q.j.data.data.warnings||'').slice(0,80));
// notes follow parent (J11)
const nt=await U.ADM('POST','/modules/'+LEADS+'/records/'+a+'/notes',{content:'QA SR J note'});const nh=await U.ADM('POST','/modules/'+LEADS+'/records/'+c+'/notes',{content:'QA SR J note hidden'});
const mn=await U.M('GET','/modules/'+LEADS+'/records/'+a+'/notes');const mh=await U.M('GET','/modules/'+LEADS+'/records/'+c+'/notes');
rec('J11',mn.s===200&&/QA SR J note/.test(mn.t)&&mh.s>=403?'Pass':'Check','Notes: M reads shared lead notes '+mn.s+', hidden lead notes '+mh.s+' (note create '+nt.s+'/'+nh.s+')');
// J10 search API + L1/L2 IDOR + enumeration
const se=await U.M('GET','/search?q=QA%20SR%20J&per_page=50');rec('J3','Info','M /search "QA SR J" '+se.s+': '+[...new Set(se.t.match(/QA SR J [A-Za-z]+/g)||[])].join(', ')+' (index delay applies to new records)');
const e1=await U.M('GET','/modules/'+LEADS+'/records/'+c);const e2=await U.M('GET','/modules/'+LEADS+'/records/00000000-0000-4000-8000-000000000000');
const p1=await U.M('PATCH','/modules/'+LEADS+'/records/'+c,{data:vals({single_line_3_9:'hack'})});const d1=await U.M('DELETE','/modules/'+LEADS+'/records/'+c);
rec('L1',p1.s>=403&&d1.s>=403&&e1.s>=403?'Pass':'Fail','M on hidden lead: GET '+e1.s+', PATCH '+p1.s+', DELETE '+d1.s);
rec('L2',e1.s===e2.s&&err(e1)===err(e2)?'Pass':'Fail','Hidden id vs random id: '+e1.s+' "'+err(e1).slice(0,60)+'" vs '+e2.s+' "'+err(e2).slice(0,60)+'"');
// cleanup J
for(const [n,id] of [['J Direct',a],['J ViaGroup',b],['J Hidden',c]]){await U.ADM('DELETE','/modules/'+LEADS+'/records/'+id+'/shares');const d=await U.ADM('DELETE','/modules/'+LEADS+'/records/'+id);led('deleted record QA SR '+n+' '+d.s);}
const dg=await U.ADM('DELETE','/iam/groups/'+gid);led('deleted group QA SR J Grp '+dg.s);
})();
