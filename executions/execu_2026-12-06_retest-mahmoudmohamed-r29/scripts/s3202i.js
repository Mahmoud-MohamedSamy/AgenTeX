const TK='88e8ea44-1658-4df3-9930-d0902b91073d';const res={t0:new Date().toISOString()};const ids=[];
const D={VO:['ff2611f5-4c5b-4cd2-8853-dd8767f401b6','QA RT29 / QA RT26 sla I'],CS:['7e1ac409-58b0-41ab-97e1-0e7d5c8c5158','QA RT29 SLA ctrl I'],AO:['93949fbd-f9df-4e2e-ae45-00b8dc38385b','QA RT29 SLA AO I']};
for(const[k,[d,s]]of Object.entries(D)){const x=await api('desk','POST',`/modules/${TK}/records`,{data:data({subject:s,description:'QA RT29 retest SL40d01ql - delete',status:'Open',department:d,priority:'Low',channel:'web'})});const id=x.j?.data?.id;if(id){made.tickets.push(id);keep();led('Desk ticket '+s+' '+id);ids.push([k,id,x.j?.data?.created_at]);}}
for(const w of [15,60]){await sleep(w===15?15000:45000);for(const[k,id]of ids){const s=await api('desk','GET',`/desk/tickets/${id}/sla`);res[k+'_'+w+'s']=s.j?.data?.state+' '+(s.j?.data?.policy?.name||'');}}
fs.writeFileSync(RUN+'/out/s3202i.json',JSON.stringify(res,null,1));return res;
