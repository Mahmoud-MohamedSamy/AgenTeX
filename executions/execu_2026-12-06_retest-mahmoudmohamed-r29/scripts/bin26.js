const LF='9f189148-feb5-4d70-b1e8-5bd8de533d04',VO='ff2611f5-4c5b-4cd2-8853-dd8767f401b6';const o={};
for(const app of ['crm','desk']){const mine=[];for(let p=0,cur='';p<60;p++){const r=await api(app,'GET',`/audit/recycle-bin/items?app_key=${app}&app_key=iam&app_key=workflow&app_key=reporting&limit=200${cur}`);for(const it of L(r.j?.data))if(it.module_id===LF||/^(QA LF|QA RT26)/i.test(it.record_label||'')||/QA RT26/i.test(it.record_label||''))mine.push(it.id);const n=r.j?.meta?.next_cursor;if(!n)break;cur='&cursor='+encodeURIComponent(n);}
 let pg=0;for(let i=0;i<mine.length;i+=25){const r=await api(app,'POST','/audit/recycle-bin/delete',{ids:mine.slice(i,i+25)});if(r.s<300)pg+=Math.min(25,mine.length-i);else o[app+'Err']=r.s+' '+E(r).slice(0,150);}o[app+'Bin']=pg+'/'+mine.length;}
// verify
o.lfModule=(await api('crm','GET',`/modules/${LF}`)).s;o.dept=(await api('desk','GET',`/desk/departments/${VO}`)).s;
o.sla=JSON.stringify(L((await api('desk','GET','/desk/sla/policies')).j?.data)).includes('QA RT26');
const nm=x=>(JSON.stringify(x||{}).match(/QA (LF|RT26)/g)||[]).length;
for(const [k,p] of [['wf','/workflow/rules'],['ap','/workflow/approval-processes'],['ar','/workflow/assignment-rules']])o[k]=nm((await api('crm','GET',p+'?limit=500')).j);
o.queueLF=L((await api('crm','GET','/workflow/approvals/queue?limit=100')).j?.data).filter(a=>a.moduleId===LF).length;
log(JSON.stringify(o));led('6 Dec cleanup verify RT26+LF '+JSON.stringify(o));
