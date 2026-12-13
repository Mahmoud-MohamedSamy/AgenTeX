const O=S('ndc-staging-owner');const l=JSON.parse(fs.readFileSync(RUN+'/out/stg-kb-articles.json','utf8'));
const a=(await O('GET','/desk/kb/articles/'+l.find(x=>x.slug.startsWith('how-to-reset')).id));const d=a.j?.data;
return {s:a.s,keys:Object.keys(d||{}).join(' '),sample:JSON.stringify({...d,body:undefined,content:undefined,body_html:undefined}).slice(0,1200),bodyKey:Object.keys(d||{}).filter(k=>/body|content|html/.test(k))};
