(async()=>{const {A,M,S,ids,ST,save,LEADS,mkLead,getLead,mkGroup,arr,err,sleep,led,rec}=require('./lib2.js');const D='5a26c8b0-a170-487a-ac10-65dab792715d';
const r1=await mkLead(A,'QA SR EX Rule');const r2=await mkLead(A,'QA SR EX Group');console.log('leads',r1.s,r2.s);
const rr=await A('POST','/modules/'+LEADS+'/sharing-rules',{name:'QA SR EX Rule',rule_type:'criteria',target:{kind:'user',id:ids.m1515},access_level:'read',superiors_allowed:false,is_active:true,criteria:[{field:'first_name',operator:'equals',value:'QA SR EX Rule'}],criteria_pattern:'1'});
let rid=rr.j&&rr.j.data&&(rr.j.data.id||rr.j.data.rule&&rr.j.data.rule.id);console.log('rule',rr.s,err(rr));
if(rr.s>=400){const r3=await A('POST','/modules/'+LEADS+'/sharing-rules',{name:'QA SR EX Rule',rule_type:'criteria',target:{kind:'org_unit',id:ids.hr},access_level:'read',superiors_allowed:false,is_active:true,criteria:[{field:'first_name',operator:'equals',value:'QA SR EX Rule'}],criteria_pattern:'1'});rid=r3.j&&r3.j.data&&(r3.j.data.id||r3.j.data.rule&&r3.j.data.rule.id);console.log('rule hr',r3.s,err(r3));}
if(rid){ST.exRule=rid;save();led('- rule QA SR EX Rule '+rid);}
const g=await mkGroup('gEX','QA SR EX Group',[{kind:'user',id:ids.m1515}]);
const sh=await A('PUT','/modules/'+LEADS+'/records/'+r2.id+'/shares',{shares:[{principal:{kind:'user_group',id:g},access:'read'}],notify:false});console.log('group share',sh.s,err(sh));
await sleep(30000);
for(const n of ['QA SR EX Rule','QA SR EX Group'])console.log('M get',n,(await getLead(M,ST.leads[n]))._s);
const dim=k=>({dataset_id:D,field_key:k,grain:null,path:null,date_part:null,range:null});
const spec={dimensions:[dim('first_name'),dim('owner')],measures:[],filters:[{dataset_id:D,field_key:'first_name',operator:'starts_with',value:'QA SR EX'}],sort:[],limit:100,where:null,row_groups:[],column_groups:null,show_detail_rows:true,show_sub_totals:false,show_grand_total:false,base_dataset_id:D,ir_version:14};
for(let i=0;i<4;i++){const q=await M('POST','/reporting/query',{query_spec:spec});if(q.s>=500){await sleep(5000);continue;}console.log('M report',q.s,JSON.stringify(q.j&&q.j.data&&q.j.data.data&&q.j.data.data.rows),JSON.stringify(q.j.data.data.warnings));break;}
const l=await M('GET','/modules/'+LEADS+'/records?q=QA%20SR%20EX&per_page=50');console.log('M list',[...new Set(JSON.stringify(l.j).match(/QA SR EX [A-Za-z]+/g)||[])].join(', '));
})();
