const s=S('ndc-staging-owner');const o={};const st=JSON.parse(fs.readFileSync(path.join(RUN,'out/stg-3191-state.json'),'utf8'));
const tries=[{brand_id:st.bid,department_id:st.did,department_ids:[st.did],config:{name:'QA RT Help AI chat',allowed_origins:['https://staging-crm.taviportal.com']}},{brand_id:st.bid,default_department_id:st.did,department_ids:[st.did],name:'QA RT Help AI chat',allowed_origins:['https://staging-crm.taviportal.com']}];
for(const [i,b] of tries.entries()){const r=await s('POST','/salesiq/channels/web',b);o['try'+i]=r.s+' '+r.t.slice(0,400);if(r.s<300){const id=r.j?.data?.instance?.id||r.j?.data?.id;ledger(`STG: web chat widget "QA RT Help AI chat" ${id} — DELETE`);st.cid=id;st.cresp=Object.keys(r.j?.data||{});save('stg-3191-state.json',st);break}}
return o;
