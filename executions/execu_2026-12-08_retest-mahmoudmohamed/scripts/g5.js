const p=P('owner'),s=S('ndc-staging-owner');const o={};
const d=await p('GET','/salesiq/departments?limit=50');const sup=arr(d.j?.data).find(x=>/^support$/i.test(x.name));o.liveSupportDeptKeys=sup?Object.keys(sup).join(','):d.t.slice(0,200);o.liveSupport=sup;
for(const path of ['/salesiq/brands','/salesiq/widgets','/salesiq/channels','/salesiq/chat-widgets']){const r=await p('GET',path);o['live'+path]=r.s+' '+(r.s===200?JSON.stringify(arr(r.j?.data).map(x=>({id:x.id,name:x.name,keys:Object.keys(x).join(',')}))).slice(0,1200):'')}
return o;
