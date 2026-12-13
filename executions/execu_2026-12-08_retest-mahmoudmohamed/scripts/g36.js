const s=S('ndc-staging-owner'),p=P('owner');const o={};
for(const base of ['/salesiq','','/desk']){const a=await s('GET',base+'/settings/integrations');const b=await p('GET',base+'/settings/integrations');o[base||'/']='stg '+a.s+' live '+b.s;if(a.s===200){o.stgList=arr(a.j?.data).map(x=>(x.key||x.name||x.id)+':'+(x.enabled??x.is_enabled??x.status)).join(', ').slice(0,600);o.liveList=arr(b.j?.data).map(x=>(x.key||x.name||x.id)+':'+(x.enabled??x.is_enabled??x.status)).join(', ').slice(0,600);break}}
return o;
