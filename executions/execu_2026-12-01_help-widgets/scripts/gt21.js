const O=P('owner');const o={};const TR='/desk/help-center/guided/trees';
const before=arr((await O('GET',`${TR}?help_center_id=${HC}`)).j?.data).map(t=>t.id);
const r=await O('POST',TR,{help_center_id:HC,widget_id:null,department_id:SUPPORT});const t=r.j?.data;o.create=r.s+' '+(r.s>=300?r.t.slice(0,250):'');o.returned=t&&{id:t.id.slice(0,8),dept:t.department_id,widget:t.widget_id,isNew:!before.includes(t.id)};
if(t&&!before.includes(t.id)){ledger(`PROD GT: HC dept tree ${t.id} (Support) — deleted right away`);o.del=(await O('DELETE',`${TR}/${t.id}`)).s}
o.after=arr((await O('GET',`${TR}?help_center_id=${HC}`)).j?.data).map(x=>x.id.slice(0,8)+' d='+(x.department_id||'null').slice(0,8));
return o;
