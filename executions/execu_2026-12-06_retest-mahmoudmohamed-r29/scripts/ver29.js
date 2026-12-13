const out={};const nm=x=>JSON.stringify(x||{}).match(/QA RT29/g)?.length||0;
for(const [k,p] of [['wf','/workflow/rules'],['ar','/workflow/assignment-rules'],['act','/workflow/actions'],['rp','/workflow/review-processes'],['ap','/workflow/approval-processes'],['groups','/iam/groups'],['crmMods','/modules']]){const r=await api('crm','GET',p+'?limit=500');out[k]=r.s+':'+nm(r.j);}
out.leadRules=nm((await api('crm','GET','/modules/841043e1-c078-41f9-8d6e-dfd61bee45c3/sharing-rules')).j);
out.repShares=nm((await api('crm','GET',`/reporting/reports/${made.sh.report}/shares`)).j);
out.deskMods=nm((await api('desk','GET','/modules')).j);out.sla=nm((await api('desk','GET','/desk/sla/policies')).j);
const led_=fs.readFileSync(RUN+'/ledger.md','utf8');const tix=new Set(made.tickets);for(const m of led_.matchAll(/Desk ticket .* ([0-9a-f-]{36})$/gm))tix.add(m[1]);
let alive=0;for(const t of tix){const r=await api('desk','GET',`/modules/88e8ea44-1658-4df3-9930-d0902b91073d/records/${t}`);if(r.s===200)alive++;}out.ticketsAlive=alive+'/'+tix.size;
for(const app of ['crm','desk']){let c=0,cur='';for(let i=0;i<40;i++){const r=await api(app,'GET',`/audit/recycle-bin/items?app_key=${app}&app_key=iam&app_key=workflow&app_key=reporting&limit=200${cur}`);c+=L(r.j?.data).filter(it=>/QA RT29/i.test(it.record_label||'')).length;const n=r.j?.meta?.next_cursor;if(!n)break;cur='&cursor='+encodeURIComponent(n);}out['bin_'+app]=c;}
const pf=L((await api('desk','GET','/modules/88e8ea44-1658-4df3-9930-d0902b91073d/fields')).j?.data).find(f=>f.fieldName==='priority');out.deskPriorityDefault=pf?.defaultValue??pf?.default_value??null;
log(JSON.stringify(out));led('cleanup verify '+JSON.stringify(out));
