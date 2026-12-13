const O=S('ndc-staging-owner');const l=JSON.parse(fs.readFileSync(RUN+'/out/stg-3189-articles.json','utf8'));const out=[];
for(const a of l){const r=await O('POST',`/desk/kb/articles/${a[2]}/publish`,{});out.push([a[0].slice(-22),r.s,r.j?.data?.status,r.s>=300?r.t.slice(0,200):''])}
return out;
