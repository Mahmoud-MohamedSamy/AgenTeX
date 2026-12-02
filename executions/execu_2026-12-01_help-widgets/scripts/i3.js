const O=P('owner');const nums=JSON.parse(fs.readFileSync(RUN+'/out/i1-nums.json','utf8')).map(x=>x[2]);
const t=await ticketsByNum(O,nums);const who=id=>id===OWNID?'OWN':id===AGID?'AG2':id;
return Object.values(t).map(f=>[f.ticket_number,f.subject,who(f.owner),f.department===PUB?'QA-PUB':f.department,f.channel,f.source,f.contact_id||f.contact,f.account_id||f.account,Object.keys(f).filter(k=>/work|context|host|widget/i.test(k)).join('/')]);
