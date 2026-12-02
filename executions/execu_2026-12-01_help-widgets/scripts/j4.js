eval(fs.readFileSync(path.join(RUN,'scripts/pub.js'),'utf8').replace(/^const /gm,'var ').replace(/^(async )?function (\w+)/gm,(m,a,n)=>'var '+n+'='+(a||'')+'function '));
const WT=S('ndc-staging-owner');const o={};const TECH='19510fdc-91f3-4a7a-8888-153f1318b765';const HCW='e74f2abb-e28d-400e-908c-f2c54862e389';const WK=JSON.parse(fs.readFileSync(FR+'/wt-keys.json','utf8'));
const rules=(await WT('GET',`/desk/assignment-rules?type=round_robin&department_id=${TECH}`)).j?.data?.rules||[];o.rules=rules.map(r=>({n:r.name,a:r.is_active,ex:r.execute_on,t:JSON.stringify(r.targets).slice(0,300)}));
const AGW='3445ec4a-020e-4f12-b156-dd2de7610164',AGW2='7e5e7c27-46e4-4bf6-b021-7bd219d34472';
const rb={type:'round_robin',department_id:TECH,name:'QA HW WT own widget rule',description:'QA help widgets run',is_active:true,execute_on:['create'],targets:[{criteria:{conditions:[{field_key:'subject',operator:'starts_with',value:'QA HW WT own'}],pattern:'1'},method:'sequential',pool:{kind:'agents',user_ids:[AGW],team_id:null,excluded_user_ids:[]}}]};
const c=await WT('POST','/desk/assignment-rules',rb);o.qaRule=c.s+' '+(c.j?.data?.id||c.t.slice(0,300));if(c.s<300)ledger(`STG: assignment rule "QA HW WT own widget rule" ${c.j.data.id} in Tech — DELETE`);
// reorder: put QA rule first
const all=(await WT('GET',`/desk/assignment-rules?type=round_robin&department_id=${TECH}`)).j?.data?.rules||[];const qa=all.find(r=>r.name==='QA HW WT own widget rule');
if(qa){const ord=[qa,...all.filter(r=>r.id!==qa.id)].map(r=>({id:r.id,version:r.version}));const ro=await WT('PUT','/desk/assignment-rules/order',{type:'round_robin',department_id:TECH,rules:ord});o.reorder=ro.s;if(ro.s<300)ledger('STG: Tech rule order changed (QA rule first) — restore: '+JSON.stringify(all.map(r=>r.name)))}
// file 2 more guest tickets
const h=(await WT('GET',`/help-centers/${HCW}`)).j.data;await WT('PUT',`/help-centers/${HCW}`,{...h,access:{...h.access,mode:'open',guest_captcha:false}});ledger('STG: WT HC open + captcha off (J3)');const nums=[];
try{const s=await sfetch('POST',`/widgets/${encodeURIComponent(WK.key)}/session`);const g={ws:s.j?.data?.session,hk:s.j?.data?.help_center_key};
 for(const subj of ['QA HW WT own widget 5']){const b={submission_id:crypto.randomUUID(),values:{subject:subj,description:'QA help widgets run (J3), will be deleted.',email:'qa.hw.wtguest@example.com','contact.last_name':'QA HW WT Guest'},file_ids:[],captcha_token:null,consent:false,honeypot:'',elapsed_ms:5000,language:'en'};
  const r=await sApi(g,'POST','forms/a7dd0efc-6a60-4377-9c31-9f8842a5ea24/submissions',b);if(r.j?.data?.ticket_number){nums.push(String(r.j.data.ticket_number));ledger(`STG: ticket #${r.j.data.ticket_number} "${subj}"`)}await sleep(1500)}}
finally{const h2=(await WT('GET',`/help-centers/${HCW}`)).j.data;const rv=await WT('PUT',`/help-centers/${HCW}`,{...h2,access:{...h2.access,mode:h.access.mode,guest_captcha:h.access.guest_captcha}});o.revert=rv.s+' '+rv.j?.data?.access?.mode+'/'+rv.j?.data?.access?.guest_captcha;ledger('STG: WT HC access reverted')}
await sleep(6000);const mods=arr((await WT('GET','/modules?app_key=desk')).j?.data);const T=mods.find(m=>m.moduleKey==='desk_tickets').id;
const l=arr((await WT('GET',`/modules/${T}/records?limit=10&q=QA%20HW%20WT%20own`)).j?.data).map(flat);
o.J3=l.map(f=>f.ticket_number+' '+f.subject+' → '+(f.owner===AGW?'AGW(3445)':f.owner===AGW2?'AGW2(7e5e)':(f.owner||'unassigned')));
return o;
