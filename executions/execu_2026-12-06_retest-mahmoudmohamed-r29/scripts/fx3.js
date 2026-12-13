const M=made.fx;const res={};const fl=L((await api('crm','GET',`/modules/${M}/fields`)).j?.data);
const fb=fl.find(f=>f.fieldName==='fx_blue');res.expr=fb.datatypeOptions?.expression;const qp=fl.find(f=>f.fieldName==='qa_pick');res.opts=qp.datatypeOptions?.allowed_values;
await sleep(3000);const f=flat((await api('crm','GET',`/modules/${M}/records/${made.fxFull}`)).j?.data?.data);res.full={qa_pick:f.qa_pick,fx_blue:f.fx_blue};
const r=await api('crm','POST',`/modules/${M}/records`,{layout_id:made.fxLayout,data:data({name:'QA RT29 navy new',qa_pick:'Navy'})});if(r.j?.data?.id){made.fxRecs.push(r.j.data.id);keep();}await sleep(4000);
res.newNavy=flat((await api('crm','GET',`/modules/${M}/records/${r.j?.data?.id}`)).j?.data?.data).fx_blue;
// API-only rename: does the server warn? Navy -> Teal
const p=await api('crm','PUT',`/modules/${M}/fields/${qp.id}`,{fieldName:'qa_pick',labels:{en:'QA Pick'},datatypeKey:'pick_list',datatypeOptions:{allowed_values:['Red','Green','Teal']},required:false,unique:false,removed_value_replacements:{Navy:'Teal'}});
res.apiRename={s:p.s,warnings:p.j?.data?.warnings||p.j?.meta?.warnings||p.j?.warnings||null,keys:Object.keys(p.j||{}).concat(Object.keys(p.j?.meta||{}))};
// layout stale-version check (3227 part 2) — read layout, PUT twice with same version
const lay=(await api('crm','GET',`/modules/${M}/layouts/${made.fxLayout}`)).j?.data;res.layoutKeys=Object.keys(lay||{}).join(',');
return res;
