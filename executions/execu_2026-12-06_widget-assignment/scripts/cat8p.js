eval(fs.readFileSync(path.join(RUN,'scripts/la-lib.js'),'utf8'));const g=await guest();const f=await V(g,'GET','forms');
const ex=arr((await O('GET',`/modules/${TM}/records?limit=20&q=${encodeURIComponent('QA HWA CAT')}`)).j?.data).map(fl).map(t=>t.ticket_number+' '+t.subject);
return {ws:!!g.ws,s:f.s,t:f.t.slice(0,300),depts:(f.j?.data?.departments||[]).map(x=>x.name+':'+(x.forms||[]).length),existing:ex};
