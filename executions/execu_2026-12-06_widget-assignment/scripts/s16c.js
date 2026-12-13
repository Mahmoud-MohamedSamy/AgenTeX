eval(fs.readFileSync(path.join(RUN,'scripts/la-lib.js'),'utf8'));const o={};const TECH='19510fdc-91f3-4a7a-8888-153f1318b765';const IF=RUN+'/out/t16o-ids.json';const X=JSON.parse(fs.readFileSync(IF,'utf8'));const sx=()=>fs.writeFileSync(IF,JSON.stringify(X,null,1));const LT=m=>ledger('T16: '+m);
const h=(await O('GET',`/help-centers/${HCW}`)).j.data;
if(!fs.existsSync(RUN+'/out/t16-hc-access-baseline.json'))fs.writeFileSync(RUN+'/out/t16-hc-access-baseline.json',JSON.stringify(h.access,null,1));
if(h.access.ai_department_id!==TECH){const r=await O('PUT',`/help-centers/${HCW}`,{...h,access:{...h.access,ai_department_id:TECH}});o.aiDept=r.s+' '+(r.s>=300?r.t.slice(0,300):'');if(r.s<300)LT('WT HC access.ai_department_id null → Tech — REVERT')}
if(!X.tree){const r=await O('POST','/desk/help-center/guided/trees',{help_center_id:HCW,widget_id:WID,department_id:null});const t=r.j?.data;o.tree=r.s;if(t){X.tree=t.id;sx();LT('guided tree '+t.id+' for WT widget — DELETE');
 const TB=`/desk/help-center/guided/trees/${t.id}`;const L=en=>({en,ar:''});
 const content={schema:1,prompt:L('QA HWA: What do you need help with?'),choices:[{kind:'question',id:'qa-hwa-ai-booking',label:L('QA HWA AI Booking'),hint:L('QA test, ignore'),source:null,prompt:L('QA HWA: Which booking task?'),choices:[{kind:'dead_end',id:'qa-hwa-ai-else',label:L('QA HWA AI Something else'),hint:null,source:null}]},{kind:'dead_end',id:'qa-hwa-ai-none',label:L('QA HWA AI None of these'),hint:null,source:null}]};
 let x=await O('PUT',`${TB}/draft`,{revision:t.revision,content});o.draft=x.s;const t2=(await O('GET',TB)).j.data;x=await O('POST',`${TB}/publish`,{revision:t2.revision});o.publish=x.s+' '+(x.s>=300?x.t.slice(0,200):'')}}
const h2=(await O('GET',`/help-centers/${HCW}`)).j.data.access;o.hcAi={ai_step:h2.ai_step,ai_department_id:h2.ai_department_id};
return o;
