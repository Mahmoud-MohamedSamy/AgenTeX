eval(fs.readFileSync(path.join(RUN,'scripts/la-lib.js'),'utf8'));const H={'x-app-key':'salesiq'};const IF=RUN+'/out/t16o-ids.json';const X=JSON.parse(fs.readFileSync(IF,'utf8'));
const l=arr((await O('GET','/salesiq/channels',undefined,H)).j?.data).filter(c=>c.channel_key==='web'&&(c.name==='QA HWA T16 Chat'||c.config?.name==='QA HWA T16 Chat'));
if(l[0]&&!X.chan){X.chan=l[0].id;fs.writeFileSync(IF,JSON.stringify(X,null,1));ledger('T16 OMNI: web channel "QA HWA T16 Chat" '+X.chan+' (enforce, signed-in only) — DELETE')}
return {n:l.length,ids:l.map(c=>c.id),cfg:l.map(c=>({status:c.effective_status,idv:c.config?.identify_verification,signedIn:c.config?.signed_in_only,dept:c.department_name,brand:c.brand_name})),X};
