const WT0=S('ndc-staging-owner');const WT=async(m,p,b)=>{let r;for(let i=0;i<4;i++){r=await WT0(m,p,b);if(r.s<500)return r;await sleep(4000)}return r};const st=JSON.parse(fs.readFileSync(RUN+'/out/perm-setup.json','utf8'));const o={};const B='/help-centers/e74f2abb-e28d-400e-908c-f2c54862e389/widgets';
o.restoreAgent=(await WT('POST',`/iam/users/${st.user}/profiles`,{profile_id:st.agentId,scope_id:st.ou,replace:true})).s;
o.userNow=arr((await WT('GET','/iam/users?limit=300')).j?.data).find(x=>x.userId===st.user)?.profileNames;
o.deleteProfile=(await WT('DELETE',`/iam/profiles/${st.PID}`)).s;
const t=JSON.parse(fs.readFileSync(RUN+'/out/perm-temp.json','utf8')).id;o.tempWidget=(await WT('DELETE',`${B}/${t}`)).s;
const left=[...arr((await WT('GET',`${B}?state=active`)).j?.data),...arr((await WT('GET',`${B}?state=inactive`)).j?.data)].filter(x=>/QA PERM/.test(x.name));for(const x of left)await WT('DELETE',`${B}/${x.id}`);o.qaPermWidgetsLeft=left.length;
o.widgets=[...arr((await WT('GET',`${B}?state=active`)).j?.data),...arr((await WT('GET',`${B}?state=inactive`)).j?.data)].map(x=>x.name);
ledger('CLEANUP PERM: '+JSON.stringify(o));return o;
