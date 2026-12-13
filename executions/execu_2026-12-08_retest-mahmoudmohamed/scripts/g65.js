const s=S('ndc-staging-owner');const o={};const C='e87931fb-7730-4a2e-8e24-49e975d7c34c';const c=(await s('GET','/salesiq/conversations/'+C)).j?.data;
o.conv={status:c?.status,dept:c?.department_name||c?.department_id,assignee:c?.assignee_name||c?.operator_name,bot:c?.bot_id||c?.zobot_id,ai:c?.ai_mode||c?.mode,keys:Object.keys(c||{}).join(',').slice(0,400)};
const m=await s('GET',`/salesiq/conversations/${C}/messages`);o.msgs=arr(m.j?.data?.messages||m.j?.data).map(x=>(x.sender_type||x.author_type||x.role)+': '+String(x.text||x.body||x.content||'').slice(0,200));
return o;
