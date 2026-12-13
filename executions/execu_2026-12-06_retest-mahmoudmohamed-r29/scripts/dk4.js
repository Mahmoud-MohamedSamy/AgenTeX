const TK='88e8ea44-1658-4df3-9930-d0902b91073d';const f=L((await api('desk','GET',`/modules/${TK}/fields`)).j?.data).find(x=>x.fieldName==='priority');
const opts={...f.datatypeOptions};delete opts.default_value;
const p=await api('desk','PUT',`/modules/${TK}/fields/${f.id}`,{fieldName:f.fieldName,labels:f.labels||{},datatypeKey:f.datatypeKey,datatypeOptions:opts,required:!!(f.config&&f.config.required),unique:!!(f.config&&f.config.unique)});
const g=L((await api('desk','GET',`/modules/${TK}/fields`)).j?.data).find(x=>x.fieldName==='priority');led('Desk Tickets priority default removed '+p.s+' now='+JSON.stringify(g.datatypeOptions?.default_value??null));
return {put:E(p).slice(0,300),now:g.datatypeOptions?.default_value??null,allowed:g.datatypeOptions?.allowed_values};
