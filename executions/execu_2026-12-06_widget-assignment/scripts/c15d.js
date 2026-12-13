eval(fs.readFileSync(path.join(RUN,'scripts/la-lib.js'),'utf8'));const o={};const TECH='19510fdc-91f3-4a7a-8888-153f1318b765';
const B=JSON.parse(fs.readFileSync(RUN+'/out/t15-ui-body.json','utf8'));
const send=async(tag,mut)=>{const g=await guest();const {fid}=await formFor(g,TECH);const vals={'contact.last_name':'QA HWA Guest',email:'qa.hwa.guest@example.com',subject:'QA HWA GT iso '+tag,description:'QA HWA T-15 isolation '+tag};const body={submission_id:crypto.randomUUID(),values:vals,file_ids:[],captcha_token:null,consent:false,honeypot:'',elapsed_ms:5000,language:'en'};mut(body);
 const r=await V(g,'POST',`forms/${fid}/submissions`,body);const num=r.j?.data?.ticket_number;if(num)ledger('T15/T16: ticket #'+num+' "QA HWA GT iso '+tag+'" via API — DELETE');await sleep(4000);const t=await bySubj('QA HWA GT iso '+tag);return r.s+' #'+(num||t?.ticket_number)+' → '+NM(t?.owner)+(r.s>=300?' '+r.t.slice(0,200):'')};
o.A_emptyStrings=await send('A empty',b=>{Object.assign(b.values,{priority:'',classification:'',category:''})});
o.B_guidedIdsCaptured=await send('B guided captured',b=>{b.guided_visit_id=B.guided_visit_id;b.guided_visitor=B.guided_visitor});
o.C_guidedIdsNew=await send('C guided new',b=>{b.guided_visit_id=crypto.randomUUID();b.guided_visitor=crypto.randomUUID()});
o.D_plain=await send('D plain',b=>{});
return o;
