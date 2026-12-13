const TS='a641f1df-f2c6-450e-a881-857776dacf70';const res={};
if(!made.dmod){const r=await api('desk','POST',`/teamspaces/${TS}/modules`,{moduleKey:'qa_rt29_desk',labels:{en:'QA RT29 Desk'},pluralForm:'QA RT29 Desk',singularForm:'QA RT29 Desk record',description:'Retest r29 6 Dec 2026 - delete afterwards'});res.mod=E(r).slice(0,200);if(r.s!==201)return res;made.dmod=r.j.data.id;keep();led('Desk module QA RT29 Desk '+made.dmod);}
const gs=L((await api('desk','GET','/global-sets?limit=100')).j?.data);res.gsets=gs.map(g=>g.name);const g=gs[0];
const r=await api('desk','POST',`/modules/${made.dmod}/fields`,{fields:[{fieldName:'qa_pk_gs',labels:{en:'QA Pk GS'},datatypeKey:'pick_list',required:false,unique:false,datatypeOptions:{global_set_id:g.id}}]});res.field=E(r).slice(0,200)+' set '+g.name;
const lay=await api('desk','GET',`/modules/${made.dmod}/layouts`);const ls=Array.isArray(lay.j?.data)?lay.j.data:lay.j?.data?.layouts;made.dLayout=ls?.[0]?.id;keep();res.layout=made.dLayout;
res.values=L((await api('desk','GET',`/modules/${made.dmod}/fields`)).j?.data).find(f=>f.fieldName==='qa_pk_gs')?.datatypeOptions?.allowed_values;
return res;
