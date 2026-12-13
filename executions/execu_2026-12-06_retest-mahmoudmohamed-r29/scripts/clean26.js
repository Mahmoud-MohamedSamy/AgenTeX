const TK='88e8ea44-1658-4df3-9930-d0902b91073d',VO='ff2611f5-4c5b-4cd2-8853-dd8767f401b6',LF='9f189148-feb5-4d70-b1e8-5bd8de533d04',P26='ff68b8b4-e45e-4693-aa74-cd215957db84';const res={};
const inv=JSON.parse(fs.readFileSync(RUN+'/out/inv26.json','utf8'));
const d=async(app,k,p)=>{const r=await api(app,'DELETE',p);res[k]=(res[k]||[]);res[k].push(r.s<300?r.s:r.s+' '+E(r).slice(0,160));return r;};
// CRM automation on LF
await d('crm','wf','/workflow/rules/3ccea985-5ea1-45dc-838c-4b168b78b207');
await d('crm','ap','/workflow/approval-processes/51fcaaf4-ca80-4592-aa9a-2965cfa096a2');await d('crm','ap','/workflow/approval-processes/c4051519-bef2-43d6-a305-89357f78fa24');
// LF records in bulk
let gone=0;const ids=inv.lfIds;for(let i=0;i<ids.length;i+=100){const b=ids.slice(i,i+100);const r=await api('crm','DELETE',`/modules/${LF}/records/bulk?ids=${b.join(',')}`);if(r.s<300)gone+=b.length;else{log('bulk',r.s,E(r).slice(0,200));break;}await sleep(1000);}
res.lfRecords=gone+'/'+ids.length;
const left=L((await api('crm','GET',`/modules/${LF}/records?limit=100`)).j?.data);res.lfLeft=left.length;
if(!left.length)await d('crm','lfModule',`/modules/${LF}?cascade=true`);
// Desk
for(const t of inv.tix)await d('desk','ticket',`/modules/${TK}/records/${t.id}`);
await d('desk','sla',`/desk/sla/policies/${P26}`);
await d('desk','dept',`/desk/departments/${VO}`);
const sum={};for(const[k,v]of Object.entries(res))sum[k]=Array.isArray(v)?v.reduce((a,x)=>(a[x]=(a[x]||0)+1,a),{}):v;log(JSON.stringify(sum));led('6 Dec cleanup QA RT26 + QA LF Target: '+JSON.stringify(sum));
