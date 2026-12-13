const R=require('./run.js');const {U,ids,mkLead,err,ST,save}=R;
(async()=>{for(const k of ['M','S','X1','X2','X3']){const r=await U[k]('GET','/iam/me');console.log(k,'me',r.s,r.s!==200?err(r):(r.j.data.display_name||'').length+' chars');}
const v=await U.ADM('GET','/data-sharing');const lm=v.j.data.modules.find(m=>m.module_key==='leads');console.log('leads',lm.record_visibility,JSON.stringify(lm.rules),lm.recalculation.status);
for(const k of ['M','X1','S','X2','X3']){if(ST.recs&&ST.recs['QA SR HR '+k])continue;const c=await mkLead(k,'QA SR HR '+k);console.log('create',k,c.s,c.e);}
})();
