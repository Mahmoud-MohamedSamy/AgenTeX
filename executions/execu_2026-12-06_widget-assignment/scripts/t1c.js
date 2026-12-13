eval(fs.readFileSync(path.join(RUN,'scripts/la-lib.js'),'utf8'));const o={};
LA('ticket #7856 "QA HWA probe" via WT widget — DELETE');IDS.tickets.push('7856');saveIds();
const rl=await allRules('direct');const x=rl.find(r=>r.id===IDS.R_DIR);o.rule=JSON.stringify(x).slice(0,900);o.order=rl.map(r=>r.name+(r.is_active?'':'(off)')).slice(0,12);
const l=arr((await O('GET',`/modules/${TM}/records?limit=20&q=${encodeURIComponent('QA HWA')}`)).j?.data).map(fl);const t=l.find(z=>z.ticket_number=='7854');o.t=JSON.stringify({dept:t.department===IDS.DT,owner:t.owner,channel:t.channel,subject:t.subject,created:t.created_time}).slice(0,300);
const a=await O('GET','/desk/tickets/'+t.id+'/activity');o.act=JSON.stringify(a.j?.data).slice(0,1500);
const n=await O('GET','/desk/settings/assignment')||{};const ns=await O('GET','/desk/assignment/notification-settings');o.master=ns.s+' '+ns.t.slice(0,400);
return o;
