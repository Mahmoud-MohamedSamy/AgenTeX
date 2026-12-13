eval(fs.readFileSync(path.join(RUN,'scripts/la-lib.js'),'utf8'));const X=JSON.parse(fs.readFileSync(RUN+'/out/t16o-ids.json','utf8'));const TECH='19510fdc-91f3-4a7a-8888-153f1318b765';const o={};
const d=(await O('GET','/desk/departments/'+TECH)).j.data;
if(!fs.existsSync(RUN+'/out/t16-tech-before.json'))fs.writeFileSync(RUN+'/out/t16-tech-before.json',JSON.stringify(d,null,1));
const keep=['name','help_center_display_name','logo_file_id','description','visibility','routing_strategy','is_active','agent_user_ids','view_only_agent_user_ids','cc_enabled','auto_private_non_contacts','send_as_email_enabled','mass_comments_enabled','scheduled_replies_enabled','scheduled_reply_cancel_on_customer_reply','scheduled_reply_cancel_on_close','team_assignment_enabled'];
const body=Object.fromEntries(keep.filter(k=>k in d).map(k=>[k,d[k]]));
for(const [m,b] of [['PATCH',{...body,live_chat_widget_id:X.chan}]]){const r=await O(m,'/desk/departments/'+TECH,b);o[m]=r.s+' '+r.t.slice(0,300);if(r.s<300){ledger('T16 OMNI: Desk Tech live_chat_widget_id null → QA channel '+X.chan+' ('+m+') — REVERT to null');break}}
const d2=(await O('GET','/desk/departments/'+TECH)).j.data;o.lcw=d2.live_chat_widget_id;
const changed=Object.keys(d).filter(k=>!/updated_at|live_chat_widget_id/.test(k)&&JSON.stringify(d[k])!==JSON.stringify(d2[k]));o.otherChanged=changed;
o.chatDepts=(await O('GET',`/help-centers/${HCW}/widgets/${WID}`)).j.data.chat_departments;
return o;
