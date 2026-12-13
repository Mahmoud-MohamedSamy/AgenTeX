const s=S('ndc-staging-owner');const o={};const S0=JSON.parse(fs.readFileSync(path.join(RUN,'out/stg-3191-state.json'),'utf8'));
let r=await s('POST',`/desk/kb/articles/${S0.kbArt}/publish`,{});o.repub=r.s;ledger(`STG: KB article ${S0.kbArt} republished`);await sleep(75000);
const l=arr((await s('GET','/salesiq/articles?page=1&page_size=50&q=QA%20RT')).j?.data?.articles);o.afterSync=l.map(x=>x.title.slice(12,40)+'|'+x.status);
for(const a of l.filter(x=>x.status!=='published')){const p=await s('POST',`/salesiq/articles/${a.id}/publish`,{});o['pub '+a.title.slice(12,30)]=p.s}
o.final=arr((await s('GET','/salesiq/articles?page=1&page_size=50&q=QA%20RT')).j?.data?.articles).map(x=>x.title.slice(12,40)+'|'+x.status);return o;
