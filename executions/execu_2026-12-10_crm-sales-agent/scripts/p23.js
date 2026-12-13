const x=require('./sa.js');const fs=require('fs');(async()=>{const AG=x.AG,O=x.own,E=r=>r.s+(r.s>=300?'('+(r.j?.error?.code||'')+')':'');
const pp=await O('GET','/iam/profiles/'+x.st.saProfile+'/permissions?app_key=crm');fs.writeFileSync(x.RUN+'/baseline/sales-agent-profile-perms.json',JSON.stringify(pp.j,null,1));
const keys=[...new Set((JSON.stringify(pp.j?.data||{}).match(/"[a-z_]+(?:[.:][a-z_]+)+"/g)||[]))];console.log('perms',pp.s,keys.length,keys.join(' ').slice(0,1500));
x.res('M7',keys.some(k=>/(manage|delete|write|create|update|edit)/.test(k))?'Finding':'Pass','Sales Agent profile '+x.st.saProfile+' has '+keys.length+' permission keys: '+keys.join(' ').slice(0,500));
const [d1,d2]=await Promise.all([O('POST','/agents/'+AG+'/deploy',{}),O('POST','/agents/'+AG+'/deploy',{})]);const v=(await O('GET','/agents/'+AG)).j.data;
x.res('B16',(d1.s<300)&&(d2.s<300)&&d1.j?.data?.version_no!==d2.j?.data?.version_no?'Finding':'Pass','two deploys at once (no changes) -> '+E(d1)+' v'+d1.j?.data?.version_no+' / '+E(d2)+' v'+d2.j?.data?.version_no+'; agent now v'+v.deployed_version_no+'. Earlier pair right after a settings change: both 503 AGENT_SALES_ASSIGNABLE_FAILED (nothing deployed).');x.ledger('B16 double deploy -> v'+v.deployed_version_no);
x.res('B12','Blocked','Draft with covering on + company sender saves (200, by design: deploy is the gate), but every deploy with covering on is refused 422 AGENT_SALES_COVER_UNAVAILABLE, so the "needs agent mailbox" refusal cannot be reached.');
x.res('C6','Blocked','Draft cover on + chosen + no users saves 200; deploy refused AGENT_SALES_COVER_UNAVAILABLE; readiness cover_users not evaluated while covering unavailable.');
})();
