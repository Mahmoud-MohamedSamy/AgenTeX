eval(fs.readFileSync(path.join(RUN,"scripts/lib3194.js"),"utf8").replace(/\bconst /g,"var ").replace(/^(async )?function (\w+)/gm,(m,a,n)=>"var "+n+"="+(a||"")+"function "));
const o={};const S0=st();const TW='8235ca39-3348-4039-9190-134f6f76a0a0';
const mods=arr((await WT('GET','/modules?app_key=desk')).j?.data);const M=k=>mods.find(m=>m.moduleKey===k).id;
const flat=c=>Object.fromEntries(c.data.map(x=>[x.field,(x.value&&typeof x.value==='object'&&'value' in x.value)?x.value.value:x.value]));
const contacts=async()=>arr((await WT('GET',`/modules/${M('desk_contacts')}/records?limit=20&q=${encodeURIComponent('qa.rt.3194@')}`)).j?.data).map(c=>{const f=flat(c);return{id:c.id,ext:f.external_key||null,name:(f.first_name||'')+' '+(f.last_name||''),src:c.source}}).filter(c=>1);
const before=await contacts();o.before=before.map(c=>c.id.slice(0,8)+' '+c.ext);
const setCap=async v=>{const h=(await WT('GET',`/help-centers/${HCS}`)).j.data;return (await WT('PUT',`/help-centers/${HCS}`,{access:{...h.access,guest_captcha:v,mode:v?'sign_in_to_submit':'open'},row_version:h.row_version})).s};
o.capOff=await setCap(false);ledger('STG: HC guest_captcha false + mode open (3194-03) — REVERT captcha true, mode sign_in_to_submit');
try{const tw=(await WT('GET',`${WB}/${TW}`)).j.data;const ORG='https://staging-crm.taviportal.com';
 const h={Accept:'application/json',Origin:ORG,'Content-Type':'application/json'};
 const s=await (await fetch(STGAPI+`/widgets/${encodeURIComponent(tw.key)}/session`,{method:'POST',headers:h})).json();const ws=s.data.session,hk=s.data.help_center_key;
 const f=await (await fetch(STGAPI+`/${encodeURIComponent(hk)}/forms`,{headers:{...h,'X-Help-Widget-Session':ws}})).json();const fid=f.data.departments[0].forms[0].id;
 const fd=await (await fetch(STGAPI+`/${encodeURIComponent(hk)}/forms/${fid}`,{headers:{...h,'X-Help-Widget-Session':ws}})).json();o.formFields=JSON.stringify((fd.data?.fields||fd.data?.form?.fields||[]).map(x=>x.key||x.field||x.name)).slice(0,300);
 const body={submission_id:crypto.randomUUID(),values:{subject:'QA RT 3194 guest ticket same email',description:'QA RT 3194 guest, will be deleted.',email:X,'contact.last_name':'QA RT Guest',priority:null,classification:null},file_ids:[],captcha_token:null,consent:false,honeypot:'',elapsed_ms:6200,language:'en'};
 const r=await fetch(STGAPI+`/${encodeURIComponent(hk)}/forms/${fid}/submissions`,{method:'POST',headers:{...h,'X-Help-Widget-Session':ws},body:JSON.stringify(body)});const j=await r.json().catch(()=>({}));
 o.guest=r.status+' '+(j.data?.ticket_number?'#'+j.data.ticket_number:mask(JSON.stringify(j.error||j).slice(0,300)));if(j.data?.ticket_id){setSt({tguest:j.data.ticket_id});ledger('STG: guest ticket #'+j.data.ticket_number+' QA RT 3194 guest (email X) via Test Help Widget — DELETE + its contact')}
}finally{o.capOn=await setCap(true);ledger('STG: guest_captcha true + mode sign_in_to_submit reverted '+o.capOn)}
await sleep(3000);const after=await contacts();o.after=after.map(c=>c.id.slice(0,8)+' '+c.ext+' '+c.src);
const st2=st();if(st2.tguest){const t=await WT('GET',`/modules/${M('desk_tickets')}/records/${st2.tguest}`);const f=flat(t.j.data);o.guestTicketContact=String(f.contact_id).slice(0,8)+' marked?='+before.some(c=>c.id===f.contact_id)}
return o;
