const ids=new Set([...made.tickets,made.acc,made.sh.lead,...made.fxRecs,made.fx,made.dmod,made.orph]);
const led_=fs.readFileSync(RUN+'/ledger.md','utf8');for(const m of led_.matchAll(/Desk ticket .* ([0-9a-f-]{36})$/gm))ids.add(m[1]);
for(const app of ['crm','desk']){const mine=[];let cur='';const seen=[];
 for(let i=0;i<40;i++){const r=await api(app,'GET',`/audit/recycle-bin/items?app_key=${app}&app_key=iam&app_key=workflow&app_key=files&app_key=reporting&app_key=mail&limit=200${cur}`);const items=L(r.j?.data);
  for(const it of items){if(ids.has(it.record_id)||ids.has(it.module_id)||/QA RT29/i.test(it.record_label||'')){mine.push(it.id);seen.push(it.record_label);}}
  const n=r.j?.meta?.next_cursor;if(!n)break;cur='&cursor='+encodeURIComponent(n);}
 let p=0;for(let i=0;i<mine.length;i+=25){const r=await api(app,'POST','/audit/recycle-bin/delete',{ids:mine.slice(i,i+25)});if(r.s<300)p+=Math.min(25,mine.length-i);else log('purge',r.s,E(r).slice(0,200));}
 log(app,'bin purged',p+'/'+mine.length, [...new Set(seen)].slice(0,8).join(' | '));led(`cleanup ${app} recycle bin purged ${p}/${mine.length}`);}
