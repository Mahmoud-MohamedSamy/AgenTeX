const s=S('ndc-staging-owner');const o={};const D='1c06bdfa-f06a-46f1-9d97-41c2cfa3467b',W='e8dc0a24-c645-4346-929d-42e1016bc112';
const r=await s('PUT',`/desk/departments/${D}/channels`,{channels:[{channel_type:'chat',is_enabled:true,configuration:{salesiq_channel_id:W}}]});o.put=r.s+' '+(r.s>=300?r.t.slice(0,300):'');
const a=(await s('GET',`/desk/departments/${D}`)).j.data;o.lcw=a.live_chat_widget_id;o.chat=JSON.stringify(a.channels.find(c=>c.channel_type==='chat'));if(a.live_chat_widget_id)ledger(`STG: desk dept QA RT 3191 channels: chat → widget ${W}`);
return o;
