const M=made.fx,LID=made.fxLayout;const res={};
const lay=(await api('crm','GET',`/modules/${M}/layouts/${LID}`)).j.data;const body={name:lay.name,views:lay.views,assignedProfiles:lay.assignedProfiles,status:lay.status,accessMode:lay.accessMode,rowVersion:lay.rowVersion,description:lay.description};
res.rv0=lay.rowVersion;const a=await api('crm','PUT',`/modules/${M}/layouts/${LID}`,{...body,description:'QA RT29 tab 1'});const b=await api('crm','PUT',`/modules/${M}/layouts/${LID}`,{...body,description:'QA RT29 tab 2'});
res.first=E(a).slice(0,150);res.second=E(b).slice(0,250);res.descAfter=(await api('crm','GET',`/modules/${M}/layouts/${LID}`)).j.data.description;return res;
