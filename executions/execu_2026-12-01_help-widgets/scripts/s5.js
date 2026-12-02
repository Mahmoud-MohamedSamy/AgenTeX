const O=P('owner');const o={};
for(const [id,name] of [['974ffbe3-cff4-41b8-b011-4feaeb35edc9','QA HW Dept Public'],['13289b68-9af3-4a7b-ae9b-a32af7ebfaed','QA HW Dept Inactive']]){const r=await O('PATCH',`/desk/departments/${id}`,{name,display_in_help_center:true});o[name]=r.s+' '+(r.s<300?'vis='+r.j?.data?.visibility+' active='+r.j?.data?.is_active:r.t.slice(0,300))}
const s=await O('GET',`/help-centers/${HC}/served-departments`);o.servedQA=s.j?.data?.department_ids?.filter(x=>/^(974f|de1f|1328)/.test(x));o.servedN=s.j?.data?.department_ids?.length;
return o;
