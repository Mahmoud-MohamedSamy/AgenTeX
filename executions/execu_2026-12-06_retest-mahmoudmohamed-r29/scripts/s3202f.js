const TK='88e8ea44-1658-4df3-9930-d0902b91073d';const res={};
const mk=async(s,d,o={})=>{const x=await api('desk','POST',`/modules/${TK}/records`,{data:data({subject:s,description:'QA RT29 retest - delete',status:'Open',department:d,priority:'Low',channel:'web',...o})});const id=x.j?.data?.id;if(id){made.tickets.push(id);keep();led('Desk ticket '+s+' '+id);}return id;};
const t={ao2:await mk('QA RT29 SLA AO 2','93949fbd-f9df-4e2e-ae45-00b8dc38385b',{description:'QA RT29 retest SL40d01ql - delete'}),acc2:await mk('QA RT29 SLA prio high 2','c0e05c3e-aa51-47ef-be50-53fd4c6edcb1',{priority:'High'}),vo3:await mk('QA RT29 / QA RT26 sla C','ff2611f5-4c5b-4cd2-8853-dd8767f401b6')};
await sleep(20000);for(const[k,id]of Object.entries(t)){const s=await api('desk','GET',`/desk/tickets/${id}/sla`);res[k]=s.j?.data?.state+' '+(s.j?.data?.policy?.name||'')+' note:'+s.j?.data?.note;}
// first VO ticket A again
const s=await api('desk','GET',`/desk/tickets/${made.tickets[0]}/sla`);res.A_now=s.j?.data?.state;
return res;
