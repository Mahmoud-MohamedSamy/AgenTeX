const s=S('ndc-staging-owner'),p=P('owner');const o={};
for(const [n,api] of [['stg',s],['live',p]]){const w=await api('GET','/desk/departments/chat-widgets');o[n+'_chatWidgets']=w.s+' '+JSON.stringify(arr(w.j?.data)).slice(0,1500);}
return o;
