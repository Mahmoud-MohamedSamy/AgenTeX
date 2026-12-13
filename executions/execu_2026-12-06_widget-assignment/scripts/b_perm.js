const H={'x-app-key':'salesiq'};const o={};
for(const l of ['QA Team 1','Mahmoud Mohamed','Dev Team 2']){try{const A=S(l);const r={};for(const p of ['/salesiq/operators/me','/salesiq/settings/chat-routing','/salesiq/routing/engine','/salesiq/desk-integration','/salesiq/operators']){const x=await A('GET',p,undefined,H);r[p.split('/').slice(-1)[0]]=x.s}
 const me=(await A('GET','/salesiq/operators/me',undefined,H)).j?.data;r.me=me&&{id:me.user_id,status:me.current_status,manual:me.manual_status};o[l]=r}catch(e){o[l]='ERR '+e.message}}
return o;
