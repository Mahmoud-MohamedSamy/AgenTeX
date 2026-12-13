eval(fs.readFileSync(path.join(RUN,'scripts/la-lib.js'),'utf8'));const o={};
const r=await O('GET','/desk/agents/'+U.A1+'/workload');o.a1=JSON.stringify(r.j?.data).slice(0,900);
const L=arr((await O('GET',`/modules/${TM}/records?limit=100&q=${encodeURIComponent('QA HWA')}`)).j?.data).map(fl);o.a1DT=L.filter(x=>x.owner===U.A1&&x.department===IDS.DT).length;o.a1DTopen=L.filter(x=>x.owner===U.A1&&x.department===IDS.DT&&x.status==='Open').length;
const x=L.find(z=>/RR18 2/.test(z.subject));o.rr18_2=x&&('#'+x.ticket_number+' '+NM(x.owner));const y=L.find(z=>/RR11 1/.test(z.subject));o.rr11=y&&('#'+y.ticket_number+' '+NM(y.owner));
return o;
