const TK='88e8ea44-1658-4df3-9930-d0902b91073d';const res={};const ids=[];
const D={VO:['ff2611f5-4c5b-4cd2-8853-dd8767f401b6','QA RT29 / QA RT26 sla S'],CS:['7e1ac409-58b0-41ab-97e1-0e7d5c8c5158','QA RT29 SLA ctrl S'],AO:['93949fbd-f9df-4e2e-ae45-00b8dc38385b','QA RT29 SLA AO S']};
for(let i=1;i<=5;i++)for(const[k,[d,s]]of Object.entries(D)){const x=await api('desk','POST',`/modules/${TK}/records`,{data:data({subject:s+i,description:'QA RT29 retest SL40d01ql - delete',status:'Open',department:d,priority:'Low',channel:'web'})});const id=x.j?.data?.id;if(id){made.tickets.push(id);keep();led('Desk ticket '+s+i+' '+id);ids.push([k+i,id,x.j?.data?.recordNumber]);}await sleep(1500);}
await sleep(20000);
for(const[k,id,n]of ids){const s=await api('desk','GET',`/desk/tickets/${id}/sla`);res[k]=(n||'')+' '+s.j?.data?.state+' '+(s.j?.data?.policy?.name||'');}
const sum={};for(const[k,v]of Object.entries(res)){const g=k.replace(/\d+$/,'');sum[g]=sum[g]||[0,0];sum[g][1]++;if(/applied/.test(v))sum[g][0]++;}
res.summary=sum;fs.writeFileSync(RUN+'/out/s3202g.json',JSON.stringify(res,null,1));return res;
