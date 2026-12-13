eval(fs.readFileSync(path.join(RUN,'scripts/la-lib.js'),'utf8'));const o={};
const h=(await O('GET',`/help-centers/${HCW}`)).j.data;const w=(await O('GET',`/help-centers/${HCW}/widgets/${WID}`)).j.data;
const BF=RUN+'/out/laneA-baseline.json';if(!fs.existsSync(BF))fs.writeFileSync(BF,JSON.stringify({hcAccess:h.access,widget:{department_id:w.department_id||w.department?.id,auth_mode:w.auth_mode,allowed_origins:w.allowed_origins,config:w.config,show_in_help_center:w.show_in_help_center,identity_namespace:w.identity_namespace}},null,1));
let d=arr((await O('GET','/desk/departments?limit=200')).j?.data).find(x=>x.name==='QA HWA Dept T');
if(!d){const c=await O('POST','/desk/departments',{name:'QA HWA Dept T',agent_user_ids:[U.OWN,U.A1,U.A2,U.A3]});o.create=c.s+' '+(E(c)||'');d=c.j?.data;if(d?.id)LA(`department "QA HWA Dept T" ${d.id} — DELETE`)}
IDS.DT=d.id;saveIds();o.dept={id:d.id,visibility:d.visibility,routing:d.routing_strategy,active:d.is_active,agents:(d.agent_user_ids||[]).map(NM),channels:JSON.stringify(d.channels).slice(0,200)};
const hp=await O('PUT',`/help-centers/${HCW}`,{...h,access:{...h.access,mode:'open',guest_captcha:false}});o.hcOpen=hp.s+' '+(E(hp)||'');if(hp.s<300)LA('WT HC access.mode '+h.access.mode+' → open, guest_captcha '+h.access.guest_captcha+' → false — REVERT from laneA-baseline.json');
const g=await guest();const f=await formFor(g,d.id);o.forms=f;
for(const p of ['/desk/assignment-rules/fields','/desk/assignment-rules/criteria-fields','/desk/assignment-rules/meta']){const r=await O('GET',p);o['f_'+p.split('/').pop()]=r.s+' '+r.t.slice(0,600)}
return o;
