const WT=S('ndc-staging-owner');const o={};const TECH='19510fdc-91f3-4a7a-8888-153f1318b765';const HCW='e74f2abb-e28d-400e-908c-f2c54862e389',WID='8235ca39-3348-4039-9190-134f6f76a0a0';
const cw=arr((await WT('GET','/desk/departments/chat-widgets')).j?.data);o.widgets=cw.map(w=>[w.channel_id.slice(0,8),w.name,w.brand_name,w.enabled,(w.department_names||[]).length]);
const d=(await WT('GET',`/desk/departments/${TECH}`)).j.data;o.techChannels=JSON.stringify(d.channels);fs.writeFileSync(RUN+'/out/tech-channels-baseline.json',JSON.stringify(d.channels));
const ch=d.channels.map(c=>({channel_type:c.channel_type,is_enabled:c.channel_type==='chat'?true:c.is_enabled,configuration:c.channel_type==='chat'?{salesiq_channel_id:'80265307-038e-4a8f-9875-ab4d5ca14ccc'}:c.configuration}));
if(!ch.some(c=>c.channel_type==='chat'))ch.push({channel_type:'chat',is_enabled:true,configuration:{salesiq_channel_id:'80265307-038e-4a8f-9875-ab4d5ca14ccc'}});
const s=await WT('PUT',`/desk/departments/${TECH}/channels`,{channels:ch});o.link=s.s+' '+(s.s>=300?s.t.slice(0,300):'');if(s.s<300)ledger('STG: Tech chat channel linked to salesIQ widget 80265307 (J4) — REVERT to '+o.techChannels);
const w=(await WT('GET',`/help-centers/${HCW}/widgets/${WID}`)).j.data;o.chatDepts=JSON.stringify(w.chat_departments);
return o;
