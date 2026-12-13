const A=S('Mahmoud TAVI');const H={'x-app-key':'salesiq'};const o={};const g=async p=>{const r=await A('GET',p,undefined,H);return r.j?.data??(r.s+' '+r.t.slice(0,200))};
for(const p of ['/salesiq/brands','/salesiq/departments','/salesiq/operators?page=1&page_size=100','/salesiq/channels','/salesiq/settings/chat-routing','/salesiq/routing/smart-rules','/salesiq/settings/global/operator-availability','/salesiq/desk-integration','/salesiq/desk-integration/departments','/salesiq/settings/chat-timeout'])o[p]=await g(p);
fs.writeFileSync(RUN+'/out/laneB-baseline2.json',redact(JSON.stringify(o,null,1)));
const b=o['/salesiq/brands'][0];const d=o['/salesiq/departments'][0];const ops=arr(o['/salesiq/operators?page=1&page_size=100']);const chs=arr(o['/salesiq/channels']);
return {brandKeys:Object.keys(b).join(','),deptKeys:Object.keys(d).join(','),deptSample:JSON.stringify(d).slice(0,900),opCount:ops.length,opKeys:ops[0]&&Object.keys(ops[0]).join(','),
 myOps:ops.filter(x=>/QA Team 1|Mahmoud Mohamed|Dev Team 2|Mahmoud TAVI/.test(x.display_name||x.name||'')).map(x=>JSON.stringify(x).slice(0,300)),
 channels:chs.map(c=>[c.id,c.channel_key,c.name,c.brand_id?.slice(0,8),c.is_enabled].join(' ')),webSample:redact(JSON.stringify(chs.find(c=>c.channel_key==='web')).slice(0,1500)),
 depts:arr(o['/salesiq/departments']).map(x=>x.name+' '+x.id.slice(0,8)+' brand='+(x.brand_id||x.brand_ids||'')+' routing='+(x.routing_strategy||x.routing||''))};
