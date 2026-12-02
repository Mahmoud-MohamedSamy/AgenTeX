const O=P('owner');const o={};const cats=(await O('GET','/desk/kb/categories')).j?.data?.categories||[];
o.cats=cats.map(c=>[c.id.slice(0,8),c.name,c.article_count,c.department_name,c.hidden_from_help_center,(c.sections||[]).length]);
const desk=cats.find(c=>c.name==='Desk'),omni=cats.find(c=>c.name==='Omnichannel');o.ids={desk:desk?.id,omni:omni?.id};
const arts=arr((await O('GET','/desk/kb/articles?page_size=100')).j?.data);o.total=arts.length;o.keys=Object.keys(arts[0]||{}).join(',');
o.deskArts=arts.filter(a=>a.category_id===desk?.id).map(a=>[a.title,a.status,a.visibility,JSON.stringify(a.tags||[]),JSON.stringify(a.apps||a.app_keys||a.products||'')]);
o.omniArts=arts.filter(a=>a.category_id===omni?.id).map(a=>[a.title,a.status,a.visibility,JSON.stringify(a.tags||[])]);
return o;
