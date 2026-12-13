const x=require('./sa.js');(async()=>{const AG=x.AG,O=x.own;const cur=(await O('GET','/agents/'+AG)).j.data;const base={name:cur.name,description:'',definition:cur.draft_definition};
const b=JSON.parse(JSON.stringify(base));Object.assign(b.definition.sales,{max_new_leads_per_day:-1,max_emails_per_day:501,default_language:'xx'});b.definition.sales.cover.after_hours=73;
const p=await O('PUT','/agents/'+AG+'/draft',b);const g=(await O('GET','/agents/'+AG)).j.data.draft_definition.sales;
console.log('stored',JSON.stringify({l:g.max_new_leads_per_day,e:g.max_emails_per_day,lang:g.default_language,ch:g.cover.after_hours}));
const d=await O('POST','/agents/'+AG+'/deploy',{});console.log('deploy',d.s,x.err(d));
const dep=(await O('GET','/agents/'+AG)).j.data;console.log('deployed no',dep.deployed_version_no);
if(d.s<300){x.ledger('DEPLOYED invalid draft (B5) v'+dep.deployed_version_no+' - restoring');}
const r=await O('PUT','/agents/'+AG+'/draft',base);const d2=d.s<300?await O('POST','/agents/'+AG+'/deploy',{}):null;
const fin=(await O('GET','/agents/'+AG)).j.data;console.log('restore',r.s,d2&&d2.s,'v',fin.deployed_version_no,'undeployed',fin.has_undeployed_changes,'leads',fin.draft_definition.sales.max_new_leads_per_day);
const st=(await O('GET','/agents/'+AG+'/sales/overview')).j.data;console.log('overview caps',st.max_new_leads_per_day,st.max_emails_per_day);
x.res('B5b',d.s<300?'Fail':'Info','Stored as sent: leads/day '+g.max_new_leads_per_day+', emails/day '+g.max_emails_per_day+', language '+g.default_language+', cover hours '+g.cover.after_hours+'; deploy '+d.s+' '+x.err(d)+' (restored, v'+fin.deployed_version_no+')');
})();
