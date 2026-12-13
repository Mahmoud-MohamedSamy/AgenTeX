const O=mk('S','ndc-staging-owner','a7a7a7a7-0000-0000-0000-000000000004');const SQ={'x-app-key':'salesiq'};
const g=JSON.parse(fs.readFileSync(RUN+'/out/laneB-grant-baseline.json','utf8'));const o={};
for(const l of ['QA Team 1','Mahmoud Mohamed','Dev Team 2']){const b=g.base[l];const r=await O('DELETE',`/iam/users/${b.userId}/profiles/${g.ASC}?scopeId=${b.ou}`,undefined,SQ);o[l]=r.s+(r.s>=300?' '+r.t.slice(0,200):'');if(r.s<300)ledger(`LANE B: IAM Associate grant removed from ${l} (did not make them operators)`)}
const u=arr((await O('GET','/iam/users?app_key=salesiq&limit=200',undefined,SQ)).j?.data);o.now=['QA Team 1','Mahmoud Mohamed','Dev Team 2'].map(l=>l+' '+JSON.stringify(u.find(x=>x.userId===g.base[l].userId)?.profileNames||null));return o;
