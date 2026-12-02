eval(fs.readFileSync(path.join(RUN,'scripts/pub.js'),'utf8').replace(/^const /gm,'var ').replace(/^(async )?function (\w+)/gm,(m,a,n)=>'var '+n+'='+(a||'')+'function '));
const WT=S('ndc-staging-owner');const WK=JSON.parse(fs.readFileSync(FR+'/wt-keys.json','utf8'));const o={};const HCW='e74f2abb-e28d-400e-908c-f2c54862e389';
const h=(await WT('GET',`/help-centers/${HCW}`)).j.data;const orig=h.access.mode;o.orig=orig;
const origCap=h.access.guest_captcha;o.origCap=origCap;const hbody={...h,access:{...h.access,mode:'open',guest_captcha:false}};const p=await WT('PUT',`/help-centers/${HCW}`,hbody);o.put=p.s+' '+(p.s>=300?p.t.slice(0,300):'mode='+p.j?.data?.access?.mode);
if(p.s<300)ledger(`STG: Wonder Travel Help Center access.mode ${orig} → open + guest_captcha off (J2) — REVERT`);
let nums=[];try{
 const s=await sfetch('POST',`/widgets/${encodeURIComponent(WK.key)}/session`);const g={ws:s.j?.data?.session,hk:s.j?.data?.help_center_key};
 const f=await sApi(g,'GET','forms');o.forms=f.s+' '+JSON.stringify(f.j?.data?.departments?.map(d=>[d.name,d.forms?.[0]?.id])).slice(0,300);const fid=f.j?.data?.departments?.[0]?.forms?.[0]?.id;
 if(fid){const fm=await sApi(g,'GET','forms/'+fid);o.fields=(fm.j?.data?.fields||[]).map(x=>x.key+(x.required?'*':'')).join(',');
  for(const subj of ['QA HW WT own widget 1','QA HW WT own widget 2']){const b={submission_id:crypto.randomUUID(),values:{subject:subj,description:'QA help widgets run (J2), will be deleted.',email:'qa.hw.wtguest@example.com','contact.last_name':'QA HW WT Guest'},file_ids:[],captcha_token:null,consent:false,honeypot:'',elapsed_ms:5000,language:'en'};
   const r=await sApi(g,'POST',`forms/${fid}/submissions`,b);o['submit_'+subj.slice(-1)]=r.s+' '+(r.s<300?'#'+r.j?.data?.ticket_number:r.t.slice(0,300));if(r.j?.data?.ticket_number){nums.push(String(r.j.data.ticket_number));ledger(`STG: ticket #${r.j.data.ticket_number} "${subj}" via Wonder Travel own widget`)}await sleep(1500)}}
}finally{const h2=(await WT('GET',`/help-centers/${HCW}`)).j.data;const rv=await WT('PUT',`/help-centers/${HCW}`,{...h2,access:{...h2.access,mode:orig,guest_captcha:origCap}});o.revert=rv.s+' mode='+rv.j?.data?.access?.mode+' captcha='+rv.j?.data?.access?.guest_captcha;ledger(`STG: Wonder Travel Help Center access.mode reverted to ${orig} (${rv.s})`)}
fs.writeFileSync(RUN+'/out/j2-nums.json',JSON.stringify(nums));return o;
