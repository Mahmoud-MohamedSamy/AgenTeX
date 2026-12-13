eval(fs.readFileSync(path.join(RUN,'scripts/la-lib.js'),'utf8'));
const TECH='19510fdc-91f3-4a7a-8888-153f1318b765';const o={start:new Date().toISOString(),runs:[]};const g=await guest();
const G={email:'qa.hwa.guest@example.com','contact.last_name':'QA HWA Guest'};
const {fid}=await formFor(g,TECH);const fm=await V(g,'GET','forms/'+fid);o.formFields=(fm.j?.data?.fields||[]).map(x=>x.key+(x.required?'*':''));
const rule=(await allRules('direct')).find(x=>x.name==='QA LAG');o.ruleActive=rule?.is_active;if(!rule?.is_active)return o;
for(let i=1;i<=12;i++){const withCat=i%2===1;const s=`QA HWA CAT ${i} ${withCat?'with':'without'}`;
 const v=withCat?{...G,category:'general',priority:'low'}:{...G};const r=await file(g,s,v,{},TECH);
 o.runs.push({i,s,withCat,num:r.num,tid:r.tid,st:r.s});if(r.num)ledger(`8 Dec D11 category test: ticket #${r.num} "${s}" via WT widget (guest) — DELETE`);
 fs.writeFileSync(RUN+'/out/cat8.json',JSON.stringify(o,null,1));await sleep(20000)}
await sleep(30000);
for(const x of o.runs){if(!x.tid)continue;const a=await O('GET','/desk/tickets/'+x.tid+'/activity');const ev=arr(a.j?.data).length?arr(a.j.data):(a.j?.data?.items||[]);const cr=ev.find(e=>e.action==='ticket.created');
 x.atCreate=cr?.summary?.initial?.owner_id?cr.summary.initial.owner_id.slice(0,8):'none';x.cv=Object.keys(cr?.summary?.created_values||{}).join(',');x.now=(await getT(x.tid)).owner?'set':'none';x.actions=ev.map(e=>e.action)}
fs.writeFileSync(RUN+'/out/cat8.json',JSON.stringify(o,null,1));return o.runs.map(x=>`#${x.num} ${x.s}: atCreate=${x.atCreate} now=${x.now} fields=${x.cv}`);
