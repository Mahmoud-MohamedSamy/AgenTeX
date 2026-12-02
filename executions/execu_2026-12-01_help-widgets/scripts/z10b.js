const WT=S('ndc-staging-owner');const mods=arr((await WT('GET','/modules?app_key=desk')).j?.data);const T=mods.find(m=>m.moduleKey==='desk_tickets').id;
const r=await WT('GET',`/modules/${T}/layout-rules`);const l=arr(r.j?.data?.rules||r.j?.data);const hc=l.filter(x=>JSON.stringify(x).match(/help_?center|portal/i));
return {n:l.length,keys:Object.keys(l[0]||{}),hcFlagged:hc.length,sample:JSON.stringify(hc[0]||l[0]).slice(0,1500)};
