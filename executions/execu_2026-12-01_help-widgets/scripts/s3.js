const O=P('owner');const o={};const AG='caf1e517-fe36-4df2-94d3-bfcad081f6da';
const u=arr((await O('GET','/iam/users?limit=100')).j?.data);const m=u.find(y=>y.userId===AG);const peer=u.find(y=>y.userId==='a91078e2-00a1-48f4-aea2-7c5ec89f55d4');o.ou=[m?.orgUnitId,peer?.orgUnitId];
const a=await O('POST',`/iam/users/${AG}/profiles`,{profile_id:'44444444-4444-4444-4444-444444444402',scope_id:m.orgUnitId||peer.orgUnitId});o.assign=a.s+' '+a.t.slice(0,300);
if(a.s<300)ledger(`PROD: mahmoud (caf1e517) given Desk Agent profile 44444444-…402 scope ${m.orgUnitId||peer.orgUnitId} — REMOVE at cleanup`);
for(const id of ['974ffbe3-cff4-41b8-b011-4feaeb35edc9','13289b68-9af3-4a7b-ae9b-a32af7ebfaed']){const r=await O('PATCH',`/desk/departments/${id}`,{visibility:'public'});o['patch_'+id.slice(0,4)]=r.s+' '+(r.s<300?'vis='+r.j?.data?.visibility+' active='+r.j?.data?.is_active:r.t.slice(0,300))}
return o;
