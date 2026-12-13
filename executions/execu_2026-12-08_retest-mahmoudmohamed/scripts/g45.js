const s=S('ndc-staging-owner');const o={};const st=r=>r.s+' '+(r.s>=300?r.t.slice(0,300):'');const D='1c06bdfa-f06a-46f1-9d97-41c2cfa3467b';
const l=arr((await s('GET','/desk/kb/articles?limit=100')).j?.data);const d=(await s('GET','/desk/kb/articles/'+l[0].id)).j.data;
o.sample=JSON.stringify({c:d.category_id,sec:d.section_id,dep:d.department_id,vis:d.visibility,lang:d.language,keys:Object.keys(d).join(' ')}).slice(0,600);
const cats=await s('GET','/desk/kb/categories?department_id='+D);o.cats=cats.s+' '+JSON.stringify(arr(cats.j?.data).map(x=>x.name+' '+x.id.slice(0,8)+' dep='+(x.department_id||'').slice(0,8))).slice(0,400);
return o;
