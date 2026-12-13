eval(fs.readFileSync(path.join(RUN,'scripts/la-lib.js'),'utf8'));const o={};const g=await guest();const G={email:'qa.hwa.guest@example.com','contact.last_name':'QA HWA Guest'};
// JWT session
const K=IDS.JW;const SEC=JSON.parse(fs.readFileSync(FR+'/hwa-jwt-secret.json','utf8')).cur;const jo='http://localhost:8789';
const js=await sfetch('POST',`/widgets/${encodeURIComponent(K.key)}/session`,{origin:jo});const jg={ws:js.j?.data?.session,hk:js.j?.data?.help_center_key,origin:jo};
const jl=await sfetch('POST',`/widgets/${encodeURIComponent(K.key)}/sessions/jwt`,{origin:jo,ws:jg.ws,body:{token:sign(claims({sub:'qa-hwa-jwt-1',email:'qa.hwa.jwt1@example.com',name:'QA HWA JWT 1',org:{id:'11111111-2222-4333-8444-5555555512a1',name:'QA HWA Org'}}),SEC)}});jg.hc=jl.hc;o.jwt=jl.s;
const T={};
T['T-03']=await file(jg,'QA HWA DIR T-03 jwt');
T['T-04']=await file(g,'QA HWA DOM T-04 match',{email:'visitor@qa-hwa-dom.test','contact.last_name':'QA HWA Dom'});
T['T-04c']=await file(g,'QA HWA DOM T-04 other domain',G);
T['T-05']=await file(g,'QA HWA CH T-05 widget',G);
T['T-06']=await file(g,'QA HWA CLS T-06 problem',{...G,classification:'problem'});
T['T-06c']=await file(g,'QA HWA CLS T-06 question',{...G,classification:'question'});
T['T-07']=await file(g,'QA HWA PRI T-07 high',{...G,priority:'high'});
T['T-07c']=await file(g,'QA HWA PRI T-07 low',{...G,priority:'low'});
// T-14 attachment
const fid='7aa56663-2961-418c-a2f4-ecd465490d5a';const sid=crypto.randomUUID();const bytes=Buffer.from('%PDF-1.4\n1 0 obj<<>>endobj\ntrailer<<>>\n%%EOF\n');
const up=await V(g,'POST',`forms/${fid}/uploads`,{submission_id:sid,file_name:'qa-hwa.pdf',content_type:'application/pdf',size_bytes:bytes.length,kind:'attachment'});o.up=up.s+' '+(up.s>=300?up.t.slice(0,200):Object.keys(up.j?.data||{}).join(','));
if(up.j?.data?.upload_url){const pr=await fetch(up.j.data.upload_url,{method:'PUT',body:bytes,headers:{'Content-Type':'application/pdf'}});o.put=pr.status;
 const r=await V(g,'POST',`forms/${fid}/submissions`,{submission_id:sid,values:{subject:'QA HWA DIR T-14 attachment',description:'QA HWA lane A',...G},file_ids:[up.j.data.file_id],captcha_token:null,consent:false,honeypot:'',elapsed_ms:5000,language:'en'});
 let num=r.j?.data?.ticket_number;for(let i=0;!num&&r.s<300&&i<6;i++){await sleep(5000)}o.att=r.s+' '+(r.s>=300?r.t.slice(0,200):JSON.stringify(r.j?.data).slice(0,200));if(num){LA(`ticket #${num} "QA HWA DIR T-14 attachment" — DELETE`);IDS.tickets.push(String(num));saveIds();await sleep(3000);const t=await byNum(num);T['T-14']={num,tid:t?.id}}}
// Desk-created control for T-05
const b={data:[['subject','QA HWA CH T-05 desk control'],['department',IDS.DT],['status','Open'],['email','qa.hwa.guest@example.com']].map(([f,v])=>({field:f,value:enc(v)}))};const dc=await O('POST','/modules/'+TM+'/records',b);const did=dc.j?.data?.id||dc.j?.data?.record?.id;o.desk=dc.s+' '+(E(dc)||'');if(did){LA(`ticket "QA HWA CH T-05 desk control" ${did} (Desk API) — DELETE`);(IDS.deskTids=IDS.deskTids||[]).push(did);saveIds();T['T-05c']={tid:did}}
await sleep(9000);
for(const [k,v] of Object.entries(T)){if(!v.tid){o[k]='no ticket '+v.s+' '+(v.e||'');continue}const x=await getT(v.tid);o[k]=`#${x.ticket_number} owner=${NM(x.owner)} ch=${x.channel} prio=${x.priority} cls=${x.classification} email=${x.email}`}
save('laneA-t6.json',o);return o;
