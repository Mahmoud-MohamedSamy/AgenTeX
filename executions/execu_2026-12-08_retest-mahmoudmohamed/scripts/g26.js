const s=S('ndc-staging-owner'),p=P('owner');const w=await s('GET','/desk/departments/chat-widgets');const lw=await p('GET','/desk/departments/chat-widgets');
return {stg:arr(w.j?.data).map(x=>JSON.stringify(x)).filter(x=>/QA RT/.test(x)),liveSupport:arr(lw.j?.data).map(x=>JSON.stringify(x)).filter(x=>/Support/.test(x))};
