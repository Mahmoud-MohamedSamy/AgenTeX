(async()=>{const {A,M,S,ids,ST,save,LEADS,arr,err,led,rec}=require('./lib2.js');const x1=ST.leads['QA SR EX Shared'],x2=ST.leads['QA SR EX Hidden'];const q=encodeURIComponent('QA SR EX');
const has=t=>({shared:/QA SR EX Shared/.test(t||''),hidden:/QA SR EX Hidden/.test(t||'')});


const D='5a26c8b0-a170-487a-ac10-65dab792715d';const dim=k=>({dataset_id:D,field_key:k,grain:null,path:null,date_part:null,range:null});
const spec={dimensions:[dim('first_name'),dim('last_name'),dim('owner')],measures:[],filters:[{dataset_id:D,field_key:'first_name',operator:'starts_with',value:'QA SR EX'}],sort:[],limit:100,where:null,row_groups:[],column_groups:null,show_detail_rows:true,show_sub_totals:false,show_grand_total:false,base_dataset_id:D,ir_version:14};
const c=await A('POST','/reporting/reports',{name:'QA SR EX report',description:'QA SR',dataset_ids:[D],query_spec:spec,viz_spec:{type:'table'}});console.log('report create',c.s,c.t.slice(0,700));const rid=c.j&&c.j.data&&(c.j.data.id||c.j.data.report&&c.j.data.report.id);
if(rid){ST.report=rid;save();led('- report QA SR EX report '+rid);
 const sh=await A('POST','/reporting/reports/'+rid+'/shares',{principal_id:ids.m1515,principal_type:'user',permission:'view',drill_down:false,drill_through:false,underlying_data:true,export:true});console.log('share M',sh.s,err(sh));
 for(const [n,cl] of [['owner',A],['M',M]]){const r=await cl('POST','/reporting/reports/'+rid+'/query',{});console.log('query',n,r.s,JSON.stringify(has(r.t)),r.s>=400?err(r):'');}}
for(const [n,cl] of [['owner',A],['M',M],['S',S]])for(let i=0;i<3;i++){const aq=await cl('POST','/reporting/query',{query_spec:spec});console.log('adhoc',n,aq.s,JSON.stringify(has(aq.t)),aq.s>=400?err(aq).slice(0,160):'');if(aq.s<500)break;await new Promise(r=>setTimeout(r,5000));}
})();
