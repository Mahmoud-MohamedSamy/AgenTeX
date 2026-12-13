(async()=>{const {A,M,S,ids,ST,LEADS,mkLead,arr,err,sleep}=require('./lib2.js');const D='5a26c8b0-a170-487a-ac10-65dab792715d';
if(!ST.leads['QA SR EX Mine']){const r=await mkLead(M,'QA SR EX Mine');console.log('M creates own lead',r.s,r.e||'');}
const dim=k=>({dataset_id:D,field_key:k,grain:null,path:null,date_part:null,range:null});
const spec={dimensions:[dim('first_name'),dim('owner')],measures:[],filters:[{dataset_id:D,field_key:'first_name',operator:'starts_with',value:'QA SR EX'}],sort:[],limit:100,where:null,row_groups:[],column_groups:null,show_detail_rows:true,show_sub_totals:false,show_grand_total:false,base_dataset_id:D,ir_version:14};
await sleep(20000);
for(const [n,cl] of [['owner',A],['M',M]])for(let i=0;i<4;i++){const q=await cl('POST','/reporting/query',{query_spec:spec});if(q.s>=500){await sleep(5000);continue;}const names=(q.t.match(/QA SR EX [A-Za-z]+/g)||[]);console.log(n,q.s,'rows:',[...new Set(names)].join(', ')||'none',q.s>=400?err(q):'');if(n==='M')console.log(q.t.slice(0,900));break;}
const l=await M('GET','/modules/'+LEADS+'/records?q=QA%20SR%20EX&per_page=50');console.log('M list view',l.s,[...new Set(l.t.match(/QA SR EX [A-Za-z]+/g)||[])].join(', '));
const da=await M('GET','/reporting/data-access');console.log('data-access M',da.s,da.t.slice(0,300));
})();
