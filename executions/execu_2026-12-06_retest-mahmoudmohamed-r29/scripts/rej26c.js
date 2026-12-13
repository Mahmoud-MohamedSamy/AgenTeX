const PS=['51fcaaf4-ca80-4592-aa9a-2965cfa096a2','c4051519-bef2-43d6-a305-89357f78fa24'];
const d=L((await api('crm','GET','/workflow/approvals/queue?limit=100')).j?.data).filter(a=>PS.includes(a.processId));const out={};
for(const a of d){let r=await api('crm','POST',`/workflow/approvals/${a.instanceId}/reject`,{comment:'QA cleanup 6 Dec (test data)'});let k='reject '+r.s;if(r.s>=300){r=await api('crm','POST',`/workflow/approvals/${a.instanceId}/cancel`,{});k+=' cancel '+r.s+' '+E(r).slice(0,120);}out[k]=(out[k]||0)+1;}
log(d.length,JSON.stringify(out));led('6 Dec cleanup: QA LF pending approvals '+JSON.stringify(out));
