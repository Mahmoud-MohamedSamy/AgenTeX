const s=S('ndc-staging-owner');const o={};const st=(r)=>r.s+' '+(r.s>=300?r.t.slice(0,400):'');const did='625a2e0c-7e48-4081-b799-a881840de508';
let b=await s('POST','/salesiq/brands',{name:'QA RT Help AI',timezone:'Africa/Cairo',department_ids:[did]});o.brand=st(b);const bid=b.j?.data?.id;if(bid)ledger(`STG: salesiq brand "QA RT Help AI" ${bid} — DELETE`);
if(bid){const c=await s('POST','/salesiq/channels',{channel_key:'web',brand_id:bid,department_id:did,department_ids:[did],config:{name:'QA RT Help AI chat',signed_in_only:true,identify_verification:'enforce',allowed_origins:[]}});o.channel=st(c);const cid=c.j?.data?.id||c.j?.data?.instance?.id;o.cid=cid;if(cid)ledger(`STG: salesiq web channel "QA RT Help AI chat" ${cid} — DELETE`);
 if(cid){const g=(await s('GET',`/salesiq/channels/${cid}`)).j?.data;o.after={enabled:g?.enabled,status:g?.status,verif:g?.config?.identify_verification,sio:g?.config?.signed_in_only}}
 save('stg-3191-state.json',{bid,did,cid,deskDept:'1c06bdfa-f06a-46f1-9d97-41c2cfa3467b'})}
return o;
