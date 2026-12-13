const O=S('ndc-staging-owner');const o={};
const r=await O('GET','/desk/kb/articles?limit=100');const l=arr(r.j?.data);o.s=r.s;o.n=l.length;
if(l[0])o.keys=Object.keys(l[0]).join(' ');
o.rows=l.map(a=>[a.title,a.status,a.visibility||a.permission||a.audience,a.department?.name||a.department_id,a.language||a.locale,a.slug]).slice(0,60);
save('stg-kb-articles.json',l.map(a=>({id:a.id,title:a.title,status:a.status,visibility:a.visibility||a.permission,dept:a.department?.name||a.department_id,lang:a.language,slug:a.slug})));
return o;
