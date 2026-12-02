const O=P('owner');const r=await O('GET',`/modules/${TMOD}/layout-rules`);const l=arr(r.j?.data?.rules||r.j?.data);
return {s:r.s,n:l.length,keys:Object.keys(l[0]||{}),sample:JSON.stringify(l[0]||r.t).slice(0,1200)};
