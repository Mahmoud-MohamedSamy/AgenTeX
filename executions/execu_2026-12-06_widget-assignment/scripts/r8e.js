eval(fs.readFileSync(path.join(RUN,'scripts/la-lib.js'),'utf8'));const o={};const {D}=JSON.parse(fs.readFileSync(RUN+'/out/r8d-ids.json','utf8'));const T='edf5403c-3ae6-4acd-81dc-50781d79343e',T2='051eeafe-a9a3-476b-a321-05578c5677ec';
const G=async()=>(await O('GET','/desk/departments/'+D)).j?.data||{};
const t=fl((await O('GET','/modules/'+TM+'/records/'+T)).j.data);o.ticket={no:t.ticket_number,inDept:t.department===D,status:t.status};
for(const w of [0,15]){await sleep(w*1000);o['count_'+w]=(await G()).ticket_count}
const d1=await O('DELETE','/desk/departments/'+D);o.deleteWithAgent=d1.s+' '+d1.t.slice(0,300);
if(d1.s>=300){const d=await G();const keep=['name','help_center_display_name','logo_file_id','description','visibility','routing_strategy','is_active','agent_user_ids','view_only_agent_user_ids','cc_enabled','auto_private_non_contacts','send_as_email_enabled','mass_comments_enabled','scheduled_replies_enabled','scheduled_reply_cancel_on_customer_reply','scheduled_reply_cancel_on_close','team_assignment_enabled'];
 const body=Object.fromEntries(keep.filter(k=>k in d).map(k=>[k,d[k]]));body.agent_user_ids=[];const p=await O('PATCH','/desk/departments/'+D,body);o.removeAgent=p.s+' agents='+((await G()).agent_user_ids||[]).length;
 const d2=await O('DELETE','/desk/departments/'+D);o.deleteNoAgent=d2.s+' '+d2.t.slice(0,300)}
o.deptAfter=(await O('GET','/desk/departments/'+D)).s;
const ta=await O('GET','/modules/'+TM+'/records/'+T);const tf=ta.j?.data?fl(ta.j.data):{};o.ticketAfter={st:ta.s,dept:tf.department===D?'deleted dept id':String(tf.department)};
const dt=await O('GET','/desk/tickets/'+T);o.deskView=dt.s+' '+(dt.j?.data?.department_id||'')+' '+(dt.j?.data?.department?.name||'');
return o;
