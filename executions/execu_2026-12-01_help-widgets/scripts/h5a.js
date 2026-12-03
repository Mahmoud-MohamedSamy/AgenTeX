const WT=S('ndc-staging-owner');const HCW='e74f2abb-e28d-400e-908c-f2c54862e389';const o={};
const l=await WT('GET',`/help-centers/${HCW}/accounts?limit=100`);o.qaAccounts=(l.j?.data?.accounts||[]).filter(a=>/^qa[.-]/i.test(a.email||'')).map(a=>a.email+' '+a.origin+' '+a.status);o.total=(l.j?.data?.accounts||[]).length;
const r=await WT('POST',`/help-centers/${HCW}/invitations`,{emails:['qa.hw.case5@example.com']});o.invite=r.s+' '+r.t.replace(/(token|link|url)":"[^"]{8,}/gi,(m,k)=>k+'":"<len '+m.length+'>').slice(0,500);
if(r.s<300)ledger('STG CASE5: HC invitation qa.hw.case5@example.com — REVOKE/DELETE');return o;
