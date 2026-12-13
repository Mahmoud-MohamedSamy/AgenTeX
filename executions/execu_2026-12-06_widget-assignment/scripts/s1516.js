eval(fs.readFileSync(path.join(RUN,'scripts/la-lib.js'),'utf8'));const o={};const TECH='19510fdc-91f3-4a7a-8888-153f1318b765';
const BF=RUN+'/out/t1516-baseline.json';const LT=m=>ledger('T15/T16: '+m);const X=fs.existsSync(RUN+'/out/t1516-ids.json')?JSON.parse(fs.readFileSync(RUN+'/out/t1516-ids.json','utf8')):{};const sx=()=>fs.writeFileSync(RUN+'/out/t1516-ids.json',JSON.stringify(X,null,1));
const h=(await O('GET',`/help-centers/${HCW}`)).j.data;const ns=(await O('GET','/desk/assignment/notification-settings')).j.data;const w=(await O('GET',`/help-centers/${HCW}/widgets/${WID}`)).j.data;
if(!fs.existsSync(BF)){fs.writeFileSync(BF,JSON.stringify({hcAccess:h.access,master:{direct_rules_enabled:ns.direct_rules_enabled,round_robin_rules_enabled:ns.round_robin_rules_enabled},widget:{config:w.config,caps:w.widget_capabilities,dept:w.department}},null,1));LT('baseline saved out/t1516-baseline.json')}
// 1 master switch direct on
if(!ns.direct_rules_enabled){const r=await O('PUT','/desk/assignment/notification-settings',{...ns,direct_rules_enabled:true});o.master=r.s;if(r.s<300)LT('assignment master switch direct false → true — REVERT')}else o.master='already on';
// 2 HC guest AI on (guided_help left as is: it only changes the Help Center page)
if(!h.access.guest_ai){const r=await O('PUT',`/help-centers/${HCW}`,{...h,access:{...h.access,guest_ai:true}});o.guestAi=r.s+' '+(r.s>=300?r.t.slice(0,250):'');if(r.s<300)LT('WT Help Center access.guest_ai false → true — REVERT')}else o.guestAi='already on';
// 3 widget tree
if(!X.tree){let r=await O('POST','/desk/help-center/guided/trees',{help_center_id:HCW,widget_id:WID,department_id:null});o.treeCreate=r.s+' '+(r.s>=300?r.t.slice(0,300):'');const t=r.j?.data;if(t){X.tree=t.id;sx();LT('guided tree '+t.id+' for WT widget 8235ca39 (own tree; default tree untouched) — DELETE')}}
if(X.tree){const TB=`/desk/help-center/guided/trees/${X.tree}`;let t=(await O('GET',TB)).j.data;const L=en=>({en,ar:''});
 const content={schema:1,prompt:L('QA HWA: What do you need help with?'),choices:[{kind:'question',id:'qa-hwa-gt-booking',label:L('QA HWA GT Booking'),hint:L('QA test, ignore'),source:null,prompt:L('QA HWA: Which booking task?'),choices:[{kind:'dead_end',id:'qa-hwa-gt-else',label:L('QA HWA GT Something else'),hint:null,source:null}]},{kind:'dead_end',id:'qa-hwa-gt-none',label:L('QA HWA GT None of these'),hint:null,source:null}]};
 let r=await O('PUT',`${TB}/draft`,{revision:t.revision,content});o.draft=r.s+' '+(r.s>=300?r.t.slice(0,300):'');t=(await O('GET',TB)).j.data;
 r=await O('POST',`${TB}/publish`,{revision:t.revision});o.publish=r.s+' '+(r.s>=300?r.t.slice(0,300):'pub v'+r.j?.data?.published_version);}
// 4 direct rules in Tech → owner
const mkD=async(k,name,val)=>{if(X[k])return;const r=await O('POST','/desk/assignment-rules',{type:'direct',name,description:'QA HWA T15/T16',is_active:true,execute_on:['create'],targets:[{criteria:{conditions:[{field_key:'subject',operator:'contains',value:val}],pattern:'1'},coming_to_department_id:TECH,move_to_department_id:null,assign:{kind:'agent',user_id:U.OWN,team_id:null}}]});const id=r.j?.data?.id||r.j?.data?.rule?.id;o[k]=r.s+' '+(E(r)||'');if(id){X[k]=id;sx();LT(`direct rule "${name}" ${id} (Tech, subject contains "${val}" → owner) — DELETE`)}};
await mkD('rGT','QA HWA GT to owner','QA HWA GT');await mkD('rAI','QA HWA AI to owner','QA HWA AI');
// public check
const g=await guest();const pt=await V(g,'GET','guided/tree?language=en&app=desk');o.publicTree=pt.s+' '+(pt.j?.data?(pt.j.data.prompt+' | '+(pt.j.data.choices||[]).map(c=>c.label).join(', ')):pt.t.slice(0,200));
const w2=(await O('GET',`/help-centers/${HCW}/widgets/${WID}`)).j.data;o.caps=w2.widget_capabilities;o.standalone=w2.standalone_url;fs.writeFileSync(RUN+'/out/t1516-url.txt',w2.standalone_url);
return o;
