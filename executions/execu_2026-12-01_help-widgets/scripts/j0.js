const WT=S('ndc-staging-owner');const o={};const HCW='e74f2abb-e28d-400e-908c-f2c54862e389',WID='8235ca39-3348-4039-9190-134f6f76a0a0';
const w=(await WT('GET',`/help-centers/${HCW}/widgets/${WID}`)).j.data;fs.writeFileSync('C:/Users/Dell/AppData/Local/Temp/claude/f6c7cad13fb47571/b3516140-4abf-42a7-894a-b4372328826f/scratchpad/frame/wt-keys.json',JSON.stringify({key:w.key,snippet:w.snippet,row_version:w.row_version}));
o.widget={auth:w.auth_mode,origins:w.allowed_origins,dept:w.department?.name,modules:w.config.modules.map(m=>m.kind+':'+m.enabled).join(','),chatDepts:w.chat_departments};
const h=(await WT('GET',`/help-centers/${HCW}`)).j.data;o.hcAccess={mode:h.access?.mode,signup:h.access?.sign_up,community:h.access?.community_enabled,colleague:h.access?.colleague_tickets};
const tech='19510fdc-91f3-4a7a-8888-153f1318b765';const d=(await WT('GET',`/desk/departments/${tech}`)).j.data;o.tech={agents:d.agent_user_ids,routing:d.routing_strategy,chat:d.live_chat_widget_id};
o.techPrefs=(await WT('GET',`/desk/departments/${tech}/round-robin-preferences`)).j?.data;
o.techRules=(await WT('GET',`/desk/assignment-rules?type=round_robin&department_id=${tech}`)).j?.data?.rules?.map(r=>[r.name,r.is_active]);
const u=arr((await WT('GET','/iam/users?app_key=desk&limit=100')).j?.data);o.users=u.filter(x=>o.tech.agents.includes(x.userId)).map(x=>[x.userId,x.email?.slice(0,6),x.profileNames]);
save('baseline-wt-widget.json',o);return o;
