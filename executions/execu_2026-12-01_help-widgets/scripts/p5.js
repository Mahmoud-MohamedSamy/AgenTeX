const WT=S('ndc-staging-owner');const st=JSON.parse(fs.readFileSync(RUN+'/out/perm-setup.json','utf8'));const o={};
const r=await WT('POST',`/iam/profiles/${st.PID}/permissions`,{permission_key:'desk:help_center:view',effect:'allow'});o.post=r.s+' '+r.t.slice(0,300);
const ov=await WT('GET',`/iam/permission-tree/profile/${st.PID}?app_key=desk`);o.overrides=ov.s+' '+ov.t.slice(0,600);
const d=await WT('GET',`/iam/profiles/${st.PID}/permissions`);o.direct=d.s+' '+d.t.slice(0,400);return o;
