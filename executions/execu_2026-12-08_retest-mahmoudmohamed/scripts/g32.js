const s=S('ndc-staging-owner');const o={};const D='1c06bdfa-f06a-46f1-9d97-41c2cfa3467b';const st=(r)=>r.s+' '+(r.s>=300?r.t.slice(0,350):'');
const q=(await s('GET',`/desk/departments/${D}`)).j.data;const uid=(await s('GET','/salesiq/operators/me/profile')).j?.data?.user_id;
const body={name:q.name,description:q.description,visibility:'public',agent_user_ids:uid?[uid]:[],live_chat_widget_id:'e8dc0a24-c645-4346-929d-42e1016bc112',channels:[{channel_type:'chat',is_enabled:true,configuration:{salesiq_channel_id:'e8dc0a24-c645-4346-929d-42e1016bc112'}}]};
let r=await s('PUT',`/desk/departments/${D}`,body);o.put=st(r);if(r.s>=300){r=await s('PATCH',`/desk/departments/${D}`,body);o.patch=st(r)}
const a=(await s('GET',`/desk/departments/${D}`)).j.data;o.after={vis:a.visibility,lcw:a.live_chat_widget_id,chat:JSON.stringify(a.channels.find(c=>c.channel_type==='chat')),agents:a.agent_user_ids.length};
if(a.live_chat_widget_id)ledger(`STG: desk dept QA RT 3191 Help AI linked to chat widget e8dc0a24, public, owner agent`);
const su=await s('POST','/help-centers/e74f2abb-e28d-400e-908c-f2c54862e389/assistant/setup',{department_id:D});o.setup=st(su)+' '+(su.s<300?su.t.slice(0,600):'');if(su.s<300)ledger(`STG: HC e74f2abb assistant/setup → ${su.s} on QA dept — UNDO at cleanup`);
return o;
