eval(fs.readFileSync(path.join(RUN,'scripts/la-lib.js'),'utf8'));
const c=await O('POST','/desk/departments',{name:'QA HWA RT8d Dept',agent_user_ids:[U.OWN]});const D=c.j?.data?.id;if(!D)return c.s+' '+c.t.slice(0,300);
ledger(`8 Dec D14 retest: department "QA HWA RT8d Dept" ${D} (owner as agent) — DELETE`);fs.writeFileSync(RUN+'/out/r8d-ids.json',JSON.stringify({D},null,1));
const d=(await O('GET','/desk/departments/'+D)).j.data;return {D,count:d.ticket_count,agents:d.agent_user_ids?.length,vis:d.visibility};
