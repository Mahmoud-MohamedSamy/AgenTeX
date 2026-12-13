const s=S('ndc-staging-owner');const r=await s('GET','/iam/support/config?app=desk&language=en');
const st=JSON.parse(fs.readFileSync('C:/Users/Dell/AppData/Local/Temp/qa-tavi-tokens/r30-S-ndc_staging_owner.json','utf8'));
const f='C:/Users/Dell/AppData/Local/Temp/qa-tavi-tokens/r30-ui-ndc-staging-owner.json';const u=JSON.parse(fs.readFileSync(f,'utf8'));
for(const c of u.cookies){if(c.name==='aw_staging_access_token')c.value=st.a;if(c.name==='aw_staging_refresh_token')c.value=st.r}fs.writeFileSync(f,JSON.stringify(u));
return {api:r.s,logins:st.logins};
