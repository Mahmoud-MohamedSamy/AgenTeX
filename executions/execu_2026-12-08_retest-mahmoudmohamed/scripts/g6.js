const p=P('owner');const o={};const ch=(await p('GET','/salesiq/channels/3377da8f-6e0d-4f96-9f7a-211f77ff250f')).j?.data;
const c=ch?.config||{};o.configKeys=Object.keys(c).join(',');o.verifyish=Object.fromEntries(Object.entries(c).filter(([k])=>/verif|identity|jwt|sign|secure|auth|hash/i.test(k)).map(([k,v])=>[k,typeof v==='object'?Object.keys(v||{}).join('|')+' '+JSON.stringify(v).replace(/"[^"]*(secret|key)[^"]*":"[^"]*"/gi,'"<hidden>"').slice(0,200):v]));
const op=await p('GET','/salesiq/operators/0fc744eb-42a2-4382-9546-c84f77b268bc');const od=op.j?.data||{};
const want=process.env.OPEMAIL.toLowerCase();o.operator={s:op.s,name:od.name||od.display_name,status:od.status||od.availability,isUsersAccount:(od.email||'').toLowerCase()===want,keys:Object.keys(od).join(',')};
const all=await p('GET','/salesiq/operators?limit=100');const m=arr(all.j?.data).find(x=>(x.email||'').toLowerCase()===want);o.usersOperator=m?{id:m.id,name:m.name||m.display_name,status:m.status||m.availability,depts:(m.department_ids||[]).length}:'not an operator ('+all.s+')';
return o;
