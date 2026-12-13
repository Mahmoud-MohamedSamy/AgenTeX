eval(fs.readFileSync(path.join(RUN,'scripts/la-lib.js'),'utf8'));const o={};
const L=arr((await O('GET',`/modules/${TM}/records?limit=60&q=${encodeURIComponent('QA HWA RR')}`)).j?.data).map(fl).sort((a,b)=>String(a.created_time).localeCompare(String(b.created_time)));
o.now=L.map(x=>`#${x.ticket_number} ${x.subject} ch=${x.channel||'-'} → ${NM(x.owner)} ${String(x.created_time).slice(11,19)}`);
for(const x of L.filter(x=>!x.owner))o['h_'+x.ticket_number]=(await hist(x.id)).map(s=>s.slice(0,200));
const d=(await O('GET',`/desk/departments/${IDS.DT}`)).j.data;o.teamAssign=d.team_assignment_enabled;const tm=(await O('GET',`/desk/teams/${IDS.TEAM}`)).j?.data;o.team=JSON.stringify(tm).slice(0,300);
return o;
