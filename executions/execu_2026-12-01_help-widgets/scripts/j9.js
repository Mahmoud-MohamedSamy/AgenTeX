const WT=S('ndc-staging-owner');const o={};
for(const p of ['/desk/departments/chat-widgets','/desk/chat-widgets','/salesiq/widgets','/salesiq/channels']){const r=await WT('GET',p);o[p]=r.s+' '+r.t.slice(0,400)}
return o;
