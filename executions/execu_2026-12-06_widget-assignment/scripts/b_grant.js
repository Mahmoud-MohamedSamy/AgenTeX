// Lane B grant (user approved 6 Dec via AskUserQuestion): Omnichannel Admin → Mahmoud TAVI, Associate → QA Team 1, Mahmoud Mohamed, Dev Team 2. Owner with its OWN token file (-0004 suffix), not Lane A's.
const O=mk('S','ndc-staging-owner','a7a7a7a7-0000-0000-0000-000000000004');const SQ={'x-app-key':'salesiq'};
const prof=arr((await O('GET','/iam/profiles?app_key=salesiq',undefined,SQ)).j?.data);const pid=n=>prof.find(p=>p.name===n)?.profileId;
const ADM=pid('Admin'),ASC=pid('Associate');if(!ADM||!ASC)return{err:'profiles not found',names:prof.map(p=>p.name)};
const users=arr((await O('GET','/iam/users?app_key=salesiq&limit=200',undefined,SQ)).j?.data);
const rows=fs.readFileSync(path.join(RUN,'../../docs/Credentials/TAVI Desk Credentials.csv'),'utf8').split(/\r?\n/).slice(1).filter(Boolean).map(l=>l.split(','));
const desk=arr((await O('GET','/iam/users?app_key=desk&limit=200')).j?.data);
const out={};const base={};
for(const [label,p] of [['Mahmoud TAVI',ADM],['QA Team 1',ASC],['Mahmoud Mohamed',ASC],['Dev Team 2',ASC]]){
 const em=rows.find(x=>x[0]===label)[1].trim().toLowerCase();const u=desk.find(y=>(y.email||'').toLowerCase()===em);if(!u){out[label]='not found';continue}
 const before=users.find(y=>y.userId===u.userId);base[label]={userId:u.userId,ou:u.orgUnitId,salesiqProfiles:before?.profileNames||null};
 const r=await O('POST',`/iam/users/${u.userId}/profiles`,{profile_id:p,scope_id:u.orgUnitId},SQ);out[label]=r.s+' '+(r.s>=300?r.t.slice(0,200):'granted '+(p===ADM?'Admin':'Associate'));
 if(r.s<300)ledger(`LANE B: Omnichannel ${p===ADM?'Admin':'Associate'} profile → ${label} (${u.userId}, scope ${u.orgUnitId}) — REMOVE at cleanup (DELETE /iam/users/${u.userId}/profiles/${p}?scopeId=${u.orgUnitId}, x-app-key salesiq)`)}
save('laneB-grant-baseline.json',{ADM,ASC,base});
const after=arr((await O('GET','/iam/users?app_key=salesiq&limit=200',undefined,SQ)).j?.data);out.after=Object.values(base).map(b=>{const a=after.find(y=>y.userId===b.userId);return (a?.displayName||b.userId)+' | '+JSON.stringify(a?.profileNames)});
return out;
