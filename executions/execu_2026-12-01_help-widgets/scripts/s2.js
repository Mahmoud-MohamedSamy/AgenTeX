const O=P('owner');const o={};
const g=await O('GET','/iam/users/a91078e2-00a1-48f4-aea2-7c5ec89f55d4/profiles');o.peerProfiles=g.s+' '+g.t.slice(0,700);
const ou=await O('GET','/iam/org-units');o.orgUnits=ou.s+' '+JSON.stringify(arr(ou.j?.data).map(x=>[x.id||x.orgUnitId,x.name,x.parentId||x.parent_id])).slice(0,500);
const PUB='974ffbe3-cff4-41b8-b011-4feaeb35edc9',INA='13289b68-9af3-4a7b-ae9b-a32af7ebfaed';
for(const id of [PUB,INA]){const d=(await O('GET',`/desk/departments/${id}`)).j.data;const r=await O('PUT',`/desk/departments/${id}`,{...d,visibility:'public'});o['put_'+id.slice(0,4)]=r.s+' '+(r.s<300?'vis='+r.j?.data?.visibility+' active='+r.j?.data?.is_active:r.t.slice(0,300))}
return o;
