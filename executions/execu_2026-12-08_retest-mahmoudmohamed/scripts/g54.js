const s=S('ndc-staging-owner');const o={};const W='/salesiq/desk-integration/kb-sync';
const c=await s('GET',W+'/categories');o.cat=JSON.stringify(arr(c.j?.data?.categories||c.j?.data).find(x=>/QA RT 3191/.test(x.name)));
const g=(await s('GET',W)).j?.data;o.last=JSON.stringify(g?.last_run||g?.latest_run||Object.keys(g)).slice(0,400);
const st=JSON.parse(fs.readFileSync(path.join(RUN,'out/stg-3191-state.json'),'utf8'));const a=(await s('GET','/desk/kb/articles/'+st.kbArt)).j.data;o.art={status:a.status,vis:a.visibility,cat:a.category_id,sec:a.section_id};
const all=await s('GET','/salesiq/articles?page=1&page_size=100');o.salesiqArts=all.s+' n='+arr(all.j?.data?.items||all.j?.data).length+' '+JSON.stringify(arr(all.j?.data?.items||all.j?.data).slice(0,3).map(x=>x.title+'|'+x.status)).slice(0,300);
return o;
