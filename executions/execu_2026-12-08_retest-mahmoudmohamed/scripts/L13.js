const p=P('owner');const c=await p('GET','/iam/support/config?app=desk&language=en');const t=await p('POST','/iam/support/widget-token',{});
return {config:c.s+' '+c.t.slice(0,500),token:t.s+' '+(t.s>=300?t.t.slice(0,300):'len='+String(t.j?.data?.token||'').length)};
