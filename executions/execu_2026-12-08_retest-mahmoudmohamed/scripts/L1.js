const p=P('owner');const l=JSON.parse(fs.readFileSync(RUN+'/out/live-kb-articles.json','utf8'));const o={};
const d=(await p('GET','/desk/kb/articles/'+l[0].id)).j.data;o.keys=Object.keys(d).join(' ');o.meta=JSON.stringify({c:d.category_id,s:d.section_id,dep:d.department_id,vis:d.visibility,lang:d.language,tr:d.translations&&Object.keys(d.translations)});
const cats=await p('GET','/desk/kb/categories?limit=100');o.cats=arr(cats.j?.data).map(c=>[c.id.slice(0,8),c.name,c.department_id||c.department?.name,c.visibility]);
const deps=await p('GET','/desk/departments?limit=50');o.deps=arr(deps.j?.data).map(x=>[x.id.slice(0,8),x.name,x.visibility||x.is_public]);
// stg article that is other department? check staging categories
const s=S('ndc-staging-owner');const sc=await s('GET','/desk/kb/categories?limit=100');o.stgCats=arr(sc.j?.data).map(c=>[c.id.slice(0,8),c.name,c.department_id?.slice?.(0,8)||c.department?.name]);
return o;
