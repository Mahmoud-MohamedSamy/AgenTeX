const TK='88e8ea44-1658-4df3-9930-d0902b91073d', res=[];
const del=async(app,what,p)=>{const r=await api(app,'DELETE',p);const ok=r.s<300||r.s===404;res.push([what,r.s,ok?'':E(r).slice(0,200)]);return r;};
// 1. CRM orphan automation items
const o=made.r3182;
await del('crm','wf',`/workflow/rules/${o.wf}`);await del('crm','ar',`/workflow/assignment-rules/${o.ar}`);await del('crm','action',`/workflow/actions/${o.act}`);
await del('crm','rp',`/workflow/review-processes/${o.rp}`);await del('crm','ap',`/workflow/approval-processes/${o.ap}`);
// 2. sharing: report share, rule, lead, group
const s=made.sh;
await del('crm','report share',`/reporting/reports/${s.report}/shares/${s.repShare}`);
for(const r of s.rules)await del('crm','sharing rule',`/modules/841043e1-c078-41f9-8d6e-dfd61bee45c3/sharing-rules/${r}`);
await del('crm','lead',`/modules/841043e1-c078-41f9-8d6e-dfd61bee45c3/records/${s.lead}`);
await del('crm','group',`/iam/groups/${s.group}`);
// 3. CRM FX module (cascade), account
await del('crm','fx module',`/modules/${made.fx}?cascade=true`);
await del('crm','account',`/modules/${made.accMod}/records/${made.acc}`);
// 4. Desk tickets (made + ledger), SLA policies, desk module
const led_=fs.readFileSync(RUN+'/ledger.md','utf8');const tix=new Set(made.tickets);for(const m of led_.matchAll(/Desk ticket .* ([0-9a-f-]{36})$/gm))tix.add(m[1]);
log('tickets',tix.size);for(const t of tix)await del('desk','ticket',`/modules/${TK}/records/${t}`);
await del('desk','sla',`/desk/sla/policies/${made.sla}`);await del('desk','sla2',`/desk/sla/policies/${made.sla2}`);
await del('desk','desk module',`/modules/${made.dmod}?cascade=true`);
const bad=res.filter(r=>r[2]);log('done',res.length,'failed',bad.length);for(const b of bad)log(JSON.stringify(b));
const tally={};for(const r of res)tally[r[0]+' '+r[1]]=(tally[r[0]+' '+r[1]]||0)+1;log(JSON.stringify(tally));
led('cleanup pass 1: '+JSON.stringify(tally));
