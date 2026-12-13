const TK='88e8ea44-1658-4df3-9930-d0902b91073d',VO='ff2611f5-4c5b-4cd2-8853-dd8767f401b6',LF='9f189148-feb5-4d70-b1e8-5bd8de533d04';const out={};
// tickets: page through all, keep QA RT26 subject or VO dept
const tix=[];let cur='',pages=0;for(;pages<200;pages++){const r=await api('desk','GET',`/modules/${TK}/records?limit=200${cur}`);if(pages===0)out.firstStatus=r.s;const d=L(r.j?.data);for(const x of d){const f=flat(x.data||x);if(/QA RT26/i.test(f.subject||'')||f.department===VO)tix.push({id:x.id,no:x.recordNumber,s:f.subject,dep:f.department===VO?'VO':'other'});}
 const n=r.j?.meta?.next_cursor||r.j?.meta?.nextCursor;if(!n||!d.length)break;cur='&cursor='+encodeURIComponent(n);}
out.pages=pages+1;out.tickets=tix.length;out.ticketList=tix.map(t=>'#'+t.no+' '+t.dep+' '+t.s).join(' | ');
const pol=L((await api('desk','GET','/desk/sla/policies')).j?.data);const p26=pol.filter(p=>/QA RT26/i.test(p.name||'')||JSON.stringify(p).includes(VO));out.sla=p26.map(p=>p.id+' '+p.name);
const dep=await api('desk','GET',`/desk/departments/${VO}`);out.dept=dep.s+' '+(dep.j?.data?.name||'');
const lfm=await api('crm','GET',`/modules/${LF}`);out.lf=lfm.s+' '+(lfm.j?.data?.name||lfm.j?.data?.label||'');
out.lfRecs=L((await api('crm','GET',`/modules/${LF}/records?limit=200`)).j?.data).length;
// anything else pointing at LF (other modules' lookups) 
const mods=L((await api('crm','GET','/modules')).j?.data);const refs=[];for(const m of mods){if(m.id===LF)continue;for(const f of L((await api('crm','GET',`/modules/${m.id}/fields`)).j?.data))if(JSON.stringify(f).includes(LF))refs.push((m.moduleKey||m.name)+'.'+f.fieldName);}out.lfRefs=refs;
out.lfModsNamed=mods.filter(m=>/QA LF/i.test(m.name||m.label||'')).map(m=>m.id+' '+(m.name||m.label));
fs.writeFileSync(RUN+'/out/inv26.json',JSON.stringify({tix,...out},null,1));log(JSON.stringify(out).slice(0,3000));
