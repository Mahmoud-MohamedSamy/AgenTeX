const R=require('./run.js');const {U,LEADS,arr,fs}=R;
(async()=>{const r=await U.ADM('GET','/modules/'+LEADS+'/sharing-rules');fs.writeFileSync('baseline/leads-rules-2026-12-06.json',JSON.stringify(r.j,null,1));
arr(r.j.data).forEach(x=>console.log(JSON.stringify({n:x.name,t:x.rule_type,src:x.source,tg:x.target,a:x.access_level,sup:x.superiors_allowed,on:x.is_active,by:x.created_by,at:x.created_at}).replace(/"email":"[^"]*"/g,'')));
const g=await U.ADM('GET','/iam/groups?per_page=100');arr(g.j.data).forEach(x=>console.log('G',x.group_id.slice(0,8),x.name,JSON.stringify(x.member_counts),x.updated_by&&x.updated_by.name));
const d=await U.ADM('GET','/data-sharing');fs.writeFileSync('baseline/data-sharing-2026-12-06.json',JSON.stringify(d.j,null,1));d.j.data.modules.forEach(m=>{if(m.record_visibility!=='public'||m.rules.total)console.log('M',m.module_key,m.record_visibility,JSON.stringify(m.rules));});
})();
