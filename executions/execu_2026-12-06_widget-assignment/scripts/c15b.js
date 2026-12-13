eval(fs.readFileSync(path.join(RUN,'scripts/la-lib.js'),'utf8'));const o={};const X=JSON.parse(fs.readFileSync(RUN+'/out/t1516-ids.json','utf8'));const TECH='19510fdc-91f3-4a7a-8888-153f1318b765';
const r=(await allRules('direct')).filter(x=>/QA HWA/.test(x.name));o.rules=r.map(x=>JSON.stringify({n:x.name,a:x.is_active,t:x.targets}).slice(0,400));
o.ns=JSON.stringify((await O('GET','/desk/assignment/notification-settings')).j.data).slice(0,300);
o.t7954=NM((await getT('9414bcc6-dc20-4dd2-a97e-d3ea4810fc16')).owner);
const g=await guest();const s=await file(g,'QA HWA GT control via API',{email:'qa.hwa.guest@example.com','contact.last_name':'QA HWA Guest'},{},TECH);o.ctrl=s.s+' #'+s.num+' '+(s.e||'');
if(s.tid){ledger('T15/T16: ticket #'+s.num+' "QA HWA GT control via API" — DELETE');const w=await waitOwner(s.tid,40);o.ctrlOwner=w;o.ctrlHist=await hist(s.tid)}
const g2=await guest();const s2=await file(g2,'QA HWA GT Booking › QA HWA GT Something else (API)',{email:'qa.hwa.guest@example.com','contact.last_name':'QA HWA Guest'},{},TECH);o.arrow=s2.s+' #'+s2.num;if(s2.tid){ledger('T15/T16: ticket #'+s2.num+' arrow subject via API — DELETE');o.arrowOwner=(await waitOwner(s2.tid,40))}
return o;
