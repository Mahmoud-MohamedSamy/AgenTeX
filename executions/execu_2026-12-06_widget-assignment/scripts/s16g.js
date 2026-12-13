eval(fs.readFileSync(path.join(RUN,'scripts/la-lib.js'),'utf8'));const H={'x-app-key':'salesiq'};const IF=RUN+'/out/t16o-ids.json';const X=JSON.parse(fs.readFileSync(IF,'utf8'));const o={};
const r=await O('GET','/salesiq/articles?page_size=100',undefined,H);const d=r.j?.data;const L=Array.isArray(d)?d:(d?.items||d?.articles||[]);
o.total=L.length;o.all=L.map(a=>({id:a.id.slice(0,8),o:a.origin,t:(a.title||'').slice(0,35),dep:(a.department_id||'').slice(0,8),st:a.status,syn:a.synced_at}));
const mine=L.filter(a=>(a.department_id===X.dept||(a.department_ids||[]).includes(X.dept)));
o.mine=mine.map(a=>({id:a.id.slice(0,8),t:(a.title||'').slice(0,40),st:a.status,src:a.source||a.origin}));
X.articles=mine.map(a=>a.id);fs.writeFileSync(IF,JSON.stringify(X,null,1));
for(const a of mine){if(a.status==='published')continue;const p=await O('POST','/salesiq/articles/'+a.id+'/publish',{},H);a._p=p.s+' '+(p.s>=300?p.t.slice(0,200):'')}
o.pub=mine.map(a=>a._p);if(mine.length)ledger('T16 AI: KB sync made '+mine.length+' Omni articles (QA chat dept) '+X.articles.map(x=>x.slice(0,8)).join(',')+'; published — DELETE with kb-sync off');
await sleep(5000);o.rows=(await O('GET',`/help-centers/${HCW}/assistant`)).j.data.rows.filter(r=>!r.ok).map(r=>r.key+':'+r.reason);
const g=await guest();o.assistantGuest=(await V(g,'GET','guided/assistant?fresh=1')).t.slice(0,200);return o;
