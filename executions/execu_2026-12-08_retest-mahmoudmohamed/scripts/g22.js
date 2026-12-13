const s=S('ndc-staging-owner');const o={};const st=JSON.parse(fs.readFileSync(path.join(RUN,'out/stg-3191-state.json'),'utf8'));
const body={name:'QA RT Help AI chat',brand_id:st.bid,brand_name:'QA RT Help AI',department_id:st.did,department_name:'QA RT 3191 Help AI',allowed_origins:[],department_ids:[st.did]};
for(const pth of ['/salesiq/channels/web','/salesiq/channels/web/instances','/salesiq/web-widget','/salesiq/web-widgets','/salesiq/channels/web-widget','/salesiq/widgets/web']){const r=await s('POST',pth,body);o[pth]=r.s+' '+r.t.slice(0,160);if(r.s<300){const id=r.j?.data?.instance?.id||r.j?.data?.id;ledger(`STG: web chat widget "QA RT Help AI chat" ${id} via ${pth} — DELETE`);st.cid=id;save('stg-3191-state.json',st);break}}
return o;
