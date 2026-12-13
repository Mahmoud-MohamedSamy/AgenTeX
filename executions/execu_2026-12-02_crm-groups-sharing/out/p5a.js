(async()=>{const {A,M,S,ids,ST,save,LEADS,mkLead,getLead,arr,err,sleep,led}=require('./lib2.js');const D='5a26c8b0-a170-487a-ac10-65dab792715d';const t0=Date.now();const T=()=>((Date.now()-t0)/1000).toFixed(0)+'s';
const ds=async()=>(await A('GET','/data-sharing')).j.data.modules.find(x=>x.module_id===LEADS).recalculation;
// leads
const g1=await mkLead(A,'QA SR GS Shared');const g2=await mkLead(A,'QA SR GS Hidden');const g3=await mkLead(S,'QA SR GS Sales');console.log('leads',g1.s,g2.s,g3.s,g3.e||'');
const sh=await A('PUT','/modules/'+LEADS+'/records/'+g1.id+'/shares',{shares:[{principal:{kind:'user',id:ids.m1515},access:'read'}],notify:false});console.log('share',sh.s);
// dashboard batch query
const dim=k=>({dataset_id:D,field_key:k,grain:null,path:null,date_part:null,range:null});
const spec={dimensions:[dim('first_name')],measures:[],filters:[{dataset_id:D,field_key:'first_name',operator:'starts_with',value:'QA SR GS'}],sort:[],limit:100,where:null,row_groups:[],column_groups:null,show_detail_rows:true,show_sub_totals:false,show_grand_total:false,base_dataset_id:D,ir_version:14};
for(const [n,c] of [['owner',A],['M',M]])for(let i=0;i<4;i++){const q=await c('POST','/reporting/query/batch',{items:[{query_spec:spec}]});if(q.s>=500){await sleep(5000);continue;}console.log('dashboard batch',n,q.s,[...new Set(JSON.stringify(q.j).match(/QA SR GS [A-Za-z]+/g)||[])].join(', ')||'none',q.s>=400?err(q).slice(0,200):'');break;}
// rule Sales -> HR, time recalculation
const before=await ds();const rr=await A('POST','/modules/'+LEADS+'/sharing-rules',{name:'QA SR GS Sales to HR',rule_type:'owner',source:{kind:'org_unit',id:ids.sales},target:{kind:'org_unit',id:ids.hr},access_level:'read',superiors_allowed:false,is_active:true});const rid=rr.j&&rr.j.data&&(rr.j.data.id||rr.j.data.rule&&rr.j.data.rule.id);console.log('rule',rr.s,err(rr).slice(0,200));if(rid){ST.gsRule=rid;save();led('- rule QA SR GS Sales to HR '+rid);}
const tr=Date.now();let rc;for(let i=0;i<60;i++){rc=await ds();if(rc.status!=='running'&&rc.status!=='queued'&&rc.started_at!==before.started_at)break;await sleep(3000);}console.log('recalc',JSON.stringify(rc),'wall',((Date.now()-tr)/1000).toFixed(0)+'s');
const ed=await A('PATCH','/modules/'+LEADS+'/sharing-rules/'+rid,{description:'during'});console.log('edit after recalc',ed.s,err(ed).slice(0,120));
console.log('M sees Sales lead (in HR)',(await getLead(M,g3.id))._s);
// move M to Sales and back
const mv=await A('PATCH','/iam/users/'+ids.m1515,{org_unit_id:ids.sales});console.log('move M to Sales',mv.s,err(mv).slice(0,200));
if(mv.s<300){for(let i=0;i<10;i++){const s=(await getLead(M,g3.id))._s;if(s===403||i===9){console.log('M sees Sales lead after move',s,'after',i*3,'s');break;}await sleep(3000);}
 const back=await A('PATCH','/iam/users/'+ids.m1515,{org_unit_id:ids.hr});console.log('move M back to HR',back.s,err(back).slice(0,150));
 for(let i=0;i<10;i++){const s=(await getLead(M,g3.id))._s;if(s===200||i===9){console.log('M sees Sales lead after return',s,'after',i*3,'s');break;}await sleep(3000);}}
const u=await A('GET','/iam/users/'+ids.m1515);console.log('M org unit now',JSON.stringify(u.j&&u.j.data&&(u.j.data.org_unit_id||u.j.data.org_unit)).slice(0,120),'hr=',ids.hr.slice(0,8));
// search
for(let i=0;i<12;i++){const o=await A('GET','/search?q='+encodeURIComponent('QA SR GS'));const m=await M('GET','/search?q='+encodeURIComponent('QA SR GS'));const on=[...new Set(JSON.stringify(o.j).match(/QA SR GS [A-Za-z]+/g)||[])],mn=[...new Set(JSON.stringify(m.j).match(/QA SR GS [A-Za-z]+/g)||[])];console.log(T(),'search owner',o.s,on.join(',')||'none','| M',m.s,mn.join(',')||'none');if(on.length>=3){break;}await sleep(15000);}
})();
