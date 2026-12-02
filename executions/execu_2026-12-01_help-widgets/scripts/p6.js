const WT=S('ndc-staging-owner');const t=JSON.parse(fs.readFileSync(RUN+'/out/perm-temp.json','utf8')).id;const st=JSON.parse(fs.readFileSync(RUN+'/out/perm-setup.json','utf8'));
const a=await WT('GET',`/help-centers/e74f2abb-e28d-400e-908c-f2c54862e389/widgets/${t}`);const e=await WT('GET',`/iam/profiles/${st.PID}/effective`);return {widget:a.s+' '+a.t.slice(0,120),eff:e.s+' '+e.t.slice(0,150)};
