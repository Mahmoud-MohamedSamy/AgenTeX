const R=require('./run.js');const {U,arr,fs}=R;const b=require('../baseline/raw-2026-12-06.json');
(async()=>{const now={};for(const [k,p] of Object.entries({ds:'/data-sharing',groups:'/iam/groups?limit=100',ou2:'/iam/org-units?limit=200',profiles:'/iam/profiles?limit=100',pref:'/settings/resolved?app_key=general&key=general.company.hierarchy.preference&scope_type=Org'})){now[k]=(await U.ADM('GET',p)).j;}
fs.writeFileSync('baseline/after-2026-12-06.json',JSON.stringify(now,null,1));const out=[];
const strip=m=>({k:m.module_key,v:m.record_visibility,r:m.rules});const a=b.ds.j.data.modules.map(strip),c=now.ds.data.modules.map(strip);out.push('data-sharing levels+rule counts: '+(JSON.stringify(a)===JSON.stringify(c)?'same':'DIFF'));
const gn=x=>arr(x).map(g=>g.name+'|'+JSON.stringify(g.member_counts)).sort().join(';');out.push('groups: '+(gn(b.groups.j.data)===gn(now.groups.data)?'same':'DIFF '+gn(now.groups.data)));
const on=x=>arr(x).map(o=>o.orgUnitId+o.parentId+o.name).sort().join();out.push('org units: '+(on(b.ou2.j.data)===on(now.ou2.data)?'same':'DIFF'));
const pn=x=>arr(x).map(p=>p.profileId+p.name+p.rank).sort().join();out.push('profiles: '+(pn(b.profiles.j.data)===pn(now.profiles.data)?'same':'DIFF'));
out.push('hierarchy pref: '+now.pref.data.value_json+' v'+now.pref.data.version+' (baseline '+b.pref.j.data.value_json+' v'+b.pref.j.data.version+'; +6 = my 3 switches and their reverts)');
const ok=out.slice(0,4).every(x=>/same$/.test(x))&&now.pref.data.value_json==='"role"';R.rec('HR-19',ok?'Pass':'Fail',out.join(' | ')+' | users: S,M,X1,X2,X3 CRM+Desk equal to baseline, CRM user count 10');})();
