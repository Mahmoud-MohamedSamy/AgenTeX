const O=P('owner');const o={};const A=P('agent');
let rows=arr((await O('GET',WB+'/workspaces?offset=0&limit=50')).j?.data);let row=rows.find(x=>x.name==='QA HW Org 4 added');
const pt=async(b,who=O)=>{const cur=arr((await O('GET',WB+'/workspaces?offset=0&limit=50')).j?.data).find(x=>x.id===row.id);const x=await who('PATCH',WB+'/workspaces/'+row.id,{row_version:cur.row_version,...b});return x.s+' '+(x.s<300?JSON.stringify({st:x.j?.data?.status,tier:x.j?.data?.tier,dept:x.j?.data?.department_id?.slice(0,8),notes:String(x.j?.data?.notes).slice(0,40),caps:x.j?.data?.capabilities&&Object.entries(x.j.data.capabilities).filter(([k,v])=>!v).map(([k])=>k).join('/')}):JSON.stringify(x.j?.error||x.t).slice(0,300))};
o.D8_caps=await pt({capabilities:{tickets:false,screenshots:false}});
o.D8_tier=await pt({tier:'priority'});
o.D8_dept=await pt({department_id:'974ffbe3-cff4-41b8-b011-4feaeb35edc9'});
o.D11_private=await pt({department_id:'de1ffd10-4899-4ec7-9320-187d6a153534'});
o.D11_inactive=await pt({department_id:'13289b68-9af3-4a7b-ae9b-a32af7ebfaed'});
o.D11_notInHC=await pt({department_id:'11111111-1111-4111-8111-111111111111'});
for(const n of [500,1000,2000,2001,5000]){o['D8_notes'+n]=await pt({notes:'QA '+'n'.repeat(n-3)})}
o.D8_notesHtml=await pt({notes:'QA <img src=x onerror=alert(1)>'});
o.D9_chatOnWidgetOff=await pt({capabilities:{chat:true}});
// D10 stale
const cur=arr((await O('GET',WB+'/workspaces?offset=0&limit=50')).j?.data).find(x=>x.id===row.id);
const a1=await O('PATCH',WB+'/workspaces/'+row.id,{row_version:cur.row_version,tier:'standard'});const a2=await O('PATCH',WB+'/workspaces/'+row.id,{row_version:cur.row_version,notes:'QA stale'});o.D10=a1.s+' then '+a2.s+' '+JSON.stringify(a2.j?.error).slice(0,250);
// K6 type confusion
o.K6_status=await pt({status:'yes'});o.K6_capsString=await pt({capabilities:'all'});o.K6_tier=await pt({tier:'gold'});o.K6_notesObj=await pt({notes:{a:1}});o.K6_noVersion=(await O('PATCH',WB+'/workspaces/'+row.id,{tier:'priority'})).s;
// D12 agent
o.D12_list=(await A('GET',WB+'/workspaces?offset=0&limit=5')).s;o.D12_patch=(await A('PATCH',WB+'/workspaces/'+row.id,{row_version:1,status:'off'})).s;o.A18_widgetGet=(await A('GET',WB)).s;o.A18_widgetPut=(await A('PUT',WB,{name:'x'})).s;o.A18_list=(await A('GET',`/help-centers/${HC}/widgets?state=active`)).s;o.A18_secret=(await A('POST',WB+'/jwt-secret')).s;
// history
const h=await O('GET',WB+'/workspaces/'+row.id+'/history');o.D8_history=h.s+' '+JSON.stringify(h.j?.data).slice(0,900);
return o;
