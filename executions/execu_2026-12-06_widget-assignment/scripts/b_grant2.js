const O=mk('S','ndc-staging-owner','a7a7a7a7-0000-0000-0000-000000000004');const SQ={'x-app-key':'salesiq'};
const g=JSON.parse(fs.readFileSync(RUN+'/out/laneB-grant-baseline.json','utf8'));const b=g.base['Mahmoud TAVI'];const o={};
const add=await O('POST',`/iam/users/${b.userId}/profiles`,{profile_id:g.ADM},SQ);o.addTenantWide=add.s+' '+(add.s>=300?add.t.slice(0,250):'');
if(add.s<300){ledger(`LANE B: Omnichannel Admin → Mahmoud TAVI tenant-wide (no scope) — REMOVE at cleanup (DELETE /iam/users/${b.userId}/profiles/${g.ADM}, x-app-key salesiq)`);
 const del=await O('DELETE',`/iam/users/${b.userId}/profiles/${g.ADM}?scopeId=${b.ou}`,undefined,SQ);o.delScoped=del.s+' '+(del.s>=300?del.t.slice(0,200):'');if(del.s<300)ledger('LANE B: scoped Admin grant on Mahmoud TAVI removed (replaced by tenant-wide)')}
const u=arr((await O('GET','/iam/users?app_key=salesiq&limit=200',undefined,SQ)).j?.data).find(x=>x.userId===b.userId);o.now=JSON.stringify(u?.profileNames)+' '+JSON.stringify(u?.profiles||u?.assignments||'').slice(0,300);return o;
