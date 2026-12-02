const O=P('owner');const A=P('agent');const H={'x-app-key':'salesiq'};const o={};const READY=RUN+'/out/r3-chat-ready.json';
for(let i=0;i<90&&!fs.existsSync(READY);i++)await sleep(5000);o.ready=fs.existsSync(READY);
await sleep(3000);const l=arr((await O('GET','/salesiq/conversations?limit=20',undefined,H)).j?.data).filter(c=>/^2026-12-02T1[1-9]/.test(c.created_at||''));
o.chats=l.map(c=>({id:c.conversation_id,v:c.visitor_display_name,status:c.status,op:c.assigned_operator_id===OWNID?'Owner':c.assigned_operator_id===AGID?'Mahmoud':(c.assigned_operator_id||'none'),at:c.created_at?.slice(11,19)}));
const mine=l.find(c=>c.visitor_display_name==='ndc-staging-owner');
if(mine){const who=mine.assigned_operator_id===AGID?A:O;if(!mine.assigned_operator_id)await O('POST','/salesiq/conversations/bulk/assign-to-me',{conversation_ids:[mine.conversation_id]},H);
 const m=await (mine.assigned_operator_id?who:O)('POST',`/salesiq/conversations/${mine.conversation_id}/messages`,{content_type:'text',body:'QA HW R3: operator reply while your widget is closed (test).'},H);o.reply=m.s+' at '+new Date().toISOString().slice(11,19)}
fs.writeFileSync(RUN+'/out/r3-chats.json',JSON.stringify(o.chats));ledger('PROD R3: chats '+JSON.stringify(o.chats?.map(c=>c.id)));return o;
