eval(fs.readFileSync(path.join(RUN,'scripts/la-lib.js'),'utf8'));
const l=arr((await O('GET',`/modules/${TM}/records?limit=20&q=${encodeURIComponent('QA HWA GT')}`)).j?.data).map(fl);
const out=[];for(const t of l){out.push({num:t.ticket_number,subject:t.subject,owner:NM(t.owner),dept:t.department,channel:t.channel,created:t.created_time,id:t.id,hist:await hist(t.id)})}return out;
