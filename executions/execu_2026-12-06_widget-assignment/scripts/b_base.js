const A=S('Mahmoud TAVI');const H={'x-app-key':'salesiq'};const o={};const g=async p=>{const r=await A('GET',p,undefined,H);return {s:r.s,d:r.j?.data??r.t.slice(0,300)}};
for(const p of ['/salesiq/brands','/salesiq/departments','/salesiq/operators','/salesiq/settings/chat-routing','/salesiq/routing/engine','/salesiq/routing/smart-rules','/salesiq/settings/global/operator-availability','/salesiq/desk-integration','/salesiq/desk-integration/departments','/salesiq/channels/web','/salesiq/settings/chat-timeout','/salesiq/routing/selection-settings'])o[p]=await g(p);
const HCW='e74f2abb-e28d-400e-908c-f2c54862e389';o.hcWidgets=(await A('GET',`/help-centers/${HCW}/widgets`)).j?.data;
o.deskDepts=arr((await A('GET','/desk/departments?limit=100')).j?.data).map(d=>({id:d.id,name:d.name,active:d.is_active,lcw:d.live_chat_widget_id}));
o.me=(await A('GET','/salesiq/operators/me',undefined,H)).j?.data;
save('laneB-baseline.json',o);
const sum={};for(const [k,v] of Object.entries(o)){sum[k]=v&&v.s?v.s+' '+JSON.stringify(v.d).slice(0,700):JSON.stringify(v).slice(0,700)}return sum;
