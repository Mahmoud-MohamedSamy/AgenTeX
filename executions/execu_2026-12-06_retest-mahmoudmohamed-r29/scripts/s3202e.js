const TK='88e8ea44-1658-4df3-9930-d0902b91073d';const CS='7e1ac409-58b0-41ab-97e1-0e7d5c8c5158';const res={};
if(!made.sla2){const p=await api('desk','POST','/desk/sla/policies',{department_id:CS,name:'QA RT29 SLA contains',description:'QA RT29 retest - delete',is_active:true,triggers:{create:true,update:true,field_update:null,customer_reply:false,agent_response:false,private_thread:null,comment:null},execute_only_with_account:false,resolution_from_created:false,
 targets:[{name:'t',criteria:{conditions:[{field_key:'subject',operator:'contains',value:'QA RT29 sla cont'}],pattern:null},response:{value:1,unit:'hours'},resolution:{value:4,unit:'hours'},calendar_mode:'calendar',business_hours_id:null,first_response_only:true,escalate_on_business_hours:false,escalations:{response:[],resolution:[]}}]});
 res.policy=E(p).slice(0,300);if(p.j?.data?.id){made.sla2=p.j.data.id;keep();led('Desk SLA policy QA RT29 SLA contains '+made.sla2);}}
const mk=async(s,d)=>{const x=await api('desk','POST',`/modules/${TK}/records`,{data:data({subject:s,description:'QA RT29 retest - delete',status:'Open',department:d,priority:'Low',channel:'web'})});const id=x.j?.data?.id;if(id){made.tickets.push(id);keep();led('Desk ticket '+s+' '+id);}return id;};
const t={cont:await mk('x QA RT29 sla cont x',CS),vo2:await mk('QA RT29 / QA RT26 sla B',  'ff2611f5-4c5b-4cd2-8853-dd8767f401b6')};
await sleep(20000);for(const[k,id]of Object.entries(t)){const s=await api('desk','GET',`/desk/tickets/${id}/sla`);res[k]=s.j?.data?.state+' '+(s.j?.data?.policy?.name||'');}
return res;
