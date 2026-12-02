const WT0=S('ndc-staging-owner');const WT=async(m,p,b)=>{let r;for(let i=0;i<4;i++){r=await WT0(m,p,b);if(r.s<500)return r;await sleep(4000)}return r};const st=JSON.parse(fs.readFileSync(RUN+'/out/perm2-setup.json','utf8'));const o={};const B='/help-centers/e74f2abb-e28d-400e-908c-f2c54862e389/widgets';
o.restoreAgent=(await WT('POST',`/iam/users/${st.user}/profiles`,{profile_id:st.agentId,scope_id:st.ou,replace:true})).s;o.userNow=arr((await WT('GET','/iam/users?limit=300')).j?.data).find(x=>x.userId===st.user)?.profileNames;
o.deleteProfile=(await WT('DELETE',`/iam/profiles/${st.PID}`)).s;
const all=[...arr((await WT('GET',`${B}?state=active`)).j?.data),...arr((await WT('GET',`${B}?state=inactive`)).j?.data)];o.deleted=[];for(const x of all.filter(x=>/QA PERM2/.test(x.name)))o.deleted.push(x.name+':'+(await WT('DELETE',`${B}/${x.id}`)).s);
o.widgets=[...arr((await WT('GET',`${B}?state=active`)).j?.data),...arr((await WT('GET',`${B}?state=inactive`)).j?.data)].map(x=>x.name);
const bin=arr((await WT('GET','/audit/recycle-bin/items?limit=100')).j?.data).filter(x=>/QA PERM2|QA HW Perm Test 2/.test(x.record_label||''));o.binPurge=bin.length?(await WT('POST','/audit/recycle-bin/delete',{ids:bin.map(x=>x.id)})).s+' '+bin.length:'none in bin';
ledger('CLEANUP PERM2: '+JSON.stringify(o));return o;
