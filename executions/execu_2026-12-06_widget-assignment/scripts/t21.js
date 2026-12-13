eval(fs.readFileSync(path.join(RUN,'scripts/la-lib.js'),'utf8'));const o={};
const L=arr((await O('GET',`/modules/${TM}/records?limit=20&q=${encodeURIComponent('QA HWA RR10')}`)).j?.data).map(fl);o.rr10=L.map(x=>`#${x.ticket_number} ${x.subject}→${NM(x.owner)}`);const x=L.find(z=>z.ticket_number=='7948');if(x){o.h=(await hist(x.id)).map(s=>s.slice(0,250));o.bl=(await O('GET','/desk/tickets/'+x.id)).j?.data?.in_backlog}
return o;
