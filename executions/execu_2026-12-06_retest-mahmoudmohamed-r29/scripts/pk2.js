const M=made.fx;const res={};
let r=await api('crm','POST',`/modules/${M}/fields`,{fields:[{fieldName:'qa_status',labels:{en:'QA Status'},datatypeKey:'status',required:false,unique:false,datatypeOptions:{allowed_values:['No Answer','Busy','Switched Off'],default_value:'Busy'}}]});res.status_default=E(r).slice(0,400);
const fl=L((await api('crm','GET',`/modules/${M}/fields`)).j?.data);res.def=JSON.stringify(fl.find(f=>f.fieldName==='qa_status')?.datatypeOptions||{}).slice(0,400);
const nr=await api('crm','POST',`/modules/${M}/records`,{layout_id:made.fxLayout,data:data({name:'QA RT29 defaults 2'})});if(nr.j?.data?.id){made.fxRecs.push(nr.j.data.id);keep();}
await sleep(2000);res.newRec=flat((await api('crm','GET',`/modules/${M}/records/${nr.j?.data?.id}`)).j?.data?.data).qa_status;
// Desk Tickets system pick lists: what does the field allow?
const TK='88e8ea44-1658-4df3-9930-d0902b91073d';const tf=L((await api('desk','GET',`/modules/${TK}/fields`)).j?.data);
res.desk=tf.filter(f=>['status','priority','channel','classification','language','category','sub_category'].includes(f.fieldName)).map(f=>f.fieldName+':'+f.datatypeKey+' sys='+f.isSystemField+' def='+(f.datatypeOptions?.default_value??'-')+' vals='+(f.datatypeOptions?.allowed_values||[]).length);
return res;
