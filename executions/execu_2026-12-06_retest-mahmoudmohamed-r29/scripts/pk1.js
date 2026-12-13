const M=made.fx;const fdef=(n,l,d,o,x)=>({fieldName:n,labels:{en:l},datatypeKey:d,required:false,unique:false,...(o?{datatypeOptions:o}:{}),...(x||{})});const res={};
const gs=L((await api('crm','GET','/global-sets?limit=100')).j?.data);res.gsets=gs.map(g=>g.name+':'+(g.id||'').slice(0,8)).slice(0,10);const colors=gs.find(g=>/colou?rs/i.test(g.name));
// own-values pick list with default: see key
let r=await api('crm','POST',`/modules/${M}/fields`,{fields:[fdef('qa_pk_own','QA Pk Own','pick_list',{allowed_values:['1','2','3'],default_value:'2'})]});res.own=E(r).slice(0,200);
// 3386: status type with default
r=await api('crm','POST',`/modules/${M}/fields`,{fields:[fdef('qa_status','QA Status','status',{default_value:'Busy'})]});res.status_default=E(r).slice(0,400);
const fl=L((await api('crm','GET',`/modules/${M}/fields`)).j?.data);for(const n of ['qa_pk_own','qa_status'])res['def_'+n]=JSON.stringify(fl.find(f=>f.fieldName===n)?.datatypeOptions||{}).slice(0,500);
if(colors){r=await api('crm','POST',`/modules/${M}/fields`,{fields:[fdef('qa_pk_gs','QA Pk GS','pick_list',{global_set_id:colors.id,default_value:'purple'})]});res.gs=E(r).slice(0,300);res.def_gs=JSON.stringify(L((await api('crm','GET',`/modules/${M}/fields`)).j?.data).find(f=>f.fieldName==='qa_pk_gs')?.datatypeOptions||{}).slice(0,400);}
const nr=await api('crm','POST',`/modules/${M}/records`,{layout_id:made.fxLayout,data:data({name:'QA RT29 defaults'})});if(nr.j?.data?.id){made.fxRecs.push(nr.j.data.id);keep();}
await sleep(2000);const f=flat((await api('crm','GET',`/modules/${M}/records/${nr.j?.data?.id}`)).j?.data?.data);res.newRec={qa_pk_own:f.qa_pk_own,qa_status:f.qa_status,qa_pk_gs:f.qa_pk_gs};
return res;
