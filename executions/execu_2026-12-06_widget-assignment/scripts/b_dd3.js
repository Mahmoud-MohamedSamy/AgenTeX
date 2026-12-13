eval(fs.readFileSync(RUN+'/scripts/b-lib.js','utf8'));const o={};const t=r=>r.s+(r.s>=300?' '+r.t.slice(0,220):'');
o.rule=t(await ADM('DELETE','/desk/assignment-rules/123d453a-cbcb-4b6f-991f-b1785437b6b7?version=1'));
o.ch=t(await ADM('PUT',`/desk/departments/${ST.deskDept}/channels`,{channels:[]}));
o.ag0=t(await ADM('PATCH',`/desk/departments/${ST.deskDept}`,{name:'QA HWA Dept C',agent_user_ids:[],display_in_help_center:false}));
const d=(await ADM('GET',`/desk/departments/${ST.deskDept}`)).j.data;o.now={agents:d.agent_user_ids.length,channels:d.channels.map(c=>c.channel_type+':'+c.is_enabled)};
o.del=t(await ADM('DELETE',`/desk/departments/${ST.deskDept}`));return o;
