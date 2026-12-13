// Apply NDC match plan items 1-4 on NDC-Staging. Every write logged to ledger.md and out/ndc-applied.json (for revert).
const R=require('./run.js');const {U,led,err,sleep,arr}=R;const fs=require('fs');const A=U.ADM;
const AG='30aba3c3-967a-4b47-962e-b4c0771c1250',TK='a9d87b62-b704-4c2e-b2d5-1b745d7c2065';
const OUF='out/ndc-applied.json';const S=fs.existsSync(OUF)?JSON.parse(fs.readFileSync(OUF)):{profiles:{},rules:[],groups:[],visibility:{}};const keep=()=>fs.writeFileSync(OUF,JSON.stringify(S,null,1));
const ou=arr(JSON.parse(fs.readFileSync('baseline/orgunits-2026-12-07.json')).data);const byId={};ou.forEach(o=>byId[o.orgUnitId]=o);
const under=(o,root)=>{while(o){if(o.orgUnitId===root)return true;o=byId[o.parentId];}return false;};
const NDCROOT='f5868c9f';const U_=n=>{const m=ou.filter(o=>o.name===n&&under(o,ou.find(x=>x.orgUnitId.startsWith(NDCROOT)).orgUnitId));if(m.length!==1)throw new Error('unit '+n+' matches '+m.length);return m[0].orgUnitId;};
const recalc=async m=>{for(let i=0;i<200;i++){const r=await A('GET','/modules/'+m+'/sharing-rules/recalculation');const st=r.j&&r.j.data&&r.j.data.status;if(['idle','completed','failed'].includes(st))return st;await sleep(5000);}return 'timeout';};
(async()=>{
 // baseline rules
 for(const [k,m] of [['agency',AG],['tasks',TK]]){const b=await A('GET','/modules/'+m+'/sharing-rules');fs.writeFileSync('baseline/rules-'+k+'-2026-12-07.json',JSON.stringify(b.j,null,1));}
 const pb=arr(JSON.parse(fs.readFileSync('baseline/profiles-crm-2026-12-06.json')).data);const cur=arr((await A('GET','/iam/profiles?app_key=crm')).j.data);const pid=n=>cur.find(x=>x.name===n).profileId;
 // ITEM 1 profiles
 if(!S.profilesDone){
  const ranks={'NDC Sales Manager':650,'Area Manager Cairo':550,'Area Manager Delta':550,'Area Manager Saudi Arabia':550,'Area Manager UAE':550,'Area Manager Upper Egypt':550,'Branch Manager':500,'NDC Finance Manager':450};
  for(const [n,r] of Object.entries(ranks)){const c=cur.find(x=>x.name===n);S.profiles[n]={rank:c.rank,parent:c.parentProfileId};const p=await A('PATCH','/iam/profiles/'+c.profileId,{rank:r,apply_rank:true});led(`NDC apply rank ${n} ${c.rank}->${r} ${p.s}`);console.log('rank',n,c.rank,'->',r,p.s,err(p));}
  const as=cur.find(x=>x.name==='NDC Sales Manager Assistants');S.profiles['NDC Sales Manager Assistants']={rank:as.rank,parent:as.parentProfileId};
  const e0=await A('GET','/iam/profiles/'+as.profileId+'/effective');
  let q=await A('PATCH','/iam/profiles/'+as.profileId,{parent_profile_id:pid('NDC Sales Manager'),apply_parent:true});led('NDC apply Assistants parent -> NDC Sales Manager '+q.s);console.log('assistants parent',q.s,err(q));
  q=await A('PATCH','/iam/profiles/'+as.profileId,{rank:600,apply_rank:true});led('NDC apply Assistants rank 600 '+q.s);console.log('assistants rank',q.s,err(q));
  const e1=await A('GET','/iam/profiles/'+as.profileId+'/effective');console.log('assistants permissions unchanged:',JSON.stringify(e0.j.data)===JSON.stringify(e1.j.data));
  S.profilesDone=true;keep();}
 // ITEM 3 Agency private
 if(!S.visibility.agency){const ds=arr(JSON.parse(fs.readFileSync('baseline/data-sharing-2026-12-07.json')).data.modules||[]);
  const v=await A('PUT','/modules/'+AG+'/record-visibility',{mode:'hierarchy'});S.visibility.agency={was:'public',s:v.s};keep();led('NDC apply Agency record-visibility public -> hierarchy '+v.s);console.log('agency private',v.s,err(v));console.log('recalc',await recalc(AG));}
 // ITEM 4 group Cairo
 let cairo=S.groups.find(g=>g.name==='Cairo');
 if(!cairo){const mem=['SM Cairo','Tahrir Branch Manager','ElHady Branch Manager','Tahrir Staff','ElHady Staff'].map(n=>({kind:'org_unit_tree',id:U_(n)}));
  const g=await A('POST','/iam/groups',{name:'Cairo',description:'NDC Zoho group Cairo (SM Cairo, Tahrir, ElHady with subordinates)',members:mem});const id=g.j&&g.j.data&&(g.j.data.id||g.j.data.groupId||g.j.data.group_id);led('NDC apply group Cairo '+g.s+' '+id);console.log('group Cairo',g.s,err(g));if(id){cairo={name:'Cairo',id};S.groups.push(cairo);keep();}}
 const T=(n,subs)=>({kind:subs?'org_unit_tree':'org_unit',id:U_(n)});const G={kind:'user_group',id:cairo&&cairo.id};
 const ZR=[[AG,'NDC Project Manager',0,'SM Delta',0,'read_write_delete',true],[AG,'NDC Project Manager',0,'NDC Sales Manager',0,'read_write_delete',true],[AG,'NDC Project Manager',0,'SM Upper Egypt',0,'read_write_delete',true],
  [AG,'Assistant SM',1,'Technical Support',0,'read_write_delete',true],[AG,'Menoufia Branch Manager',1,'Menoufia Staff',0,'read_write',true],[AG,'NDC Project Manager',1,'Technical Support Manager',0,'read_write_delete',true],
  [AG,'NDC Sales Manager',0,'Dubai Staff',0,'read_write_delete',true],[AG,'Dubai Branch Manager',1,'Dubai Staff',1,'read_write',true],[AG,'Tahrir Branch Manager',1,'Tahrir Staff',1,'read_write',true],
  [AG,'SM Saudi Arabia',1,'Saudi Arabia staff',1,'read_write',true],[AG,'Mansoura Branch Manager',1,'Mansoura Staff',1,'read_write',true],[AG,'Alexandria Branch Manager',1,'Alexandria Staff',1,'read_write',true],
  [AG,'Sohag Branch Manager',0,'Sohag Staff',1,'read_write',true],[AG,'@Cairo',0,'@Cairo',0,'read_write',true],
  [TK,'NDC Sales Manager',1,'SM Delta',0,'read_write_delete',true],[TK,'NDC Sales Manager',1,'SM Upper Egypt',0,'read_write_delete',true],[TK,'NDC Sales Manager',1,'Assistant SM',0,'read_write_delete',true],[TK,'NDC Sales Manager',1,'NDC Operation Manager',0,'read_write_delete',true],[TK,'NDC Project Manager',1,'Technical Support Manager',0,'read_write_delete',false]];
 const PEERS=['CEO','NDC Sales Manager','Assistant SM','SM Dubai','SM Upper Egypt','SM Saudi Arabia','Dubai Branch Manager','Alexandria Branch Manager','Saudi Arabia Branch Manager','GDS Support Manager','Quality team','Finance Staff','Technical Support','GDS Support Staff','Complaint Staff','NDC Staff','Saudi Arabia staff','Dubai Staff','ElHady Staff','Alexandria Staff','Qina Staff','Sohag Staff','Menoufia Staff','Mansoura Staff','Zagazig Staff','ElMinia Staff','Tahrir Staff','Bani Suef Staff'];
 const all=[];for(const r of ZR){const [m,f,fs_,t,ts,acc,sup]=r;const nm=s=>s.startsWith('@')?'group '+s.slice(1):s;all.push({m,name:('NDC Zoho | '+nm(f)+(fs_?' (+subs)':'')+' -> '+nm(t)+(ts?' (+subs)':'')).slice(0,120),source:f.startsWith('@')?G:T(f,fs_),target:t.startsWith('@')?G:T(t,ts),access_level:acc,superiors_allowed:sup});}
 for(const m of [AG,TK])for(const p of PEERS)all.push({m,name:'NDC Peers | '+p,source:T(p,0),target:T(p,0),access_level:'read_write',superiors_allowed:false});
 console.log('rules planned',all.length);let n=0;
 for(const r of all){if(S.rules.find(x=>x.m===r.m&&x.name===r.name))continue;await recalc(r.m);
  let x=await A('POST','/modules/'+r.m+'/sharing-rules',{name:r.name,rule_type:'owner',source:r.source,target:r.target,access_level:r.access_level,superiors_allowed:r.superiors_allowed,is_active:true,criteria_pattern:null});
  let id=x.j&&x.j.data&&x.j.data.id;led(`NDC apply rule ${r.m===AG?'Agency':'Tasks'} "${r.name}" ${x.s} ${id||err(x)}`);
  console.log(++n,r.m===AG?'Agency':'Tasks',r.name,x.s,id?'':err(x).slice(0,140));
  if(id){S.rules.push({m:r.m,name:r.name,id});keep();}else if(x.s===429){console.log('429 stop');break;}
 }
 await recalc(AG);await recalc(TK);console.log('DONE rules created',S.rules.length);
})().catch(e=>console.log('ERR',e.message));
