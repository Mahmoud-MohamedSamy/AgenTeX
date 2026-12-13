const M=made.fx;const ACC=made.accMod;const fdef=(n,l,d,o)=>({fieldName:n,labels:{en:l},datatypeKey:d,required:false,unique:false,...(o?{datatypeOptions:o}:{})});const res={};
let fl=L((await api('crm','GET',`/modules/${M}/fields`)).j?.data);
// target fields
for(const f of [fdef('qa_fill_name','QA Fill Name','single_line'),fdef('qa_fill_site','QA Fill Site','single_line')])if(!fl.find(x=>x.fieldName===f.fieldName))res['mk_'+f.fieldName]=E(await api('crm','POST',`/modules/${M}/fields`,{fields:[f]})).slice(0,150);
// A: lookup 1 with fill name->qa_fill_name
const accFields=L((await api('crm','GET',`/modules/${ACC}/fields`)).j?.data).map(f=>f.fieldName);res.accHas=['account_name','account_site','name'].filter(x=>accFields.includes(x));
const a1=await api('crm','POST',`/modules/${M}/fields`,{fields:[fdef('qa_lk1','QA Lk1','lookup',{target_module_id:ACC,related_list_title:'QA RT29 FX lk1',lookup_auto_fill:[{source:'account_name',target:'qa_fill_name'}]})]});res.lk1=E(a1).slice(0,300);
const a2=await api('crm','POST',`/modules/${M}/fields`,{fields:[fdef('qa_lk2','QA Lk2','lookup',{target_module_id:ACC,related_list_title:'QA RT29 FX lk2',lookup_auto_fill:[{source:'account_name',target:'qa_fill_name'},{source:'account_site',target:'qa_fill_site'}]})]});res.lk2_overlap=E(a2).slice(0,500);
if(a2.s>=300){const a3=await api('crm','POST',`/modules/${M}/fields`,{fields:[fdef('qa_lk2','QA Lk2','lookup',{target_module_id:ACC,related_list_title:'QA RT29 FX lk2',lookup_auto_fill:[{source:'account_site',target:'qa_fill_site'}]})]});res.lk2_noOverlap=E(a3).slice(0,200);
 fl=L((await api('crm','GET',`/modules/${M}/fields`)).j?.data);const f2=fl.find(x=>x.fieldName==='qa_lk2');
 if(f2){const p=await api('crm','PUT',`/modules/${M}/fields/${f2.id}`,{fieldName:'qa_lk2',labels:f2.labels,datatypeKey:'lookup',datatypeOptions:{...f2.datatypeOptions,lookup_auto_fill:[{source:'account_name',target:'qa_fill_name'},{source:'account_site',target:'qa_fill_site'}]},required:false,unique:false});res.lk2_editToOverlap=E(p).slice(0,500);}}
return res;
