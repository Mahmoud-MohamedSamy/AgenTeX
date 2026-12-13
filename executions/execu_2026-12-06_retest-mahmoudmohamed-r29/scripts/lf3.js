const out=[];for(const app of ['crm','desk']){const mods=L((await api(app,'GET','/modules')).j?.data);
for(const m of mods){const fl=L((await api(app,'GET',`/modules/${m.id}/fields`)).j?.data);const tgt={};
 for(const f of fl){for(const a of (f.datatypeOptions?.lookup_auto_fill||[])){(tgt[a.target]=tgt[a.target]||[]).push(f.fieldName);}}
 for(const[t,ls]of Object.entries(tgt))if(ls.length>1)out.push(app+' '+(m.labels?.en||m.moduleKey)+' ('+m.id.slice(0,8)+'): '+t+' ← '+ls.join(', '));}}
return out;
