const p=P('owner'),s=S('ndc-staging-owner');const o={};const d=(await p('GET','/agents/83b070a3-262d-54fa-b1f9-5c67e345fe67')).j.data;const df=d.draft_definition||{};
o.defKeys=Object.keys(df).join(',');o.defBits=JSON.stringify(df,(k,v)=>typeof v==='string'&&v.length>160?v.slice(0,160)+'…':v).slice(0,2500);
const zb=await p('GET','/salesiq/zobots');o.liveBots=arr(zb.j?.data).map(x=>({id:x.id,name:x.name,dept:JSON.stringify(x.department_ids||x.departments||'').slice(0,80),agent:x.ai_agent_id||x.agent_id||'',type:x.type||x.kind,status:x.status||x.is_enabled}));
const sb=await s('GET','/salesiq/zobots');o.stgBots=arr(sb.j?.data).map(x=>({id:x.id,name:x.name,dept:JSON.stringify(x.department_ids||'').slice(0,80),agent:x.ai_agent_id||x.agent_id||'',type:x.type||x.kind}));
return o;
