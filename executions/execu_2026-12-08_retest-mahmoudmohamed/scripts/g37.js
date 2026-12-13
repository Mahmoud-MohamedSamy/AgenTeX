const s=S('ndc-staging-owner'),p=P('owner');const o={};
const la=await p('GET','/agents');const sa=await s('GET','/agents');const pick=x=>({id:x.id,name:x.name,kind:x.kind||x.type||x.agent_type,status:x.status||x.deploy_status,channels:JSON.stringify(x.channels||x.deployments||x.departments||'').slice(0,120)});
o.live=arr(la.j?.data).map(pick);o.stg=arr(sa.j?.data).map(pick);o.liveKeys=Object.keys(arr(la.j?.data)[0]||{}).join(',');
const sup=arr(la.j?.data).find(x=>x.name==='Tavi support assistant');if(sup){const d=(await p('GET','/agents/'+sup.id)).j?.data;o.supKeys=Object.keys(d||{}).join(',');o.supBits=JSON.stringify(Object.fromEntries(Object.entries(d||{}).filter(([k])=>/kb|article|knowledge|deploy|channel|department|kind|type|template|runtime|status|version/i.test(k)))).slice(0,1500)}
return o;
