eval(fs.readFileSync(path.join(RUN,'scripts/la-lib.js'),'utf8'));const o={};
let r=await O('DELETE',`/desk/departments/${IDS.DT}?transfer_to_department_id=${IDS.DT2}`);o.q=r.s+' '+r.t.slice(0,300);
if(r.s>=300){r=await O('DELETE',`/desk/departments/${IDS.DT}`,{transfer_to_department_id:IDS.DT2});o.b=r.s+' '+r.t.slice(0,300)}
const d2=(await O('GET',`/desk/departments/${IDS.DT2}`)).j?.data;o.dt2count=d2?.ticket_count;const d1=await O('GET',`/desk/departments/${IDS.DT}`);o.dt=d1.s+' '+JSON.stringify({a:d1.j?.data?.is_active,c:d1.j?.data?.ticket_count});
return o;
