const TK='88e8ea44-1658-4df3-9930-d0902b91073d';made.tickets=made.tickets||[];const res={};
const D={vo:'ff2611f5-4c5b-4cd2-8853-dd8767f401b6',ao:'93949fbd-f9df-4e2e-ae45-00b8dc38385b',acc:'c0e05c3e-aa51-47ef-be50-53fd4c6edcb1'};
const mk=async(k,o)=>{const x=await api('desk','POST',`/modules/${TK}/records`,{data:data({description:'QA RT29 retest NDC-3202 - delete',status:'Open',channel:'web',...o})});const id=x.j?.data?.id;res[k]={create:E(x).slice(0,300),id,no:x.j?.data?.recordNumber??x.j?.data?.record_number};if(id){made.tickets.push(id);keep();led('Desk ticket '+o.subject+' '+id);}return id;};
const ids={A:await mk('A',{subject:'QA RT29 / QA RT26 sla A',department:D.vo,priority:'Low'}),
 B:await mk('B',{subject:'QA RT29 SLA AO',department:D.ao,priority:'Low',description:'QA RT29 retest NDC-3202 SL40d01ql - delete'}),
 C:await mk('C',{subject:'QA RT29 SLA prio high',department:D.acc,priority:'High'})};
for(const w of [10,60]){await sleep(w===10?10000:50000);for(const[k,id]of Object.entries(ids)){if(!id)continue;const s=await api('desk','GET',`/desk/tickets/${id}/sla`);const d=s.j?.data||{};res[k]['sla_'+w+'s']=s.s+' '+JSON.stringify(d).slice(0,600);}}
const old=await api('desk','GET',`/desk/tickets/${ids.A}/sla`);
fs.writeFileSync(RUN+'/out/s3202b.json',JSON.stringify(res,null,1));return res;
