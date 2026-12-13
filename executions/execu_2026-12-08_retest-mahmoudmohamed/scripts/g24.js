const s=S('ndc-staging-owner');const o={};const st=JSON.parse(fs.readFileSync(path.join(RUN,'out/stg-3191-state.json'),'utf8'));
const r=await s('POST','/salesiq/channels/web',{brand_id:st.bid,department_id:st.did,department_ids:[st.did],name:'QA RT Help AI chat',allowed_origins:['https://staging-crm.taviportal.com','https://staging-desk.taviportal.com']});
o.create=r.s+' '+(r.s>=300?r.t.slice(0,300):'');const id=r.j?.data?.instance?.id||r.j?.data?.id;o.id=id;
if(id){ledger(`STG: web chat widget "QA RT Help AI chat" ${id} — DELETE`);st.cid=id;save('stg-3191-state.json',st);
 const g=(await s('GET',`/salesiq/channels/${id}`)).j?.data;o.cfg={enabled:g?.enabled,status:g?.status,config:Object.keys(g?.config||{})};
 const u=await s('PATCH',`/salesiq/channels/${id}`,{config:{...g.config,signed_in_only:true,identify_verification:'enforce'}});o.patch=u.s+' '+(u.s>=300?u.t.slice(0,300):'');
 const g2=(await s('GET',`/salesiq/channels/${id}`)).j?.data;o.after={verif:g2?.config?.identify_verification,sio:g2?.config?.signed_in_only,enabled:g2?.enabled}}
return o;
