const M=made.fx;const fdef=(n,l,d,o)=>({fieldName:n,labels:{en:l},datatypeKey:d,required:false,unique:false,...(o?{datatypeOptions:o}:{})});const res={};
for(const[n,e,k]of[['fx_date_plus','qa_date + 1','date'],['fx_dt_plus','qa_dt + 1','date'],['fx_pick_num','number(qa_pick) + 1','number']]){const r=await api('crm','POST',`/modules/${M}/fields`,{fields:[fdef(n,'QA RT29 '+n,'formula',{expression:e,return_kind:k})]});res[n]=e+' ('+k+') → '+E(r).slice(0,250);}
await api('crm','PATCH',`/modules/${M}/records/${made.fxFull}`,{data:data({qa_num:4})});await sleep(5000);
const f=flat((await api('crm','GET',`/modules/${M}/records/${made.fxFull}`)).j?.data?.data);res.full={qa_date:f.qa_date,fx_date_plus:f.fx_date_plus,qa_dt:f.qa_dt,fx_dt_plus:f.fx_dt_plus,fx_pick_num:f.fx_pick_num};
const g=flat((await api('crm','GET',`/modules/${M}/records/${made.fxEmpty}`)).j?.data?.data);res.empty={fx_date_plus:g.fx_date_plus,fx_add_num:g.fx_add_num};
// 3227: field def of qa_pick
const fl=L((await api('crm','GET',`/modules/${M}/fields`)).j?.data);const qp=fl.find(x=>x.fieldName==='qa_pick');res.qa_pick={id:qp.id,opts:JSON.stringify(qp.datatypeOptions).slice(0,300),keys:Object.keys(qp).join(',')};
return res;
