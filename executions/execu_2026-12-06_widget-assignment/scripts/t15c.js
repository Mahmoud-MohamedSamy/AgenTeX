eval(fs.readFileSync(path.join(RUN,'scripts/la-lib.js'),'utf8'));const o={};
const tm=(await O('GET',`/desk/teams/${IDS.TEAM}`)).j?.data;o.keys=Object.keys(tm||{});o.members=JSON.stringify(tm.members||tm.member_user_ids||tm.team?.member_user_ids||tm.team?.members).slice(0,300);
const m=await O('GET',`/desk/teams/${IDS.TEAM}/members`);o.m=m.s+' '+m.t.slice(0,300);
const r=(await allRules('round_robin',IDS.DT)).find(x=>x.id===IDS.RR05);o.rule=JSON.stringify(r?.targets).slice(0,500);
return o;
