const {client,arr,fs}=require('./lib');
(async()=>{const o=client('ndc-staging-owner');const out={};
for(const [k,p] of Object.entries({me:'/iam/me',ds:'/data-sharing',groups:'/iam/groups?limit=100',ou:'/org-units?limit=200',ou2:'/iam/org-units?limit=200',profiles:'/iam/profiles?limit=100',users:'/iam/users?limit=200',pref:'/settings/resolved?app_key=general&key=general.company.hierarchy.preference&scope_type=Org',sub:'/iam/me/subordinates'})){
 const r=await o('GET',p);out[k]={s:r.s,j:r.j};console.log(k,r.s,r.s!==200?r.t.slice(0,150):'');}
fs.writeFileSync('baseline/raw-2026-12-06.json',JSON.stringify(out,null,1));
const tok=JSON.parse(fs.readFileSync('C:/Users/Dell/AppData/Local/Temp/claude/s/106003324890/scratchpad/crm/sr1206/tok-crm-ndc_staging_owner.json'));console.log('logins',tok.logins);
})();
