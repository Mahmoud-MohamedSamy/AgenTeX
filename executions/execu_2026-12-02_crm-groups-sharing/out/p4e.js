(async()=>{const {A,M,ids,ST,save,LEADS,getLead,err,sleep,led}=require('./lib2.js');const D='5a26c8b0-a170-487a-ac10-65dab792715d';
const r3=await A('POST','/modules/'+LEADS+'/sharing-rules',{name:'QA SR EX Rule',rule_type:'criteria',target:{kind:'user_group',id:ST.gEX},access_level:'read',superiors_allowed:false,is_active:true,criteria:[{field:'first_name',operator:'equals',value:'QA SR EX Rule'}]});const rid=r3.j&&r3.j.data&&(r3.j.data.id||r3.j.data.rule&&r3.j.data.rule.id);console.log('rule',r3.s,err(r3));if(rid){ST.exRule=rid;save();led('- rule QA SR EX Rule '+rid);}
for(let i=0;i<20;i++){const g=await getLead(M,ST.leads['QA SR EX Rule']);if(g._s===200){console.log('M get Rule lead 200 after',i*5,'s');break;}await sleep(5000);}
const dim=k=>({dataset_id:D,field_key:k,grain:null,path:null,date_part:null,range:null});
const spec={dimensions:[dim('first_name'),dim('owner')],measures:[],filters:[{dataset_id:D,field_key:'first_name',operator:'starts_with',value:'QA SR EX'}],sort:[],limit:100,where:null,row_groups:[],column_groups:null,show_detail_rows:true,show_sub_totals:false,show_grand_total:false,base_dataset_id:D,ir_version:14};
for(let i=0;i<4;i++){const q=await M('POST','/reporting/query',{query_spec:spec});if(q.s>=500){await sleep(5000);continue;}console.log('M report',q.s,JSON.stringify(q.j.data.data.rows));break;}
})();
