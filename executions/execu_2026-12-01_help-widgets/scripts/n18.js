const O=P('owner');const H={'x-app-key':'salesiq'};const o={};
for(const id of ['61eda2be-41ae-4146-ae92-e8e5d0db6f6f','3f23b5e1-382b-4ef3-b878-3bd2a5c8d7ff']){const c=(await O('GET',`/salesiq/conversations/${id}`,undefined,H)).j?.data||{};const a=await O('GET',`/salesiq/conversations/${id}/audit`,undefined,H);
 o[id.slice(0,8)]={status:c.status,op:c.assigned_operator_id===OWNID?'Owner':c.assigned_operator_id===AGID?'Mahmoud':c.assigned_operator_id,audit:arr(a.j?.data?.items||a.j?.data).map(x=>[(x.action||x.event),x.reason||'',(x.created_at||x.occurred_at||'').slice(11,19),String(x.actor_name||x.operator_name||x.to_operator_name||'')]).slice(0,12)}}
return o;
