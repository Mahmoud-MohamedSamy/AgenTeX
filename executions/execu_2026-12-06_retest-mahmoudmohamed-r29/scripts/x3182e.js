const M=made.orph;
const d=await api('crm','DELETE',`/modules/${M}?cascade=true`);log("delete cascade",E(d).slice(0,1200));
if(d.s<300){led('CRM module QA RT29 Orphan deleted (cascade) '+d.s);made.orphDeleted=true;keep();}
await sleep(3000);
log('module get',E(await api('crm','GET',`/modules/${M}`)).slice(0,200));
const P={wf:'/workflow/rules/',ar:'/workflow/assignment-rules/',act:'/workflow/actions/',ap:'/workflow/approval-processes/',rp:'/workflow/review-processes/'};
for(const[k,id]of Object.entries(made.r3182)){const r=await api('crm','GET',P[k]+id);const x=r.j?.data||{};log(k,r.s,JSON.stringify({moduleId:x.moduleId,moduleName:x.moduleName,module:x.module,isActive:x.isActive,status:x.status,orphan:x.moduleDeleted??x.isOrphaned??x.orphaned}),Object.keys(x).filter(k=>/module|orphan|delet|active|status/i.test(k)).join(','));}
