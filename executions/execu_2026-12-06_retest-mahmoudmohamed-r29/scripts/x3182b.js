const TS='5ea90671-4df5-4642-939d-49494f8e4d6e';
if(!made.orph){const r=await api('crm','POST',`/teamspaces/${TS}/modules`,{moduleKey:'qa_rt29_orphan',labels:{en:'QA RT29 Orphan'},pluralForm:'QA RT29 Orphan',singularForm:'QA RT29 Orphan record',description:'Retest r29 6 Dec 2026 NDC-3182 - delete afterwards'});
 log('module',E(r));if(r.s!==201)return;made.orph=r.j.data.id;keep();led('CRM module QA RT29 Orphan created '+made.orph);}
const M=made.orph;
const f=L((await api('crm','GET',`/modules/${M}/fields`)).j?.data);log('fields',f.map(x=>x.fieldName+':'+x.datatypeKey).join(' '));
const lay=await api('crm','GET',`/modules/${M}/layouts`);const ls=Array.isArray(lay.j?.data)?lay.j.data:lay.j?.data?.layouts;made.orphLayout=ls?.[0]?.id;keep();log('layout',made.orphLayout);
