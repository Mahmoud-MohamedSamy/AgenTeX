eval(fs.readFileSync(RUN+'/scripts/b-lib.js','utf8'));const o={};const a=await ADM('GET',`/desk/departments/${ST.deskDept}/agents`);o.agents=arr(a.j?.data).map(x=>(x.display_name||x.name)+' '+(x.user_id||x.id).slice(0,8));const c=await ADM('GET',`/desk/departments/${ST.deskDept}/channels`);o.channels=c.s+' '+c.t.slice(0,400);
const d=await ADM('GET',`/desk/departments/${ST.deskDept}`);o.dept=JSON.stringify(d.j?.data).slice(0,500);
const r=await ADM('GET',`/desk/assignment-rules?type=direct&department_id=${ST.deskDept}`);o.rules=arr(r.j?.data?.items||r.j?.data).map(x=>x.id+' '+x.name+' v'+x.version);
const r2=await ADM('GET',`/desk/assignment-rules?type=direct`);o.rulesAll=arr(r2.j?.data?.items||r2.j?.data).filter(x=>/QA HWA/.test(x.name)).map(x=>x.id+' '+x.name+' v'+x.version);return o;
