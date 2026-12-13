const A=S('Mahmoud TAVI');const H={'x-app-key':'salesiq'};const o={};
const ch=await A('GET','/salesiq/channels',undefined,H);o.channels=ch.s+' '+JSON.stringify(arr(ch.j?.data).map(c=>[c.id?.slice(0,8),c.channel_key,c.name,c.brand_id?.slice(0,8)])).slice(0,600);
const r=await A('POST','/salesiq/brands',{name:'QA HWA Brand'},H);o.brand=r.s+' '+r.t.slice(0,600);if(r.s<300)ledger(`LANE B: Omnichannel brand "QA HWA Brand" ${r.j?.data?.id} — DELETE at cleanup`);
return o;
