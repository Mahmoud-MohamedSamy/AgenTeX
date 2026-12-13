eval(fs.readFileSync(path.join(RUN,'scripts/la-lib.js'),'utf8'));const o={};const all=new Map();
for(const q of ['QA LAG','QA HWA CAT']){const r=await O('GET',`/modules/${TM}/records?limit=50&q=${encodeURIComponent(q)}`);arr(r.j?.data).map(fl).forEach(x=>all.set(x.id,x))}
const L=[...all.values()].filter(x=>+x.ticket_number>=7984&&+x.ticket_number<=8003&&/^(QA LAG \d+|QA HWA CAT \d+ (with|without))$/.test(x.subject));
o.found=L.map(x=>x.ticket_number).sort().join(',');o.n=L.length;
o.del={};for(const x of L){const s=(await O('DELETE','/modules/'+TM+'/records/'+x.id)).s;o.del[s]=(o.del[s]||0)+1}
const rule=(await allRules('direct')).find(x=>x.name==='QA LAG');o.rule=rule?(await O('DELETE','/desk/assignment-rules/'+rule.id)).s:'not found';
ledger('8 Dec CLEANUP (user asked): QA LAG rule '+(rule?.id||'')+' '+o.rule+'; tickets '+o.found+' '+JSON.stringify(o.del));
await sleep(3000);const items=[];let cur=null;for(let i=0;i<5;i++){const x=await O('GET','/audit/recycle-bin/items?limit=100'+(cur?'&cursor='+encodeURIComponent(cur):''));items.push(...arr(x.j?.data));cur=x.j?.meta?.next_cursor;if(!cur)break}
const ids=new Set(L.map(x=>x.id));if(rule)ids.add(rule.id);const m=items.filter(x=>ids.has(x.record_id)||/"(QA LAG( \d+)?|QA HWA CAT \d+ (with|without))"/.test(JSON.stringify(x)));o.bin=m.map(x=>x.module_key).join(',');o.purge=m.length?(await O('POST','/audit/recycle-bin/delete',{ids:m.map(x=>x.id)})).s:'none';
o.ticketsLeft=0;for(const q of ['QA LAG','QA HWA CAT'])o.ticketsLeft+=arr((await O('GET',`/modules/${TM}/records?limit=50&q=${encodeURIComponent(q)}`)).j?.data).length;
o.ruleLeft=(await allRules('direct')).filter(x=>x.name==='QA LAG').length;
const ns=(await O('GET','/desk/assignment-settings')).j?.data;o.master={direct:ns?.direct_rules_enabled,rr:ns?.round_robin_rules_enabled};
ledger('8 Dec CLEANUP verify: '+JSON.stringify({bin:m.length,purge:o.purge,ticketsLeft:o.ticketsLeft,ruleLeft:o.ruleLeft,master:o.master}));return o;
