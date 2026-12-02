const WT=S('ndc-staging-owner');const o={};
const hcs=await WT('GET','/help-centers');o.hcs=hcs.s+' '+JSON.stringify(arr(hcs.j?.data).map(h=>[h.id,h.name,h.is_enabled]));
const hc=arr(hcs.j?.data)[0]?.id;o.hc=hc;
if(hc){const w=await WT('GET',`/help-centers/${hc}/widgets?state=active`);const wi=await WT('GET',`/help-centers/${hc}/widgets?state=inactive`);o.widgets=[...arr(w.j?.data),...arr(wi.j?.data)].map(x=>[x.id,x.name,x.enabled,x.department?.name,x.auth_mode]);
 for(const x of arr(w.j?.data)){const d=(await WT('GET',`/help-centers/${hc}/widgets/${x.id}`)).j?.data;o['w_'+x.id]={modules:d.config?.modules,origins:d.allowed_origins,ns:d.identity_namespace,chat:d.chat_departments,caps:d.widget_capabilities,dept:d.department}}
 o.served=(await WT('GET',`/help-centers/${hc}/served-departments`)).j?.data}
const d=await WT('GET','/desk/departments?limit=100');o.depts=arr(d.j?.data).map(x=>[x.id,x.name,x.visibility,x.is_active,x.routing_strategy,(x.agent_user_ids||[]).length,x.live_chat_widget_id]);
for(const app of ['desk','crm']){const r=await WT('GET',`/iam/support/config?app=${app}&language=en`);o['cfg_'+app]=r.s+' '+JSON.stringify(r.j?.data).replace(/hw1\.[\w.-]+/g,'<k>').slice(0,500)}
save('baseline-stg.json',o);return o;
