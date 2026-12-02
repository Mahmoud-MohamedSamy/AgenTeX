const WT0=S('ndc-staging-owner');const WT=async(m,p,b)=>{let r;for(let i=0;i<4;i++){r=await WT0(m,p,b);if(r.s<500)return r;await sleep(4000)}return r};
const st0=JSON.parse(fs.readFileSync(RUN+'/out/perm-setup.json','utf8'));const ps=arr((await WT('GET','/iam/profiles?app_key=desk')).j?.data);const ag=ps.find(p=>p.name==='Desk Agent');
const c=await WT('POST','/iam/profiles',{name:'QA HW Perm Test 2',parent_profile_id:ag.parentProfileId,rank:(ag.rank||0)+1,is_tenant_wide:false,source_profile_id:ag.profileId,app_key:'desk'});const PID=c.j.data.profile_id;ledger(`STG PERM2: profile "QA HW Perm Test 2" ${PID} — DELETE`);
await WT('POST',`/iam/profiles/${PID}/permissions`,{permission_key:'desk:help_center:manage',effect:'GRANT'});
const a=await WT('POST',`/iam/users/${st0.user}/profiles`,{profile_id:PID,scope_id:st0.ou,replace:true});ledger(`STG PERM2: user CES2 → QA HW Perm Test 2 (manage only) — RESTORE Desk Agent`);
fs.writeFileSync(RUN+'/out/perm2-setup.json',JSON.stringify({...st0,PID}));const eff=JSON.stringify((await WT('GET',`/iam/profiles/${PID}/effective`)).j?.data);return {assign:a.s,view:eff.includes('desk:help_center:view'),manage:eff.includes('desk:help_center:manage')};
