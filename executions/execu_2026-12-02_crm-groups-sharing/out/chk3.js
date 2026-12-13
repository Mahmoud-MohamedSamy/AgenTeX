const _m=arr((await api('GET','/modules')).j.data);log(_m.map(x=>x.apiName+'/'+x.moduleKey).join(' '));
const mods=arr((await api('GET','/modules')).j.data);const m=mods.find(x=>(x.apiName==='qa_reg_custom'||x.moduleKey==='qa_reg_custom'));
const f=await api('GET','/modules/'+m.id+'/fields');const fields=arr(f.j.data);
const r=await api('GET','/modules/'+m.id+'/records?page_size=20');
const cf=await api('GET','/modules/'+m.id+'/sharing-rules/criteria-fields');
return {mid:m.id,vis:m.recordVisibility,fields:fields.map(x=>[x.apiName||x.api_name,x.dataType||x.data_type||x.type,x.required||x.isRequired?'REQ':''].join(':')).join(' '),recs:arr(r.j.data).map(x=>[x.id.slice(0,8),JSON.stringify(x.data).slice(0,160),x.owner_id||x.ownerId||(x.data&&x.data.owner)].join(' | ')),recKeys:Object.keys(arr(r.j.data)[0]||{}).join(','),cf:[cf.s,JSON.stringify(cf.j.data).slice(0,1500)]};
