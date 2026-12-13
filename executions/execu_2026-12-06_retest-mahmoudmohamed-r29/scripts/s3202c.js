const TK='88e8ea44-1658-4df3-9930-d0902b91073d';const CS='7e1ac409-58b0-41ab-97e1-0e7d5c8c5158';const res={};
for(const id of made.tickets.slice(0,3)){const r=await api('desk','GET',`/modules/${TK}/records/${id}`);const f=flat(r.j?.data?.data);res[id]={no:r.j?.data?.recordNumber,subject:f.subject,department:f.department,priority:f.priority,channel:f.channel,status:f.status,layout:r.j?.data?.layoutId,bp:f.blueprint_state||null};
 const ra=await api('desk','POST',`/desk/tickets/${id}/sla/reapply`,{});res[id].reapply=E(ra).slice(0,200);}
await sleep(5000);for(const id of made.tickets.slice(0,3)){const s=await api('desk','GET',`/desk/tickets/${id}/sla`);res[id].after=s.j?.data?.state+' '+(s.j?.data?.policy?.name||'');}
// control: own policy in Customer Support, channel phone, like 30 Nov
if(!made.sla){const p=await api('desk','POST','/desk/sla/policies',{department_id:CS,name:'QA RT29 SLA',description:'QA RT29 retest - delete',is_active:true,triggers:{create:true,update:true,field_update:null,customer_reply:false,agent_response:false,private_thread:null,comment:null},execute_only_with_account:false,resolution_from_created:true,
 targets:[{name:'t',criteria:{conditions:[{field_key:'subject',operator:'starts_with',value:'QA RT29 SLA ctrl'}],pattern:null},response:{value:60,unit:'minutes'},resolution:{value:240,unit:'minutes'},calendar_mode:'calendar',business_hours_id:null,first_response_only:true,escalate_on_business_hours:false,escalations:{response:[],resolution:[]}}]});
 res.policy=E(p).slice(0,300);if(p.j?.data?.id){made.sla=p.j.data.id;keep();led('Desk SLA policy QA RT29 SLA '+made.sla);}}
const ctl={};for(const ch of ['phone','web']){const x=await api('desk','POST',`/modules/${TK}/records`,{data:data({subject:'QA RT29 SLA ctrl '+ch,description:'QA RT29 retest - delete',status:'Open',department:CS,priority:'Low',channel:ch})});const id=x.j?.data?.id;if(id){made.tickets.push(id);keep();led('Desk ticket QA RT29 SLA ctrl '+ch+' '+id);}ctl[ch]=id;}
await sleep(20000);for(const[ch,id]of Object.entries(ctl)){const s=await api('desk','GET',`/desk/tickets/${id}/sla`);res['ctrl_'+ch]=s.j?.data?.state+' '+(s.j?.data?.policy?.name||'')+' '+JSON.stringify(s.j?.data?.obligations||[]).slice(0,200);}
// tenant: recent tickets with SLA
const rec=L((await api('desk','GET',`/modules/${TK}/records?limit=40&sort=-created_at`)).j?.data);let w=0;const seen=[];for(const t of rec){const s=await api('desk','GET',`/desk/tickets/${t.id}/sla`);if(s.j?.data?.state&&s.j.data.state!=='none'){w++;}seen.push((t.recordNumber||'')+':'+(s.j?.data?.state));}
res.recent=w+'/'+rec.length+' have SLA; '+seen.slice(0,15).join(' ');
fs.writeFileSync(RUN+'/out/s3202c.json',JSON.stringify(res,null,1));return res;
